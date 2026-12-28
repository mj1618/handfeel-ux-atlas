// Functions that run inside the page. install(page) puts them on window.__hfAudit before any demo code.
export async function installAudit(context) { await context.addInitScript(source); }

function source() {
  // Taken before any demo code runs, so a demo that replaces its timers cannot stall the audit.
  const later = window.setTimeout.bind(window), nextFrame = window.requestAnimationFrame.bind(window);
  const wait = (ms) => new Promise((r) => later(r, ms));

  const INTERACTIVE = 'button, a[href], input:not([type=hidden]), select, textarea, summary, [contenteditable=""], [contenteditable=true], [tabindex]:not([tabindex="-1"]), ' +
    ['button', 'link', 'slider', 'switch', 'checkbox', 'radio', 'tab', 'option', 'menuitem', 'menuitemradio', 'menuitemcheckbox', 'spinbutton', 'combobox', 'textbox', 'searchbox', 'treeitem', 'gridcell'].map((r) => `[role=${r}]`).join(', ');

  const visible = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return false;
    if (el.closest('[inert]')) return false;
    if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true, contentVisibilityAuto: true })) return false;
    return r.right > 0 && r.bottom > 0 && r.left < innerWidth && r.top < innerHeight;
  };
  const describe = (el) => {
    if (!el || el === document.body || el === document.documentElement) return 'body';
    const cls = typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/)[0] : '';
    const nm = name(el);
    return `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : cls}${nm ? ` "${nm.slice(0, 50)}"` : ''}`;
  };
  const byIds = (ids) => ids.split(/\s+/).map((id) => document.getElementById(id)?.textContent ?? '').join(' ').trim();
  function textOf(el) {
    let s = '';
    for (const n of el.childNodes) {
      if (n.nodeType === 3) s += n.data;
      else if (n.nodeType === 1 && n.getAttribute('aria-hidden') !== 'true') s += ' ' + (n.getAttribute('aria-label') || n.getAttribute('alt') || textOf(n)) + ' ';
    }
    return s.replace(/\s+/g, ' ').trim();
  }
  // Approximates the accessible name computation closely enough to find missing labels.
  function name(el) {
    const by = el.getAttribute('aria-labelledby');
    if (by && byIds(by)) return byIds(by);
    const label = el.getAttribute('aria-label');
    if (label?.trim()) return label.trim();
    if (el.labels?.length) { const t = [...el.labels].map(textOf).join(' ').trim(); if (t) return t; }
    if (el.matches('input[type=submit], input[type=button], input[type=reset]') && el.value) return el.value;
    if (!el.matches('input, select, textarea, [role=slider], [role=textbox], [role=combobox], [role=spinbutton]')) { const t = textOf(el); if (t) return t; }
    return (el.getAttribute('alt') || el.getAttribute('title') || el.getAttribute('placeholder') || '').trim();
  }
  const interactive = () => [...document.querySelectorAll(INTERACTIVE)].filter((el) => visible(el) && !el.closest('[aria-hidden=true]'));
  const disabled = (el) => el.matches(':disabled') || !!el.closest('[aria-disabled=true]');

  function cutOff(el, x, y) {
    if (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight) return true;
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      if (getComputedStyle(p).overflow === 'visible') continue;
      const q = p.getBoundingClientRect(); if (x < q.left || x >= q.right || y < q.top || y >= q.bottom) return true;
    }
    for (let p = document.elementFromPoint(x, y); p && p !== document.body && !p.contains(el); p = p.parentElement) if (/fixed|sticky/.test(getComputedStyle(p).position)) return true;
    return false;
  }
  // Walks outwards from the centre, so hit areas enlarged with padding, labels or pseudo-elements count.
  function hitSize(el) {
    const r = el.getBoundingClientRect();
    const cx = Math.min(innerWidth - 1, Math.max(0, r.left + r.width / 2)), cy = Math.min(innerHeight - 1, Math.max(0, r.top + r.height / 2));
    const owns = (x, y) => {
      const hit = document.elementFromPoint(x, y);
      return !!hit && (el.contains(hit) || [...(el.labels ?? [])].some((l) => l.contains(hit)));
    };
    if (!owns(cx, cy)) return { w: Math.round(r.width), h: Math.round(r.height), covered: true };
    const reach = (dx, dy) => { let n = 0; while (n < 400 && owns(cx + dx * (n + 1), cy + dy * (n + 1))) n++; return { n, cut: cutOff(el, cx + dx * (n + 1), cy + dy * (n + 1)) }; };
    // Where the window, a scrolling box or a bar on top cuts the control off, that side counts as much as the other one: scrolling shows it.
    const span = (a, b, shift, size) => {
      let near = a.n - shift, far = b.n + shift;
      if (a.cut && !b.cut) near = Math.max(near, far); else if (b.cut && !a.cut) far = Math.max(near, far);
      return Math.round(Math.max(size, near + far + 1));
    };
    return { w: span(reach(-1, 0), reach(1, 0), cx - (r.left + r.width / 2), r.width), h: span(reach(0, -1), reach(0, 1), cy - (r.top + r.height / 2), r.height) };
  }
  // Kept for screen readers only: clipped away, or a 1px box. Nobody aims a pointer at it.
  const srOnly = (el) => {
    for (let n = el; n && n !== document.body && n.nodeType === 1; n = n.parentElement) {
      const r = n.getBoundingClientRect(), st = getComputedStyle(n);
      if (r.width <= 2 && r.height <= 2 && (n === el || st.overflow !== 'visible')) return true;
      if (/^inset\((50|100)%/.test(st.clipPath)) return true;
      const clip = /^rect\(([-\d.]+)px,? ([-\d.]+)px,? ([-\d.]+)px,? ([-\d.]+)px\)$/.exec(st.clip);
      if (clip && /absolute|fixed/.test(st.position) && (clip[2] - clip[4] <= 1 || clip[3] - clip[1] <= 1)) return true;
    }
    return false;
  };
  const inlineLink = (el) => el.matches('a[href]') && getComputedStyle(el).display === 'inline' && el.parentElement && textOf(el.parentElement).length > textOf(el).length + 8;

  function targets() {
    // What lies behind an open dialog cannot be pressed, and a divider to drag has its own rules.
    return interactive().filter((el) => !disabled(el) && !behindModal(el) && !el.matches('[role=separator]')).map((el) => {
      const hidden = srOnly(el);
      // A hidden native input is used through its visible label.
      const label = hidden && [...(el.labels ?? [])].find((l) => visible(l) && !srOnly(l));
      const s = hidden && !label ? { w: 0, h: 0 } : hitSize(label || el);
      // The line around a field belongs to it: an input that fills its frame is as high as the frame.
      const frame = el.matches('input, select') && el.parentElement?.getBoundingClientRect();
      if (frame && !s.covered && frame.height - s.h > 0 && frame.height - s.h <= 2.5) s.h = Math.round(frame.height);
      // A focusable reading or scrolling region is not something you aim at.
      const passive = !el.matches('button, a[href], input, select, textarea, summary, [role]') || el.matches('[role=region], [role=group], [role=img], [role=application], [role=document], [role=log], [role=list], [role=listbox], [role=grid], [role=tabpanel]');
      return { el: describe(el), w: s.w, h: s.h, min: Math.min(s.w, s.h), covered: !!s.covered, exempt: inlineLink(el) || passive || (hidden && !label) };
    });
  }
  const unlabelled = () => interactive().filter((el) => !name(el)).map(describe);

  /* ---- contrast ---- */
  const cv = document.createElement('canvas'); cv.width = cv.height = 1;
  const cx2d = cv.getContext('2d', { willReadFrequently: true });
  const cache = new Map();
  const rgba = (css) => {
    if (cache.has(css)) return cache.get(css);
    cx2d.clearRect(0, 0, 1, 1); cx2d.fillStyle = '#000'; cx2d.fillStyle = css; cx2d.fillRect(0, 0, 1, 1);
    const d = cx2d.getImageData(0, 0, 1, 1).data, out = [d[0], d[1], d[2], d[3] / 255];
    cache.set(css, out); return out;
  };
  const over = (top, under) => [0, 1, 2].map((i) => top[i] * top[3] + under[i] * (1 - top[3])).concat(1);
  const lum = (c) => { const f = c.slice(0, 3).map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2]; };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const opacityOf = (el) => { let o = 1; for (let n = el; n && n.nodeType === 1; n = n.parentElement) o *= parseFloat(getComputedStyle(n).opacity); return o; };

  // Colour behind a point, from the real paint stack. null = a gradient, image or canvas, which this cannot judge.
  function backdrop(el, x, y) {
    const stack = document.elementsFromPoint(x, y);
    const at = stack.findIndex((n) => n === el || el.contains(n));
    if (at < 0) return undefined; // covered or clipped
    const layers = [];
    for (const n of stack.slice(at)) {
      const st = getComputedStyle(n);
      if (n.matches('canvas, img, video, image, iframe')) return null;
      let c;
      if (n instanceof SVGElement && !(n instanceof SVGSVGElement)) {
        if (n === el || n.matches('text, tspan, g')) continue;
        if (st.fill.startsWith('url')) return null;
        c = st.fill === 'none' ? [0, 0, 0, 0] : rgba(st.fill).slice();
        c[3] *= parseFloat(st.fillOpacity);
      } else {
        if (st.backgroundImage !== 'none' && st.backgroundClip !== 'text') return null;
        c = rgba(st.backgroundColor).slice();
      }
      c[3] *= opacityOf(n);
      if (c[3] > 0) layers.push(c);
      if (c[3] > 0.99) break;
    }
    return layers.reduceRight((under, top) => over(top, under), rgba(getComputedStyle(document.documentElement).backgroundColor)[3] ? rgba(getComputedStyle(document.documentElement).backgroundColor) : [255, 255, 255, 1]);
  }

  function scan() {
    const style = document.createElement('style');
    style.textContent = '*{pointer-events:auto!important}';
    document.head.append(style);
    const out = { records: [], unmeasured: 0 };
    try {
      const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (walk.nextNode()) {
        const node = walk.currentNode, el = node.parentElement;
        if (!node.data.trim() || !el || el.closest('script, style, template, [data-hf-live], option') || !visible(el) || disabled(el)) continue;
        const range = document.createRange(); range.selectNodeContents(node);
        const r = [...range.getClientRects()].find((q) => q.width > 1 && q.height > 1);
        if (!r) continue;
        const x = r.left + r.width / 2, y = r.top + r.height / 2;
        if (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight) continue;
        const st = getComputedStyle(el), svg = el instanceof SVGElement;
        const size = parseFloat(st.fontSize), bold = parseInt(st.fontWeight, 10) >= 700;
        const fg = rgba(svg ? st.fill : st.webkitTextFillColor || st.color).slice();
        fg[3] *= opacityOf(el);
        if (fg[3] < 0.05) continue;
        const bg = backdrop(el, x, y);
        if (bg === undefined) continue;
        if (bg === null) { out.unmeasured++; continue; }
        const need = size >= 24 || (size >= 18.66 && bold) ? 3 : 4.5;
        const got = Math.round(ratio(over(fg, bg), bg) * 100) / 100;
        out.records.push({ node, el, text: node.data.trim().slice(0, 30), got, need, px: Math.round(size) });
      }
    } finally { style.remove(); }
    return out;
  }
  function summary({ records, unmeasured }) {
    const seen = new Set(), out = { min: null, checked: records.length, unmeasured, low: [] };
    for (const { el, text, got, need, px } of records) {
      // Normalised to the 4.5 scale so large text at 3:1 does not look like a failure.
      const norm = need === 3 ? Math.round(got * 150) / 100 : got;
      if (out.min === null || norm < out.min) out.min = norm;
      const k = `${text}|${got}`;
      if (got < need && !seen.has(k)) { seen.add(k); out.low.push({ text, ratio: got, need, el: describe(el), px }); }
    }
    out.low.sort((a, b) => a.ratio - b.ratio);
    return out;
  }
  /** One look, right now. */
  const contrast = () => summary(scan());

  const animated = (el) => document.getAnimations().some((a) => a.playState === 'running' && a.effect?.target?.contains(el));
  const isLow = (r) => r.got < r.need;
  /**
   * Looks again before calling anything low, because text that is fading in or pulsing reads low for a moment.
   * A reading is dropped when the same text passes on a later look, or when it left the screen while it was fading.
   */
  async function contrastSettled(gap = 500) {
    const first = scan();
    const suspects = first.records.filter(isLow);
    if (!suspects.length) return { ...summary(first), cleared: 0 };
    const busy = new Map(suspects.map((r) => [r, opacityOf(r.el) < 1 || animated(r.el)]));
    const looks = [];
    await wait(120); looks.push(scan().records);
    await wait(gap); await settle(1500); looks.push(scan().records);
    let cleared = 0;
    const records = first.records.flatMap((r) => {
      if (!busy.has(r)) return [r];
      const [soon, last] = looks.map((l) => l.find((q) => q.node === r.node) ?? l.find((q) => q.el === r.el && q.text === r.text));
      const passed = [last, soon].find((q) => q && !isLow(q) && q.text === r.text);
      if (passed) { cleared++; return [passed]; }
      if (last && isLow(last)) return [[r, soon, last].filter((q) => q && isLow(q)).sort((a, b) => b.got - a.got)[0]];
      // Gone, or showing something else by now. It was real if it held still while it was there.
      if (soon ? soon.got === r.got : !busy.get(r)) return [r];
      cleared++;
      return [];
    });
    return { ...summary({ records, unmeasured: first.unmeasured }), cleared };
  }

  /* ---- waiting ---- */
  /** Resolves after n painted frames. On a busy machine this is what says the page has really had time to run. */
  const frames = (n, max = 10_000) => Promise.race([wait(max), (async () => { for (let i = 0; i < n; i++) await new Promise(nextFrame); })()]);
  /** Waits until arrival animations and transitions are over, at most `max` ms. Endless and very long ones are not waited for. */
  async function settle(max = 2500) {
    const until = performance.now() + max;
    const running = () => document.getAnimations().filter((a) => {
      if (a.playState !== 'running' || !a.playbackRate || (a.currentTime !== null && typeof a.currentTime !== 'number')) return false;
      const end = a.effect?.getComputedTiming().endTime;
      return Number.isFinite(end) && (a.playbackRate > 0 ? end - (a.currentTime ?? 0) : a.currentTime ?? 0) / Math.abs(a.playbackRate) <= until - performance.now();
    });
    for (;;) {
      let list = running();
      if (!list.length) { await frames(2, 500); list = running(); } // one animation often starts the next
      if (!list.length || performance.now() >= until) return !list.length;
      await Promise.race([Promise.allSettled(list.map((a) => a.finished)), wait(Math.max(0, until - performance.now()))]);
    }
  }
  const overflow = () => ({ x: document.documentElement.scrollWidth - document.documentElement.clientWidth, y: document.documentElement.scrollHeight - document.documentElement.clientHeight });
  /** What sticks out on the right, innermost first choice: the element people have to fix. */
  function widest() {
    let worst = null, by = 0;
    for (const el of document.body.querySelectorAll('*')) {
      const r = el.getBoundingClientRect();
      if (!r.width || r.right <= innerWidth + 1 || r.right < by) continue;
      let clipped = false;
      for (let n = el.parentElement; n && n !== document.body; n = n.parentElement) if (getComputedStyle(n).overflowX !== 'visible' && n.getBoundingClientRect().right <= innerWidth + 1) { clipped = true; break; }
      if (!clipped) { worst = el; by = r.right; }
    }
    return worst && describe(worst);
  }
  const duplicateIds = () => { const n = new Map(); for (const el of document.querySelectorAll('[id]')) n.set(el.id, (n.get(el.id) ?? 0) + 1); return [...n].filter(([, k]) => k > 1).map(([id]) => id); };
  /** Everything a state can change, as text: markup, form values, scroll positions, focus. */
  function signature() {
    const fields = [...document.querySelectorAll('input, select, textarea')].map((f) => `${f.value}|${f.checked}|${f.disabled}|${f.validationMessage}`);
    const scrolled = [...document.querySelectorAll('*')].filter((e) => e.scrollTop || e.scrollLeft).map((e) => `${e.scrollTop},${e.scrollLeft}`);
    return JSON.stringify([document.body.innerHTML, document.documentElement.className, document.body.className, fields, scrolled, describe(document.activeElement)]);
  }
  /** The box around everything that is painted, for cropping a preview. Empty wrappers do not count. */
  function contentBox() {
    const page = [document.documentElement, document.body].map((e) => rgba(getComputedStyle(e).backgroundColor)).filter((c) => c[3] > 0).map(String);
    const box = { l: Infinity, t: Infinity, r: -Infinity, b: -Infinity };
    const add = (q) => { if (q.width < 1 || q.height < 1) return; box.l = Math.min(box.l, q.left); box.t = Math.min(box.t, q.top); box.r = Math.max(box.r, q.right); box.b = Math.max(box.b, q.bottom); };
    for (const el of document.body.querySelectorAll('*')) {
      if (el.closest('[data-hf-live], script, style') || !visible(el) || srOnly(el)) continue;
      const st = getComputedStyle(el), bg = rgba(st.backgroundColor);
      const drawn = el.matches('svg, img, canvas, video, input, select, textarea, progress, meter') || st.backgroundImage !== 'none' || st.boxShadow !== 'none' || (bg[3] > 0 && !page.includes(String(bg))) ||
        ['Top', 'Right', 'Bottom', 'Left'].some((s) => parseFloat(st[`border${s}Width`]) > 0 && st[`border${s}Style`] !== 'none' && rgba(st[`border${s}Color`])[3] > 0);
      const q = el.getBoundingClientRect(), floats = st.boxShadow !== 'none' && el.matches('dialog[open], [popover]:popover-open');
      if (drawn) add(floats ? { left: q.left - 8, right: q.right + 8, top: q.top, bottom: q.bottom + 16, width: q.width, height: q.height } : q); // room for its shadow
      for (const n of el.childNodes) if (n.nodeType === 3 && n.data.trim()) { const range = document.createRange(); range.selectNodeContents(n); [...range.getClientRects()].forEach(add); }
    }
    return box.r > box.l ? { x: Math.max(0, box.l), y: Math.max(0, box.t), w: Math.min(innerWidth, box.r) - Math.max(0, box.l), h: Math.min(innerHeight, box.b) - Math.max(0, box.t), backdrop: !!document.querySelector('dialog:modal') || [...document.querySelectorAll('[popover]:popover-open')].some((p) => rgba(getComputedStyle(p, '::backdrop').backgroundColor)[3] > 0) } : null;
  }
  /** Overflow and missing names, seen twice before they count: a demo that is slow to start may still be filling itself in. */
  async function structure(gap = 600) {
    let over = overflow(), bare = interactive().filter((el) => !name(el));
    if (over.x > 1 || over.y > 1 || bare.length) {
      await Promise.all([wait(gap), frames(20)]);
      const now = overflow();
      over = { x: Math.min(over.x, now.x), y: Math.min(over.y, now.y) };
      // What has left the page in the meantime never had a name while it was there.
      bare = bare.filter((el) => !el.isConnected || !name(el));
    }
    return { over, bare: bare.map(describe), widest: over.x > 1 ? widest() : null };
  }
  /**
   * The sideways overflow with the wider letters of other machines. Linux without system fonts shows DejaVu Sans, as the
   * checks on GitHub do. Verdana has nearly the same widths, so a Mac or Windows machine finds the same pages.
   * size-adjust makes up for the small rest, such as the width of an empty input.
   */
  async function wideText() {
    const style = document.createElement('style'), face = (weight, names) => `@font-face{font-family:hf-wide;font-weight:${weight};size-adjust:101%;src:${names.map((n) => `local("${n}")`).join()}}`;
    style.textContent = `${face('1 599', ['DejaVu Sans', 'DejaVuSans', 'Verdana'])}${face('600 1000', ['DejaVu Sans Bold', 'DejaVuSans-Bold', 'Verdana Bold', 'Verdana-Bold'])}:root{--font-ui:hf-wide,Verdana,sans-serif!important}`;
    document.head.append(style);
    try {
      await Promise.all([document.fonts.load('14px hf-wide'), document.fonts.load('700 14px hf-wide')]).catch(() => {});
      await frames(2);
      let { x } = overflow();
      if (x > 1) { await Promise.all([wait(200), frames(6)]); x = Math.min(x, overflow().x); }
      return { x, widest: x > 1 ? widest() : null };
    } finally { style.remove(); }
  }
  /** True for what a native modal dialog has made inert. */
  const behindModal = (el) => { const open = [...document.querySelectorAll('dialog:modal')].at(-1); return !!open && !open.contains(el); };

  const smallText = (min) => {
    const found = new Map();
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const el = walk.currentNode.parentElement;
      if (!walk.currentNode.data.trim() || !el || el instanceof SVGElement || el.closest('script, style, template, [data-hf-live]') || !visible(el)) continue;
      const px = parseFloat(getComputedStyle(el).fontSize);
      if (px < min - 0.01) found.set(`${px}|${walk.currentNode.data.trim().slice(0, 24)}`, { px: Math.round(px * 10) / 10, text: walk.currentNode.data.trim().slice(0, 24) });
    }
    return [...found.values()].sort((a, b) => a.px - b.px);
  };

  window.__hfAudit = {
    describe, name, interactive, targets, unlabelled, contrast, contrastSettled, smallText, settle, frames, behindModal,
    focus: () => { const el = document.activeElement; return { el: describe(el), value: el?.getAttribute?.('aria-valuetext') ?? el?.getAttribute?.('aria-valuenow') ?? (el && 'value' in el && el.type !== 'password' && typeof el.value === 'string' && el.value ? el.value.slice(0, 80) : undefined) }; },
    announced: () => [...document.querySelectorAll('[aria-live]:not([aria-live=off]), [role=status], [role=alert], [role=log]')].map((n) => n.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean),
    overflow, structure, wideText, duplicateIds, signature, contentBox,
  };
}
