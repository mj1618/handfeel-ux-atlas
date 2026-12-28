#!/usr/bin/env node
// Renders preview.jpg for the gallery.  Usage: node scripts/shots.mjs [id...] [--missing] [--wait ms] [--theme key]
import { pick, viewportOf, demoUrl, writeAtomic, parseArgs, rejectUnknown, themes } from './lib/components.mjs';
import { withBrowser, watchPage, pool } from './lib/browser.mjs';

const opts = parseArgs(process.argv.slice(2), ['missing']);
rejectUnknown(opts, ['missing', 'wait', 'theme']);
const MAX = 1000, QUALITY = 78;
const todo = pick(opts._).filter((c) => c.hasDemo && !(opts.missing && c.hasPreview));
let failed = 0;

if (todo.length) await withBrowser(({ browser, base }) => pool(todo, async (c) => {
  const viewport = viewportOf(c);
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2 });
  try {
    const page = await context.newPage();
    const log = await watchPage(page, base, c.dir);
    await page.goto(demoUrl(base, c, { theme: opts.theme ?? themes[0].key, preview: true }), { waitUntil: 'load', timeout: 30_000 });
    await page.waitForTimeout(Number(opts.wait ?? 1200));
    const long = Math.max(viewport.width, viewport.height);
    let jpg;
    if (long * 2 <= MAX) jpg = await page.screenshot({ type: 'jpeg', quality: QUALITY });
    else {
      // Shoot at 2x and scale down: hairlines survive better than rendering small.
      const png = await page.screenshot({ type: 'png' });
      const lab = await context.newPage();
      const data = await lab.evaluate(async ({ src, w, h, q }) => {
        const img = new Image(); img.src = src; await img.decode();
        const cv = Object.assign(document.createElement('canvas'), { width: w, height: h });
        const cx = cv.getContext('2d'); cx.imageSmoothingQuality = 'high'; cx.drawImage(img, 0, 0, w, h);
        return cv.toDataURL('image/jpeg', q).split(',')[1];
      }, { src: `data:image/png;base64,${png.toString('base64')}`, w: Math.round(viewport.width * MAX / long), h: Math.round(viewport.height * MAX / long), q: QUALITY / 100 });
      jpg = Buffer.from(data, 'base64');
    }
    writeAtomic(`${c.dir}/preview.jpg`, jpg);
    console.log(`${c.dir}/preview.jpg  ${Math.round(jpg.length / 1024)} KB${log.errors.length ? `  (${log.errors.length} console error(s): ${log.errors[0].split('\n')[0]})` : ''}`);
  } catch (err) {
    failed++;
    console.log(`FAIL ${c.id}: ${err.message.split('\n')[0]}`);
  } finally { await context.close(); }
}));
console.log(`${todo.length - failed} preview(s) written${failed ? `, ${failed} failed` : ''}`);
process.exitCode = failed ? 1 : 0;
