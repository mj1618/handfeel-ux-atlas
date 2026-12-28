#!/usr/bin/env node
// Prints measurements for review.json as JSON.  Usage: node scripts/measure.mjs <address> [--size 390x844] [--state error] [--after steps.json|'[...]'] [--touch]
// A type id measures all its options at once and returns { id, options: [...] }.
// --after runs drive.mjs steps first, so that a later screen is measured instead of the first one.
import { readFileSync } from 'node:fs';
import { viewportOf, demoUrl, devices, themes, parseArgs, rejectUnknown } from './lib/components.mjs';
import { withBrowser, watchPage, pool } from './lib/browser.mjs';
import { pick } from './lib/web.mjs';
import { installAudit } from './lib/audit.mjs';
import { createHands } from './lib/steps.mjs';
import { parseSteps } from './lib/live.mjs';

const opts = parseArgs(process.argv.slice(2), ['touch']);
rejectUnknown(opts, ['after', 'touch', 'size', 'state']);
if (!opts._.length) { console.error("Usage: node scripts/measure.mjs <address> [--size 390x844] [--state error] [--after steps.json|'[...]'] [--touch]"); process.exit(2); }
let after = [];
try { if (opts.after) after = parseSteps(/^\s*[[{]/.test(opts.after) ? opts.after : readFileSync(opts.after === '-' ? 0 : opts.after, 'utf8')); } catch (err) { console.error(err.message); process.exit(2); }
const chosen = pick([opts._[0]]);

async function measure(c, { browser, base }) {
  const viewport = viewportOf(c);
  if (opts.size) [viewport.width, viewport.height] = opts.size.split('x').map(Number);
  const platformMin = devices[c.form]?.minTarget ?? (viewport.width < 768 || opts.touch ? 44 : 24);
  const errors = new Set();
  async function open({ reduced = false, preview = false } = {}) {
    const context = await browser.newContext({ viewport, hasTouch: !!opts.touch, reducedMotion: reduced ? 'reduce' : 'no-preference' });
    await installAudit(context);
    const page = await context.newPage();
    const log = await watchPage(page, base, c.dir);
    await page.goto(demoUrl(base, c, { preview, state: opts.state }), { waitUntil: 'load', timeout: 30_000 });
    await page.waitForTimeout(700);
    if (!preview) await page.evaluate(() => __hfAudit.settle(4000));
    if (!preview && after.length) {
      const hands = createHands({ page, cdp: await context.newCDPSession(page), viewport, touch: !!opts.touch });
      for (const [i, s] of after.entries()) {
        try { await (await hands.prepare(s, {}))(); } catch (err) { throw new Error(`--after step ${i + 1} (${s.do}): ${err.message.split('\n')[0]}. Nothing was measured.`); }
        await page.waitForTimeout(s.settle ?? 400);
      }
      if (hands.held.length) await (await hands.prepare({ do: 'keyup' }, {}))();
      await page.evaluate(() => __hfAudit.settle(4000));
    }
    return { page, done: async () => { log.errors.forEach((e) => errors.add(e.split('\n')[0])); await context.close(); } };
  }

  const main = await open();
  const load = await main.page.evaluate(() => {
    const n = performance.getEntriesByType('navigation')[0];
    return { loadMs: Math.round(n.loadEventEnd), firstPaintMs: Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? 0) || null, htmlKB: Math.round(n.decodedBodySize / 102.4) / 10 };
  });
  const targets = await main.page.evaluate(() => __hfAudit.targets());
  const unlabelled = await main.page.evaluate(() => __hfAudit.unlabelled());
  const aimed = targets.filter((t) => !t.exempt);

  /* Contrast in every theme, with transitions off so colours are final. */
  await main.page.addStyleTag({ content: '*,*::before,*::after{transition:none!important}' });
  const contrast = [];
  for (const t of themes) {
    await main.page.evaluate((k) => hf.setTheme(k), t.key);
    await main.page.waitForTimeout(60);
    contrast.push({ theme: t.key, ...(await main.page.evaluate(() => __hfAudit.contrastSettled())) });
  }
  await main.done();
  const measured = contrast.filter((x) => x.min !== null).sort((a, b) => a.min - b.min);

  /* Keyboard: Tab through everything, then arrows, on fresh pages. Composite widgets count through their siblings. */
  const keys = await open();
  await keys.page.evaluate(() => {
    window.__reach = new Set();
    document.addEventListener('focusin', (e) => __reach.add(e.target), true);
    if (document.activeElement !== document.body) __reach.add(document.activeElement);
    window.__started = document.activeElement !== document.body;
    window.__all = __hfAudit.interactive().filter((el) => !el.matches(':disabled') && !__hfAudit.behindModal(el));
  });
  const tabOrder = [];
  const { started, count } = await keys.page.evaluate(() => ({ started: __started, count: __all.length }));
  let wrapped = !after.length && !started; // after steps, or when the demo takes the focus itself, it starts somewhere in the middle: go round once
  for (let i = 0; i < Math.min(300, Math.max(80, count + 20)); i++) {
    await keys.page.keyboard.press('Tab');
    const at = await keys.page.evaluate(() => { const el = document.activeElement; const again = el.__tabbed; el.__tabbed = true; return { el: __hfAudit.describe(el), again: !!again }; });
    if (at.el === 'body' && !wrapped) { wrapped = true; continue; }
    if (at.el === 'body' || at.again) break;
    tabOrder.push(at.el);
  }
  for (const k of ['ArrowDown', 'ArrowRight', 'ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft']) for (let i = 0; i < 6; i++) await keys.page.keyboard.press(k);
  const unreachable = await keys.page.evaluate(() => {
    const COMPOSITE = '[role=radiogroup],[role=tablist],[role=listbox],[role=grid],[role=menu],[role=menubar],[role=toolbar],[role=tree],[role=treegrid],[role=application],[aria-activedescendant],fieldset';
    return __all.filter((el) => el.isConnected && !__reach.has(el) && !el.matches('input[type=radio]')).filter((el) => {
      const group = el.closest(COMPOSITE);
      // Options are often reached from a text box that keeps the focus and points at its list.
      const points = (r) => group.id && `${r.getAttribute('aria-controls') ?? ''} ${r.getAttribute('aria-owns') ?? ''}`.split(' ').includes(group.id);
      // One of a set that shares a single Tab stop: the arrow keys go to the others.
      const kin = (r) => r !== el && el.getAttribute('tabindex') === '-1' && r.tagName === el.tagName && r.classList[0] === el.classList[0] && r.getAttribute('role') === el.getAttribute('role');
      return ![...__reach].some((r) => kin(r) || (group && (group.contains(r) || points(r))));
    }).map(__hfAudit.describe);
  });
  await keys.done();

  /* Reduced motion: does the idle preview still move, and are long or endless animations still running? */
  async function idle(reduced) {
    const p = await open({ reduced, preview: true });
    const shots = [];
    for (let i = 0; i < 4; i++) { shots.push((await p.page.screenshot()).toString('base64')); await p.page.waitForTimeout(350); }
    const running = await p.page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running' && (a.effect?.getComputedTiming().endTime ?? 0) > 1000).length);
    await p.done();
    return { moves: new Set(shots).size > 1, longAnimations: running };
  }
  const normal = await idle(false), reduced = await idle(true);

  return {
    id: c.id,
    ...(after.length ? { after } : {}),
    // Paste into review.json final.measured (keyboardOnly still needs you to finish the tasks without a pointer).
    measured: { minTargetPx: aimed.length ? Math.min(...aimed.map((t) => t.min)) : null, keyboardOnly: unreachable.length === 0, consoleErrors: errors.size, minContrast: measured[0]?.min ?? null },
    targets: { count: aimed.length, platformMinPx: platformMin, under: aimed.filter((t) => t.min < platformMin).map((t) => `${t.el} ${t.w}x${t.h}`), covered: aimed.filter((t) => t.covered).map((t) => t.el), unlabelled },
    keyboard: { tabOrder, unreachable },
    contrast: {
      note: 'Large text (24px, or 18.7px bold) is scaled so that 4.5 is always the pass mark.',
      worstTheme: measured[0]?.theme ?? null, checked: contrast[0].checked, overImageOrGradient: contrast[0].unmeasured,
      low: contrast.flatMap((x) => x.low.map((l) => `${x.theme}: "${l.text}" ${l.ratio}, needs ${l.need}`)).slice(0, 24),
    },
    reducedMotion: { honoured: !reduced.longAnimations && !(normal.moves && reduced.moves), normal, reduced, note: 'Measured on the idle preview. A ticking clock or live data also counts as movement: look before you judge.' },
    load, consoleErrors: [...errors],
  };
}

const result = await withBrowser(async (env) => {
  const all = await pool(chosen, (c) => measure(c, env));
  return chosen.length === 1 ? all[0] : { id: chosen[0].type?.id ?? opts._[0], options: all };
}).catch((err) => { console.error(err.message.split('\n')[0]); process.exitCode = 1; });
if (result) console.log(JSON.stringify(result, null, 2));
