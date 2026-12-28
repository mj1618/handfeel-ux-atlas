#!/usr/bin/env node
// Drives a demo with real input events and records what happened. Full guide: scripts/README.md
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pick, viewportOf, demoUrl, parseArgs, rejectUnknown } from './lib/components.mjs';
import { withBrowser, watchPage } from './lib/browser.mjs';
import { installAudit } from './lib/audit.mjs';

const HELP = `Usage: node scripts/drive.mjs <id> <steps.json | '[...]' | -> --out <dir>
  --theme key  --touch  --engine chromium|webkit|firefox  --preview  --reduced-motion  --size 390x844  --settle 400

Steps: [{ "do": "tap", "role": "button", "name": "Save" }, { "do": "drag", "selector": "#knob", "by": [0, -80], "burst": 6 }]
Actions: tap click dblclick longpress drag swipe pinch wheel key type hover wait shot eval voice input
Guide with examples: scripts/README.md`;

const FIELDS = {
  tap: '', click: 'button', dblclick: '', longpress: 'ms', hover: '',
  drag: 'to by path duration hold', swipe: 'dir distance duration', pinch: 'scale rotate duration',
  wheel: 'dx dy repeat gap', key: 'key repeat gap hold', type: 'text gap', wait: 'ms', shot: '', eval: 'js', voice: 'text', input: 'control value phase repeat gap',
};
const COMMON = 'do selector role name text x y nth burst note settle'.split(' ');

const opts = parseArgs(process.argv.slice(2), ['touch', 'preview', 'reduced-motion', 'help']);
rejectUnknown(opts, ['out', 'theme', 'touch', 'engine', 'preview', 'reduced-motion', 'size', 'settle', 'help']);
const die = (msg) => { console.error(msg); process.exit(2); };
if (opts.help || opts._.length < 2) { console.log(HELP); process.exit(opts.help ? 0 : 2); }
if (!opts.out) die('--out <dir> is required (use a scratch directory, not the repo)');

const c = pick([opts._[0]])[0];
let steps;
try {
  const raw = opts._[1];
  steps = JSON.parse(raw === '-' ? readFileSync(0, 'utf8') : raw.trim().startsWith('[') ? raw : readFileSync(raw, 'utf8'));
} catch (err) { die(`Could not read steps: ${err.message}`); }
if (!Array.isArray(steps)) die('Steps must be a JSON array');
steps.forEach((s, i) => {
  if (!(s.do in FIELDS)) die(`Step ${i + 1}: unknown action "${s.do}". One of: ${Object.keys(FIELDS).join(' ')}`);
  const allowed = [...COMMON, ...FIELDS[s.do].split(' ')];
  const bad = Object.keys(s).filter((k) => !allowed.includes(k));
  if (bad.length) die(`Step ${i + 1} (${s.do}): unknown field ${bad.join(', ')}. Allowed: ${allowed.filter(Boolean).join(' ')}`);
});

const engine = opts.engine ?? 'chromium';
const viewport = viewportOf(c);
if (opts.size) [viewport.width, viewport.height] = opts.size.split('x').map(Number);
const out = path.resolve(opts.out);
mkdirSync(out, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const result = await withBrowser(async ({ browser, base }) => {
  const scale = Math.max(viewport.width, viewport.height) <= 500 ? 2 : 1;
  const wheelScale = engine === 'chromium' ? scale : 1; // Chromium divides wheel deltas by the device scale factor
  const context = await browser.newContext({ viewport, deviceScaleFactor: scale, hasTouch: !!opts.touch, reducedMotion: opts['reduced-motion'] ? 'reduce' : 'no-preference' });
  await installAudit(context);
  await context.addInitScript(() => {
    window.__hfT = null;
    for (const t of ['pointerdown', 'touchstart', 'mousedown', 'pointermove', 'wheel', 'keydown', 'beforeinput']) {
      window.addEventListener(t, (e) => { window.__hfT ??= performance.timeOrigin + e.timeStamp; }, { capture: true, passive: true });
    }
  });
  const page = await context.newPage();
  const log = await watchPage(page, base, c.dir);
  const cdp = engine === 'chromium' ? await context.newCDPSession(page) : null;
  const url = demoUrl(base, c, { theme: opts.theme, preview: opts.preview });
  await page.goto(url, { waitUntil: 'load', timeout: 30_000 });
  await sleep(500);

  /* ---- frame recording: the compositor's own frames in Chromium, repeated screenshots elsewhere ---- */
  let frames = [];
  if (cdp) {
    cdp.on('Page.screencastFrame', (f) => {
      cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
      frames.push({ t: f.metadata.timestamp * 1000, data: f.data });
    });
  }
  // Only on while a step runs: page.screenshot() would otherwise put its own frames in the recording.
  const roll = () => { frames = []; return cdp?.send('Page.startScreencast', { format: 'jpeg', quality: 80, everyNthFrame: 1, maxWidth: viewport.width * scale, maxHeight: viewport.height * scale }); };
  const cut = () => cdp?.send('Page.stopScreencast');
  async function record(ms, action) {
    let on = true, acting = true, failure;
    const act = action().catch((e) => { failure = e; }).finally(() => { acting = false; });
    const poll = cdp ? null : (async () => {
      while (on) { const data = (await page.screenshot({ type: 'jpeg', quality: 60 })).toString('base64'); frames.push({ t: Date.now(), data }); }
    })();
    const begin = Date.now();
    await act;
    const ended = Date.now();
    while (Date.now() - ended < ms || (acting && Date.now() - begin < 30_000)) await sleep(20);
    on = false;
    await poll;
    if (failure) throw failure;
  }
  const distinct = (list) => list.filter((f, i) => i > 0 && f.data !== list[i - 1].data);

  /* ---- targets ---- */
  function locate(s) {
    let l;
    if (s.selector) l = page.locator(s.selector);
    else if (s.role) l = page.getByRole(s.role, s.name === undefined ? {} : { name: s.name });
    else if (s.text !== undefined && s.do !== 'type' && s.do !== 'voice') l = page.getByText(s.text);
    return l && (s.nth === undefined ? l.first() : l.nth(s.nth));
  }
  async function point(s, entry) {
    const l = locate(s);
    if (!l) return s.x === undefined ? { x: viewport.width / 2, y: viewport.height / 2 } : { x: s.x, y: s.y };
    await l.waitFor({ state: 'visible', timeout: 3000 }).catch(() => { throw new Error(`target not visible: ${JSON.stringify({ selector: s.selector, role: s.role, name: s.name, text: s.text })}`); });
    await l.scrollIntoViewIfNeeded({ timeout: 2000 }).catch(() => {});
    const b = await l.boundingBox();
    // x and y next to a selector are an offset from the element's top left corner.
    const p = s.x === undefined ? { x: b.x + b.width / 2, y: b.y + b.height / 2 } : { x: b.x + s.x, y: b.y + s.y };
    const cover = await l.evaluate((el, q) => {
      const hit = document.elementFromPoint(q.x, q.y);
      return hit && !el.contains(hit) && !hit.contains(el) ? __hfAudit.describe(hit) : null;
    }, p);
    if (cover) entry.coveredBy = cover;
    return p;
  }

  /* ---- pointers ---- */
  const touch = !!opts.touch && !!cdp;
  const fingers = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map((p, id) => ({ x: p.x, y: p.y, id, radiusX: 8, radiusY: 8, force: 0.6 })) });
  const hand = {
    down: (p) => (touch ? fingers('touchStart', [p]) : page.mouse.down()),
    move: (p) => (touch ? fingers('touchMove', [p]) : page.mouse.move(p.x, p.y)),
    up: () => (touch ? fingers('touchEnd', []) : page.mouse.up()),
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

  /** Returns the gesture to run once recording has started. Anything slow or visual (finding, hovering) happens first. */
  async function prepare(s, entry) {
    const aim = async () => { const p = await point(s, entry); if (!touch) await page.mouse.move(p.x, p.y); entry.at = [Math.round(p.x), Math.round(p.y)]; return p; };
    switch (s.do) {
      case 'tap': case 'click': {
        const p = await aim();
        if (opts.touch && !cdp) return () => page.touchscreen.tap(p.x, p.y);
        if (s.button) return async () => { await page.mouse.down({ button: s.button }); await sleep(50); await page.mouse.up({ button: s.button }); };
        return async () => { await hand.down(p); await sleep(50); await hand.up(); };
      }
      case 'dblclick': {
        const p = await aim();
        if (touch) return async () => { for (let i = 0; i < 2; i++) { await hand.down(p); await sleep(40); await hand.up(); await sleep(80); } };
        return () => page.mouse.dblclick(p.x, p.y, { delay: 40 });
      }
      case 'longpress': { const p = await aim(); return async () => { await hand.down(p); await sleep(s.ms ?? 700); await hand.up(); }; }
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
        else if (s.to) pts = [p, await point({ do: 'drag', ...(typeof s.to === 'string' ? { selector: s.to } : s.to) }, {})];
        else throw new Error('drag needs "by": [dx, dy], "to": selector or [x, y], or "path": [[x, y], ...]');
        return async () => { await hand.down(p); await sleep(s.hold ?? 30); await glide(s.duration ?? (s.do === 'swipe' ? 160 : 500), along(pts), hand.move); await hand.up(); };
      }
      case 'pinch': {
        const p = await point(s, entry);
        entry.at = [Math.round(p.x), Math.round(p.y)];
        const scaleTo = s.scale ?? 1, ms = s.duration ?? 400;
        if (!touch) {
          if (s.rotate) throw new Error('rotate needs --touch in chromium');
          entry.via = 'ctrl+wheel (use --touch for two fingers)';
          return async () => { await page.mouse.move(p.x, p.y); await page.keyboard.down('Control'); for (let i = 0; i < 10; i++) { await page.mouse.wheel(0, -Math.log(scaleTo) * 10 * wheelScale); await sleep(ms / 10); } await page.keyboard.up('Control'); };
        }
        const r0 = Math.min(60, viewport.width / 5) / (scaleTo < 1 ? scaleTo : 1);
        const at = (k) => { const r = r0 * scaleTo ** k, a = ((s.rotate ?? 0) * k * Math.PI) / 180; return [{ x: p.x - r * Math.cos(a), y: p.y - r * Math.sin(a) }, { x: p.x + r * Math.cos(a), y: p.y + r * Math.sin(a) }]; };
        return async () => { await fingers('touchStart', at(0)); await glide(ms, at, (pts) => fingers('touchMove', pts)); await fingers('touchEnd', []); };
      }
      case 'wheel': await aim(); return () => times(s, () => page.mouse.wheel((s.dx ?? 0) * wheelScale, (s.dy ?? 0) * wheelScale));
      case 'key':
        if (!s.key) throw new Error('key needs "key", for example "ArrowUp" or "Control+z"');
        if (locate(s)) await locate(s).focus({ timeout: 3000 });
        if (s.hold) return async () => { const t0 = Date.now(); await page.keyboard.down(s.key); await sleep(Math.min(s.hold, 400)); while (Date.now() - t0 < s.hold) { await page.keyboard.down(s.key); await sleep(33); } await page.keyboard.up(s.key); };
        return () => times(s, () => page.keyboard.press(s.key));
      case 'type': if (locate(s)) await locate(s).focus({ timeout: 3000 }); return () => page.keyboard.type(String(s.text ?? ''), { delay: s.gap ?? 40 });
      case 'voice': return () => sendInput('voice', s.text);
      case 'input': return () => times(s, () => sendInput(s.control, s.value, s.phase));
      case 'eval': return async () => { entry.result = await page.evaluate(s.js); };
      case 'wait': return () => sleep(s.ms ?? 500);
      default: return async () => {};
    }
  }

  const entries = [];
  const num = (i) => String(i).padStart(2, '0');
  const still = async (name) => { await page.screenshot({ path: path.join(out, name) }); return name; };
  const seen = async () => ({ focus: await page.evaluate(() => __hfAudit.focus()), announced: await page.evaluate(() => __hfAudit.announced()) });
  const first = { step: 0, do: 'load', ...(await seen()), shots: [await still('00-start.png')] };
  if (log.errors.length) first.errors = log.errors.slice();
  entries.push(first);
  let spoken = JSON.stringify(first.announced);

  for (const [i, s] of steps.entries()) {
    const entry = { step: i + 1, ...s, ok: true };
    const errorsBefore = log.errors.length;
    const burst = typeof s.burst === 'object' ? { shots: 6, every: 60, ...s.burst } : { shots: s.burst ?? 0, every: 60 };
    try {
      const gesture = await prepare(s, entry);
      await sleep(160); // hover styles
      await roll();
      await sleep(cdp ? 220 : 0);
      const idle = distinct(frames).filter((f) => f.t > Date.now() - 160).length;
      frames = frames.slice(-1);
      await page.evaluate(() => { window.__hfT = null; });
      const t0 = Date.now();
      await record(Math.max(s.settle ?? Number(opts.settle ?? 400), burst.shots * burst.every), gesture);
      const start = (await page.evaluate(() => window.__hfT)) ?? t0;
      if (!['wait', 'shot', 'eval'].includes(s.do)) {
        const changed = distinct(frames).filter((f) => f.t >= start - 4);
        entry.firstChangeMs = changed.length ? Math.max(0, Math.round(changed[0].t - start)) : null;
        entry.lastChangeMs = changed.length ? Math.round(changed.at(-1).t - start) : null;
        if (idle) entry.alreadyMoving = true; // something was animating anyway, so firstChangeMs says little
      }
      entry.shots = [];
      for (let k = 0; k < burst.shots; k++) {
        const at = start + (k + 1) * burst.every;
        const f = frames.filter((q) => q.t <= at).at(-1) ?? frames[0];
        if (!f) break;
        const name = `${num(i + 1)}-${s.do}-b${k + 1}.jpg`;
        writeFileSync(path.join(out, name), Buffer.from(f.data, 'base64'));
        entry.shots.push(name);
      }
    } catch (err) {
      entry.ok = false;
      entry.error = err.message.split('\n')[0];
      entry.shots ??= [];
    }
    await cut();
    entry.shots.push(await still(`${num(i + 1)}-${s.do}.png`));
    const now = await seen();
    entry.focus = now.focus;
    if (JSON.stringify(now.announced) !== spoken) { entry.announced = now.announced; spoken = JSON.stringify(now.announced); }
    if (log.errors.length > errorsBefore) entry.errors = log.errors.slice(errorsBefore);
    entries.push(entry);
  }
  return { id: c.id, engine, touch: !!opts.touch, theme: opts.theme ?? 'paper', viewport, consoleErrors: log.errors.length, outsideRequests: log.requests, failedSteps: entries.filter((e) => e.ok === false).length, out, steps: entries };
}, { engine });

const { steps: done, ...top } = result;
const text = `${JSON.stringify(top, null, 1).slice(0, -2)},\n "steps": [\n${done.map((e) => `  ${JSON.stringify(e)}`).join(',\n')}\n ]\n}\n`;
writeFileSync(path.join(out, 'log.json'), text);
process.stdout.write(text);
