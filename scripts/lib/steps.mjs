// The steps of drive.mjs (measure.mjs --after uses them too): what they may contain, and the real input they turn into.
import vm from 'node:vm';

export const FIELDS = {
  tap: '', click: 'button', dblclick: '', longpress: 'ms cancel', hover: '',
  drag: 'to by path duration hold cancel', swipe: 'dir distance duration cancel', pinch: 'scale rotate duration',
  touch: 'fingers points spacing stagger hold by spread rotate duration lift cancel',
  wheel: 'dx dy repeat gap', key: 'key repeat gap hold', keydown: 'key hold', keyup: 'key', type: 'text gap', paste: 'text html',
  wait: 'ms', shot: '', eval: 'js', voice: 'text', input: 'control value phase repeat gap',
};
const COMMON = 'do selector role name text exact x y nth burst note settle'.split(' ');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Returns what is wrong with a list of steps, or null. */
export function stepProblem(steps) {
  if (!Array.isArray(steps)) return 'Steps must be a JSON array';
  for (const [i, s] of steps.entries()) {
    if (!s || !Object.hasOwn(FIELDS, s.do)) return `Step ${i + 1}: unknown action "${s?.do}". One of: ${Object.keys(FIELDS).join(' ')}`;
    const allowed = [...COMMON, ...FIELDS[s.do].split(' ')];
    const bad = Object.keys(s).filter((k) => !allowed.includes(k));
    if (bad.length) return `Step ${i + 1} (${s.do}): unknown field ${bad.join(', ')}. Allowed: ${allowed.filter(Boolean).join(' ')}`;
  }
  return null;
}

/* ---- eval ---- */
const parses = (js) => { try { new vm.Script(js); return true; } catch { return false; } };
/**
 * Makes a script with top-level await (or return) runnable. The value is that of the last expression, as without await.
 * Only the syntax is looked at here, nothing is run. A script that is valid as it is stays untouched.
 */
export function runnable(js) {
  const src = String(js ?? '');
  if (parses(src) || !/\b(await|return)\b/.test(src)) return src;
  const wrap = (body) => `(async () => {\n${body}\n})()`;
  const text = src.replace(/[\s;]+$/, '');
  if (parses(`(async () => (\n${text}\n))()`)) return `(async () => (\n${text}\n))()`;
  for (let i = text.length - 1; i > 0; i--) {
    if (text[i] !== ';' && text[i] !== '\n') continue;
    const last = text.slice(i + 1).trim();
    if (!last || /^[-+*/%.,?:&|<>=()[\]`]/.test(last)) continue;
    const whole = wrap(`${text.slice(0, i + 1)}\nreturn (\n${last}\n);`);
    if (parses(whole) && parses(wrap(text.slice(0, i + 1)))) return whole;
  }
  return parses(wrap(src)) ? wrap(src) : src;
}

/** "mod+k", as data-ui-key writes it: Command on a Mac, Control elsewhere. */
const real = (key) => String(key).replace(/^mod(?=\+)|(?<=\+)mod(?=\+)/gi, process.platform === 'darwin' ? 'Meta' : 'Control');

/** The names of keys in the case that Playwright wants. A single character stays as it is: "a" and "A" are two keys. */
const NAMES = new Map(['Shift Control Alt Meta ControlOrMeta Enter Tab Escape Space Backspace Delete Insert Home End PageUp PageDown ArrowUp ArrowDown ArrowLeft ArrowRight CapsLock NumLock ScrollLock ContextMenu PrintScreen Pause',
  'ShiftLeft ShiftRight ControlLeft ControlRight AltLeft AltRight MetaLeft MetaRight Backquote Minus Equal Backslash BracketLeft BracketRight Semicolon Quote Comma Period Slash AltGraph',
  ...Array.from({ length: 24 }, (_, i) => `F${i + 1}`), ...Array.from({ length: 10 }, (_, i) => `Digit${i} Numpad${i}`), ...[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((c) => `Key${c}`)].join(' ').split(' ').map((k) => [k.toLowerCase(), k]));
const named = (part) => (part.length > 1 ? NAMES.get(part.toLowerCase()) ?? part : part);

/** "Control+Shift+z" to its keys, "control+shift+z" too. The plus key itself is "+" or "Control++". */
export function chord(key) {
  key = real(key);
  const parts = [];
  let part = '';
  for (const ch of String(key)) { if (ch === '+' && part) { parts.push(part); part = ''; } else part += ch; }
  parts.push(part);
  return parts.map(named);
}

const quote = (s) => s.trim().split(/\s+/).map((w) => w.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')).join('\\s+');

/** Real input for one page. prepare(step, entry) finds the target and returns the gesture to run; details go into entry. */
export function createHands({ page, cdp, viewport, wheelScale = 1, touch: wantTouch = false }) {
  const touch = wantTouch && !!cdp;
  const held = []; // keys left down by keydown steps
  const warn = (entry, msg) => { entry.warning = entry.warning ? `${entry.warning} ${msg}` : msg; };

  /* ---- targets ---- */
  const wants = (s) => s.selector || s.role || (s.text !== undefined && !['type', 'paste', 'voice'].includes(s.do));
  const label = (s) => JSON.stringify({ selector: s.selector, role: s.role, name: s.name, text: s.text, exact: s.exact });
  async function candidates(s, entry) {
    if (s.selector) return page.locator(s.selector);
    const by = (value, exact) => (s.role ? page.getByRole(s.role, value === undefined ? {} : { name: value, exact }) : page.getByText(value, { exact }));
    const value = s.role ? s.name : s.text;
    if (typeof value !== 'string' || !value.trim() || typeof s.exact === 'boolean' || s.nth !== undefined) return by(value, s.exact === true);
    // The whole name wins over a part of a longer one, whichever comes first on the page.
    const whole = by(new RegExp(`^\\s*${quote(value)}\\s*$`, 'i')).filter({ visible: true }), part = by(value, false);
    for (const until = Date.now() + 3000; ; await sleep(50)) {
      if (await whole.count()) return whole;
      if (await part.count()) {
        const used = await part.first().evaluate((el) => __hfAudit.describe(el)).catch(() => null);
        if (used) entry.matched = `${used} (nothing is called exactly "${value}")`;
        return part;
      }
      if (Date.now() > until) throw new Error(`target not visible: ${label(s)}`);
    }
  }
  async function locate(s, entry) {
    const all = await candidates(s, entry);
    if (s.nth !== undefined) return all.nth(s.nth);
    const seen = all.filter({ visible: true });
    const n = await seen.count();
    if (n > 1) {
      const names = await seen.evaluateAll((els) => els.slice(0, 4).map((el) => __hfAudit.describe(el)));
      const first = await all.first().evaluate((el) => __hfAudit.describe(el)).catch(() => names[0]);
      warn(entry, `Ambiguous: ${n} visible elements match ${label(s)}, used the first: ${first}. Others: ${names.slice(1).join(', ')}${n > 4 ? ', ...' : ''}. Add ${s.exact || s.selector ? '' : '"exact": true, '}"nth" or a narrower selector.`);
    }
    return all.first();
  }
  async function point(s, entry) {
    if (!wants(s)) return s.x === undefined ? { x: viewport.width / 2, y: viewport.height / 2 } : { x: s.x, y: s.y };
    const l = await locate(s, entry);
    await l.waitFor({ state: 'visible', timeout: 3000 }).catch(() => { throw new Error(`target not visible: ${label(s)}`); });
    await l.scrollIntoViewIfNeeded({ timeout: 2000 }).catch(() => {});
    const b = await l.boundingBox();
    if (!b) throw new Error(`target disappeared: ${label(s)}`);
    // x and y next to a selector are an offset from the element's top left corner.
    const p = s.x === undefined ? { x: b.x + b.width / 2, y: b.y + b.height / 2 } : { x: b.x + s.x, y: b.y + s.y };
    const cover = await l.evaluate((el, q) => {
      const hit = document.elementFromPoint(q.x, q.y);
      return hit && !el.contains(hit) && !hit.contains(el) ? __hfAudit.describe(hit) : null;
    }, p);
    if (cover) entry.coveredBy = cover;
    return p;
  }
  const focusOn = async (s, entry) => { if (wants(s)) await (await locate(s, entry)).focus({ timeout: 3000 }); };

  /* ---- pointers ---- */
  const MODIFIER = { Alt: 1, Control: 2, Meta: 4, Shift: 8 };
  const modifiers = () => held.reduce((sum, k) => sum | (MODIFIER[k.replace(/(Left|Right)$/, '')] ?? 0), 0);
  /** Points keep their place in the list as finger id. An empty list with touchEnd or touchCancel means every finger. */
  const fingers = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, modifiers: modifiers(), touchPoints: pts.map((p, i) => ({ x: p.x, y: p.y, id: p.id ?? i, radiusX: 8, radiusY: 8, force: 0.6 })) });
  const hand = {
    down: (p) => (touch ? fingers('touchStart', [p]) : page.mouse.down()),
    move: (p) => (touch ? fingers('touchMove', [p]) : page.mouse.move(p.x, p.y)),
    up: (cancel) => (touch ? fingers(cancel ? 'touchCancel' : 'touchEnd', []) : page.mouse.up()),
  };
  /** Moves along at(0..1) for `ms`, paced by the clock. */
  async function glide(ms, at, move) {
    const t0 = Date.now();
    for (let k = 0; k < 1;) { k = ms > 0 ? Math.min(1, (Date.now() - t0) / ms) : 1; await move(at(k)); await sleep(6); }
  }
  const along = (pts) => {
    const seg = pts.slice(1).map((p, i) => Math.hypot(p.x - pts[i].x, p.y - pts[i].y));
    const total = seg.reduce((a, b) => a + b, 0) || 1;
    return (k) => {
      let d = k * total;
      for (let i = 0; i < seg.length; i++) { if (d <= seg[i] || i === seg.length - 1) { const f = seg[i] ? Math.min(1, d / seg[i]) : 1; return { x: pts[i].x + (pts[i + 1].x - pts[i].x) * f, y: pts[i].y + (pts[i + 1].y - pts[i].y) * f }; } d -= seg[i]; }
    };
  };
  const sendInput = (control, value, phase) => page.evaluate((m) => { window.__hfT ??= Date.now(); window.postMessage({ type: 'hf:input', ...m }, location.origin); }, { control, value, phase });
  const times = async (s, fn) => { for (let i = 0; i < (s.repeat ?? 1); i++) { if (i) await sleep(s.gap ?? 16); await fn(); } };

  /* ---- keys ---- */
  async function press(key) {
    // Not page.keyboard.press: when that does not know the last key, the modifiers before it stay down.
    await withKeys(chord(key).filter((k) => !held.includes(k)), async () => {});
  }
  /** Holds keys while fn runs and always lets go of them. */
  async function withKeys(keys, fn) {
    const down = [];
    try {
      for (const k of keys) { await page.keyboard.down(k); down.push(k); }
      await fn();
    } finally { for (const k of down.reverse()) await page.keyboard.up(k); }
  }
  /** What the keyboard does while a key stays down: a pause, then about 30 keydowns a second. */
  async function repeating(key, ms) {
    const t0 = Date.now();
    await sleep(Math.min(ms, 400));
    while (Date.now() - t0 < ms) { await page.keyboard.down(key); await sleep(33); }
  }

  const needsTouch = (what) => { if (!touch) throw new Error(`${what} needs --touch in chromium`); };

  /** Anything slow or visual (finding, hovering) happens here; the returned function is the gesture itself. */
  async function prepare(s, entry) {
    const aim = async () => { const p = await point(s, entry); if (!touch) await page.mouse.move(p.x, p.y); entry.at = [Math.round(p.x), Math.round(p.y)]; return p; };
    if (s.cancel) needsTouch('"cancel" (a mouse never sends pointercancel)');
    switch (s.do) {
      case 'tap': case 'click': {
        const p = await aim();
        if (wantTouch && !cdp) return () => page.touchscreen.tap(p.x, p.y);
        if (s.button) return async () => { await page.mouse.down({ button: s.button }); await sleep(50); await page.mouse.up({ button: s.button }); };
        return async () => { await hand.down(p); await sleep(50); await hand.up(); };
      }
      case 'dblclick': {
        const p = await aim();
        if (touch) return async () => { for (let i = 0; i < 2; i++) { await hand.down(p); await sleep(40); await hand.up(); await sleep(80); } };
        return () => page.mouse.dblclick(p.x, p.y, { delay: 40 });
      }
      case 'longpress': { const p = await aim(); return async () => { await hand.down(p); await sleep(s.ms ?? 700); await hand.up(s.cancel); }; }
      case 'hover': { const p = await point(s, entry); entry.at = [Math.round(p.x), Math.round(p.y)]; return () => page.mouse.move(p.x, p.y, { steps: 4 }); }
      case 'drag': case 'swipe': {
        const p = await aim();
        let pts;
        if (s.do === 'swipe') {
          const d = s.distance ?? 0.4 * (['up', 'down'].includes(s.dir) ? viewport.height : viewport.width);
          const v = { up: [0, -d], down: [0, d], left: [-d, 0], right: [d, 0] }[s.dir];
          if (!v) throw new Error('swipe needs "dir": up, down, left or right');
          pts = [p, { x: p.x + v[0], y: p.y + v[1] }];
        } else if (s.path) pts = [p, ...s.path.map(([x, y]) => ({ x, y }))];
        else if (s.by) pts = [p, { x: p.x + s.by[0], y: p.y + s.by[1] }];
        else if (Array.isArray(s.to)) pts = [p, { x: s.to[0], y: s.to[1] }];
        else if (s.to) {
          const end = {};
          pts = [p, await point({ do: 'drag', ...(typeof s.to === 'string' ? { selector: s.to } : s.to) }, end)];
          if (end.warning) warn(entry, `"to": ${end.warning}`);
        } else throw new Error('drag needs "by": [dx, dy], "to": selector or [x, y], or "path": [[x, y], ...]');
        return async () => { await hand.down(p); await sleep(s.hold ?? 30); await glide(s.duration ?? (s.do === 'swipe' ? 160 : 500), along(pts), hand.move); await hand.up(s.cancel); };
      }
      case 'pinch': {
        const p = await point(s, entry);
        entry.at = [Math.round(p.x), Math.round(p.y)];
        const scaleTo = s.scale ?? 1, ms = s.duration ?? 400;
        if (!touch) {
          if (s.rotate) needsTouch('rotate');
          entry.via = 'ctrl+wheel (use --touch for two fingers)';
          return async () => { await page.mouse.move(p.x, p.y); await page.keyboard.down('Control'); for (let i = 0; i < 10; i++) { await page.mouse.wheel(0, -Math.log(scaleTo) * 10 * wheelScale); await sleep(ms / 10); } await page.keyboard.up('Control'); };
        }
        const r0 = Math.min(60, viewport.width / 5) / (scaleTo < 1 ? scaleTo : 1);
        const at = (k) => { const r = r0 * scaleTo ** k, a = ((s.rotate ?? 0) * k * Math.PI) / 180; return [{ x: p.x - r * Math.cos(a), y: p.y - r * Math.sin(a) }, { x: p.x + r * Math.cos(a), y: p.y + r * Math.sin(a) }]; };
        return async () => { await fingers('touchStart', at(0)); await glide(ms, at, (pts) => fingers('touchMove', pts)); await fingers('touchEnd', []); };
      }
      case 'touch': {
        needsTouch('touch');
        const n = s.points?.length ?? s.fingers ?? 2;
        if (!Number.isInteger(n) || n < 1 || n > 5) throw new Error('touch takes 1 to 5 fingers');
        let start, centre;
        if (s.points) {
          start = s.points.map(([x, y]) => ({ x, y }));
          centre = { x: start.reduce((a, q) => a + q.x, 0) / n, y: start.reduce((a, q) => a + q.y, 0) / n };
        } else {
          // Side by side in a shallow arc, like fingertips, moved as a group to stay on the screen.
          const p = await point(s, entry);
          const gap = n > 1 ? Math.min(s.spacing ?? 56, (viewport.width - 24) / (n - 1)) : 0, half = (gap * (n - 1)) / 2;
          const inside = (v, reach, size) => Math.min(Math.max(v, Math.min(reach + 12, size / 2)), Math.max(size - reach - 12, size / 2));
          centre = { x: inside(p.x, half, viewport.width), y: inside(p.y, 0, viewport.height) };
          start = Array.from({ length: n }, (_, i) => { const u = n > 1 ? (2 * i) / (n - 1) - 1 : 0; return { x: centre.x + u * half, y: Math.min(viewport.height - 1, centre.y + (u * u - 0.5) * gap * (n > 2 ? 0.35 : 0)) }; });
        }
        entry.at = [Math.round(centre.x), Math.round(centre.y)];
        entry.landed = start.map((q) => [Math.round(q.x), Math.round(q.y)]);
        const [dx, dy] = s.by ?? [0, 0], wide = s.spread ?? 1, turn = ((s.rotate ?? 0) * Math.PI) / 180;
        if (!(wide > 0)) throw new Error('"spread" is a factor above 0: 2 is twice as far apart, 0.5 half as far');
        const moves = !!(s.by || wide !== 1 || turn);
        const at = (k) => start.map((q) => {
          const r = wide ** k, a = turn * k, vx = (q.x - centre.x) * r, vy = (q.y - centre.y) * r;
          return { x: centre.x + dx * k + vx * Math.cos(a) - vy * Math.sin(a), y: centre.y + dy * k + vx * Math.sin(a) + vy * Math.cos(a) };
        });
        return async () => {
          for (let i = 1; i <= n; i++) { if (i > 1) await sleep(s.stagger ?? 25); await fingers('touchStart', start.slice(0, i)); }
          await sleep(s.hold ?? (moves ? 30 : 120));
          if (moves) await glide(s.duration ?? 500, at, (pts) => fingers('touchMove', pts));
          if (s.cancel) return void await fingers('touchCancel', []);
          if (s.lift) for (const [i, q] of at(moves ? 1 : 0).entries()) { if (i) await sleep(s.lift); await fingers('touchEnd', [{ ...q, id: i }]); } else await fingers('touchEnd', []);
        };
      }
      case 'wheel': await aim(); return () => times(s, () => page.mouse.wheel((s.dx ?? 0) * wheelScale, (s.dy ?? 0) * wheelScale));
      case 'key': {
        if (!s.key) throw new Error('key needs "key", for example "ArrowUp" or "Control+z"');
        await focusOn(s, entry);
        if (!s.hold) return () => times(s, () => press(s.key));
        const keys = chord(s.key);
        return () => withKeys(keys.filter((k) => !held.includes(k)), () => repeating(keys.at(-1), s.hold));
      }
      case 'keydown': {
        if (!s.key) throw new Error('keydown needs "key", for example "Shift" or "Space"');
        await focusOn(s, entry);
        const keys = chord(s.key), already = keys.filter((k) => held.includes(k));
        if (already.length) throw new Error(`${already.join(', ')} is already down. Let go with { "do": "keyup" }`);
        return async () => { for (const k of keys) { await page.keyboard.down(k); held.push(k); } if (s.hold) await repeating(keys.at(-1), s.hold); };
      }
      case 'keyup': {
        const keys = s.key ? chord(s.key) : [...held], loose = keys.filter((k) => !held.includes(k));
        if (loose.length || !keys.length) throw new Error(`${loose.join(', ') || 'No key'} is not down. Down now: ${held.join(', ') || 'nothing'}`);
        return async () => { for (const k of keys.reverse()) { await page.keyboard.up(k); held.splice(held.indexOf(k), 1); } };
      }
      case 'type': await focusOn(s, entry); return () => page.keyboard.type(String(s.text ?? ''), { delay: s.gap ?? 40 });
      // Sent to the page as a paste event, without the clipboard of the computer, which others are using too.
      case 'paste': await focusOn(s, entry); return () => page.evaluate(({ text, html }) => {
        const data = new DataTransfer(); data.setData('text/plain', text); if (html) data.setData('text/html', html);
        const e = new ClipboardEvent('paste', { bubbles: true, cancelable: true, clipboardData: data });
        if (!e.clipboardData?.types.length) Object.defineProperty(e, 'clipboardData', { value: data }); // Firefox and Safari drop it
        if (!document.activeElement.dispatchEvent(e)) return;
        if (html && document.activeElement.isContentEditable) document.execCommand('insertHTML', false, html); else document.execCommand('insertText', false, text);
      }, { text: String(s.text ?? ''), html: s.html });
      case 'voice': return () => sendInput('voice', s.text);
      case 'input': return () => times(s, () => sendInput(s.control, s.value, s.phase));
      case 'eval': return async () => { entry.result = await page.evaluate(runnable(s.js)); };
      case 'wait': return () => sleep(s.ms ?? 500);
      default: return async () => {};
    }
  }
  return { prepare, held };
}
