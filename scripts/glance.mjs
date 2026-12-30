#!/usr/bin/env node
// The first look of a review: what a person sees before reading. See skills/handfeel-ux-library/references/people.md
// For each demo and width: <name>-blur.png (squint: where does the eye go?), <name>.png (the first screen, sharp), and a count.
// Usage: node scripts/glance.mjs <address...> --out <dir> [--state key]
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { viewportOf, demoUrl, parseArgs, rejectUnknown, themes } from './lib/components.mjs';
import { withBrowser, pool } from './lib/browser.mjs';
import { pick } from './lib/web.mjs';

const opts = parseArgs(process.argv.slice(2), []);
rejectUnknown(opts, ['out', 'state']);
if (!opts._.length || !opts.out) { console.error('Usage: node scripts/glance.mjs <address...> --out <dir> [--state key]'); process.exit(1); }
mkdirSync(opts.out, { recursive: true });

const count = () => {
  const seen = (r) => r.width > 1 && r.height > 1 && r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth;
  const shown = (e) => e.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), range = document.createRange();
  let words = 0;
  for (let n; (n = walk.nextNode());) {
    range.selectNodeContents(n);
    if (shown(n.parentElement) && seen(range.getBoundingClientRect())) words += n.data.split(/\s+/).filter(Boolean).length;
  }
  const press = [...document.querySelectorAll('a[href],button,input:not([type=hidden]),select,textarea,summary,[role=button],[role=tab],[role=menuitem]')].filter((e) => shown(e) && seen(e.getBoundingClientRect())).length;
  return { words, press };
};

const jobs = pick(opts._).filter((c) => c.hasDemo).flatMap((c) => (c.kind === 'web' ? [{ c, width: 1280, height: 800 }, { c, width: 390, height: 844, phone: true }] : [{ c, ...viewportOf(c) }]));
const lines = await withBrowser(({ browser, base }) => pool(jobs, async ({ c, width, height, phone = false }) => {
  const context = await browser.newContext({ viewport: { width, height }, isMobile: phone, hasTouch: phone });
  const page = await context.newPage();
  await page.goto(demoUrl(base, c, { theme: themes[0].key, state: opts.state }), { waitUntil: 'load' });
  await page.waitForTimeout(600);
  const name = path.join(opts.out, `${c.kind === 'web' ? `${path.basename(path.dirname(c.file))}-${c.variant}` : c.id}-${width}`), n = await page.evaluate(count);
  await page.screenshot({ path: `${name}.png` });
  await page.addStyleTag({ content: 'html{filter:blur(7px)!important}' });
  await page.screenshot({ path: `${name}-blur.png` });
  await context.close();
  return `${String(n.words).padStart(4)} words  ${String(n.press).padStart(3)} to press  ${name}-blur.png`;
}));
console.log(lines.join('\n'));
