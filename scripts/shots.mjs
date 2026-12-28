#!/usr/bin/env node
// Renders preview.jpg for the gallery.  Usage: node scripts/shots.mjs [id...] [--missing] [--wait ms] [--theme key] [--jobs n] [--shard i/n]
import { pick, viewportOf, demoUrl, writeAtomic, parseArgs, rejectUnknown, themes } from './lib/components.mjs';
import { watchPage, runJobs, jobCount, shard, assertLoaded } from './lib/browser.mjs';
import { installAudit } from './lib/audit.mjs';

const opts = parseArgs(process.argv.slice(2), ['missing']);
rejectUnknown(opts, ['missing', 'wait', 'theme', 'jobs', 'shard']);
const jobs = jobCount(opts.jobs);
const MAX = 1000, QUALITY = 78;
const todo = shard(pick(opts._), opts.shard).filter((c) => c.hasDemo && !(opts.missing && c.hasPreview));

async function shoot(c, { base, open, timeout }) {
  const viewport = viewportOf(c);
  const context = await open({ viewport, deviceScaleFactor: 2 });
  await installAudit(context);
  const page = await context.newPage();
  const log = await watchPage(page, base, c.dir);
  await page.goto(demoUrl(base, c, { theme: opts.theme ?? themes[0].key, preview: true }), { waitUntil: 'load', timeout });
  const wait = Number(opts.wait ?? 1200);
  // On a busy machine, also wait for the frames an idle one would have painted by then.
  await Promise.all([page.waitForTimeout(wait), page.evaluate((n) => __hfAudit.frames(n), Math.round(wait / 35))]);
  assertLoaded(log);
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
  return `${c.dir}/preview.jpg  ${Math.round(jpg.length / 1024)} KB${log.errors.length ? `  (${log.errors.length} console error(s): ${log.errors[0].split('\n')[0]})` : ''}`;
}

// Lines come out in the order of the list, each as soon as everything before it is done.
const lines = new Array(todo.length);
let shown = 0, failed = 0;
await runJobs(todo, shoot, {
  jobs,
  onDone: (i, { value, error }) => {
    if (error) failed++;
    lines[i] = error ? `FAIL ${todo[i].id}: ${error.message.split('\n')[0]}` : value;
    while (lines[shown] !== undefined) console.log(lines[shown++]);
  },
});
console.log(`${todo.length - failed} preview(s) written${failed ? `, ${failed} failed` : ''}`);
process.exitCode = failed ? 1 : 0;
