// Opens a demo and runs steps on it, recording frames, focus, announcements and errors. Used by drive.mjs.
import { mkdirSync, renameSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { viewportOf, demoUrl } from './components.mjs';
import { watchPage } from './browser.mjs';
import { installAudit } from './audit.mjs';
import { createHands } from './steps.mjs';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Returns { entries, run(step), report(), page }. The first entry describes the page after loading. */
export async function openRecorder({ browser, base }, c, opts) {
  const engine = opts.engine ?? 'chromium';
  const viewport = viewportOf(c);
  if (opts.size) [viewport.width, viewport.height] = opts.size.split('x').map(Number);
  const out = path.resolve(opts.out);
  mkdirSync(out, { recursive: true });
  const scale = Math.max(viewport.width, viewport.height) <= 500 ? 2 : 1;
  const wheelScale = engine === 'chromium' ? scale : 1; // Chromium divides wheel deltas by the device scale factor
  const context = await browser.newContext({ viewport, deviceScaleFactor: scale, hasTouch: !!opts.touch, reducedMotion: opts['reduced-motion'] ? 'reduce' : 'no-preference' });
  await installAudit(context);
  await context.addInitScript(() => {
    window.__hfT = null;
    for (const t of ['pointerdown', 'touchstart', 'mousedown', 'pointermove', 'wheel', 'keydown', 'keyup', 'beforeinput']) {
      window.addEventListener(t, (e) => { window.__hfT ??= performance.timeOrigin + e.timeStamp; }, { capture: true, passive: true });
    }
  });
  const page = await context.newPage();
  const log = await watchPage(page, base, c.dir);
  const cdp = engine === 'chromium' ? await context.newCDPSession(page) : null;
  const url = demoUrl(base, c, { theme: opts.theme, preview: opts.preview, state: opts.state });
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

  const hands = createHands({ page, cdp, viewport, wheelScale, touch: !!opts.touch });
  const entries = [];
  const num = (i) => String(i).padStart(2, '0');
  const still = async (name) => { await page.screenshot({ path: path.join(out, name) }); return name; };
  const seen = async () => ({ focus: await page.evaluate(() => __hfAudit.focus()), announced: await page.evaluate(() => __hfAudit.announced()) });
  const first = { step: 0, do: 'load', ...(await seen()), shots: [await still('00-start.png')] };
  if (log.errors.length) first.errors = log.errors.slice();
  entries.push(first);
  let spoken = JSON.stringify(first.announced);

  async function run(s) {
    const i = entries.length;
    const entry = { step: i, ...s, ok: true };
    const errorsBefore = log.errors.length;
    const burst = typeof s.burst === 'object' ? { shots: 6, every: 60, ...s.burst } : { shots: s.burst ?? 0, every: 60 };
    try {
      const gesture = await hands.prepare(s, entry);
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
        const name = `${num(i)}-${s.do}-b${k + 1}.jpg`;
        writeFileSync(path.join(out, name), Buffer.from(f.data, 'base64'));
        entry.shots.push(name);
      }
    } catch (err) {
      entry.ok = false;
      entry.error = err.message.split('\n')[0];
      entry.shots ??= [];
    }
    await cut();
    entry.shots.push(await still(`${num(i)}-${s.do}.png`));
    const now = await seen();
    entry.focus = now.focus;
    if (hands.held.length) entry.keysDown = [...hands.held];
    if (JSON.stringify(now.announced) !== spoken) { entry.announced = now.announced; spoken = JSON.stringify(now.announced); }
    if (log.errors.length > errorsBefore) entry.errors = log.errors.slice(errorsBefore);
    entries.push(entry);
    return entry;
  }

  /** Writes log.json and returns its text. */
  function report() {
    const failures = entries.filter((e) => e.ok === false);
    const top = { id: c.id, engine, touch: !!opts.touch, theme: opts.theme ?? 'paper', viewport, consoleErrors: log.errors.length, outsideRequests: log.requests, failedSteps: failures.length, out };
    if (failures.length) top.failures = failures.map(failure);
    const text = `${JSON.stringify(top, null, 1).slice(0, -2)},\n "steps": [\n${entries.map((e) => `  ${JSON.stringify(e)}`).join(',\n')}\n ]\n}\n`;
    const file = path.join(out, 'log.json');
    writeFileSync(`${file}.tmp`, text);
    renameSync(`${file}.tmp`, file);
    return text;
  }
  return { entries, run, report, page, out, viewport, engine };
}

const failure = (e) => `step ${e.step} (${e.do}): ${e.error}`;

/** One or more plain lines for people and logs: what failed, what was ambiguous. Goes to stderr, stdout stays JSON. */
export function verdict(entries) {
  const steps = entries.filter((e) => e.do !== 'load'), failed = steps.filter((e) => !e.ok);
  return [
    ...steps.filter((e) => e.warning).map((e) => `warn step ${e.step} (${e.do}): ${e.warning}`),
    ...failed.map((e) => `FAIL ${failure(e)}`),
    failed.length ? `FAILED: ${failed.length} of ${steps.length} step(s) could not be done` : `ok: ${steps.length} step(s) done`,
  ].join('\n');
}
