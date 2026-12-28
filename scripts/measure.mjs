#!/usr/bin/env node
// Prints measurements for review.json as JSON.  Usage: node scripts/measure.mjs <id>
import { pick, viewportOf, demoUrl, devices, themes, parseArgs, rejectUnknown } from './lib/components.mjs';
import { withBrowser, watchPage } from './lib/browser.mjs';
import { installAudit } from './lib/audit.mjs';

const opts = parseArgs(process.argv.slice(2));
rejectUnknown(opts, []);
if (!opts._.length) { console.error('Usage: node scripts/measure.mjs <id>'); process.exit(2); }
const c = pick([opts._[0]])[0];
const viewport = viewportOf(c);
const platformMin = devices[c.form]?.minTarget ?? 24;

const result = await withBrowser(async ({ browser, base }) => {
  const errors = new Set();
  async function open({ reduced = false, preview = false } = {}) {
    const context = await browser.newContext({ viewport, reducedMotion: reduced ? 'reduce' : 'no-preference' });
    await installAudit(context);
    const page = await context.newPage();
    const log = await watchPage(page, base, c.dir);
    await page.goto(demoUrl(base, c, { preview }), { waitUntil: 'load', timeout: 30_000 });
    await page.waitForTimeout(700);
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
    contrast.push({ theme: t.key, ...(await main.page.evaluate(() => __hfAudit.contrast())) });
  }
  await main.done();
  const measured = contrast.filter((x) => x.min !== null).sort((a, b) => a.min - b.min);

  /* Keyboard: Tab through everything, then arrows, on fresh pages. Composite widgets count through their siblings. */
  const keys = await open();
  await keys.page.evaluate(() => {
    window.__reach = new Set();
    document.addEventListener('focusin', (e) => __reach.add(e.target), true);
    if (document.activeElement !== document.body) __reach.add(document.activeElement);
    window.__all = __hfAudit.interactive().filter((el) => !el.matches(':disabled'));
  });
  const tabOrder = [];
  for (let i = 0; i < 80; i++) {
    await keys.page.keyboard.press('Tab');
    const at = await keys.page.evaluate(() => { const el = document.activeElement; const again = el.__tabbed; el.__tabbed = true; return { el: __hfAudit.describe(el), again: !!again }; });
    if (at.el === 'body' || at.again) break;
    tabOrder.push(at.el);
  }
  for (const k of ['ArrowDown', 'ArrowRight', 'ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft']) for (let i = 0; i < 6; i++) await keys.page.keyboard.press(k);
  const unreachable = await keys.page.evaluate(() => {
    const COMPOSITE = '[role=radiogroup],[role=tablist],[role=listbox],[role=grid],[role=menu],[role=menubar],[role=toolbar],[role=tree],[role=treegrid],[role=application],[aria-activedescendant],fieldset';
    return __all.filter((el) => el.isConnected && !__reach.has(el) && !el.matches('input[type=radio]')).filter((el) => {
      const group = el.closest(COMPOSITE);
      return !(group && [...__reach].some((r) => group.contains(r)));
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
});
console.log(JSON.stringify(result, null, 2));
