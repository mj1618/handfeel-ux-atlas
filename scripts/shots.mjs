#!/usr/bin/env node
// Renders the pictures: preview.jpg for a component, previews/<option>.jpg and <option>-phone.jpg for the web kit.
// Usage: node scripts/shots.mjs [address...] [--missing] [--wait ms] [--theme key] [--jobs n] [--shard i/n]
import { viewportOf, demoUrl, writeAtomic, parseArgs, rejectUnknown, themes } from './lib/components.mjs';
import { watchPage, runJobs, jobCount, shard, assertLoaded } from './lib/browser.mjs';
import { installAudit } from './lib/audit.mjs';
import { pick } from './lib/web.mjs';

const opts = parseArgs(process.argv.slice(2), ['missing']);
rejectUnknown(opts, ['missing', 'wait', 'theme', 'jobs', 'shard']);
const jobs = jobCount(opts.jobs);
const MAX = 1000, QUALITY = 78;
const todo = shard(pick(opts._), opts.shard).filter((c) => c.hasDemo && !(opts.missing && c.hasPreview && c.hasPhone !== false))
  .flatMap((c) => (c.kind === 'web' ? [{ ...c, phoneSize: false }, { ...c, phoneSize: true }].filter((s) => !(opts.missing && (s.phoneSize ? c.hasPhone : c.hasPreview))) : [c]));

const LIMIT = 60_000; // bytes, for one picture of the web kit
/** Desktop at 1200 px, phone at 390. A page-wide option shows its screen, smaller ones are cropped to what they paint. */
async function shootWeb(v, { base, open, timeout }) {
  const width = v.phoneSize ? 390 : 1200, height = v.phoneSize ? 844 : Math.min(4000, Math.max(200, v.meta?.height ?? 750));
  const context = await open({ viewport: { width, height }, isMobile: v.phoneSize, hasTouch: v.phoneSize });
  await installAudit(context);
  const page = await context.newPage();
  const log = await watchPage(page, base, v.dir);
  await page.goto(demoUrl(base, v, { theme: opts.theme ?? themes[0].key, preview: true }), { waitUntil: 'load', timeout });
  const wait = Number(opts.wait ?? 500);
  await Promise.all([page.waitForTimeout(wait), page.evaluate((n) => __hfAudit.frames(n), Math.round(wait / 35))]);
  await page.evaluate(() => __hfAudit.settle(2000));
  assertLoaded(log);
  const crop = v.meta?.width === 'container' || v.meta?.width === 'small';
  const box = crop ? await page.evaluate(() => __hfAudit.contentBox()) : null;
  const colour = await page.evaluate(() => [document.body, document.documentElement].map((e) => getComputedStyle(e).backgroundColor).find((c) => !/, 0\)$|transparent/.test(c)) ?? '#fff');
  const png = await page.screenshot({ type: 'png' });
  const lab = await context.newPage();
  const data = await lab.evaluate(async ({ src, box, colour, pad, width, limit }) => {
    const img = new Image(); img.src = src; await img.decode();
    let b = box ?? { x: 0, y: 0, w: img.width, h: img.height }, p = box ? pad : 0;
    // Behind a dialog or a sheet the whole window is shaded: take what is there, and paint no frame round it.
    if (b.backdrop) { const x = Math.max(0, b.x - p), y = Math.max(0, b.y - p); b = { x, y, w: Math.min(img.width, b.x + b.w + p) - x, h: Math.min(img.height, b.y + b.h + p) - y }; p = 0; }
    const fit = Math.min(1, width / (b.w + 2 * p));
    // The padding is even when the content touches the edge of the window: painted there, and the real picture, with its shadows, elsewhere.
    const l = Math.min(p, b.x), t = Math.min(p, b.y), r = Math.min(p, img.width - b.x - b.w), u = Math.min(p, img.height - b.y - b.h);
    for (let scale = fit; ; scale *= 0.85) {
      const cv = Object.assign(document.createElement('canvas'), { width: Math.round((b.w + 2 * p) * scale), height: Math.round((b.h + 2 * p) * scale) });
      const cx = cv.getContext('2d'); cx.imageSmoothingQuality = 'high'; cx.fillStyle = colour; cx.fillRect(0, 0, cv.width, cv.height);
      cx.drawImage(img, b.x - l, b.y - t, b.w + l + r, b.h + t + u, (p - l) * scale, (p - t) * scale, (b.w + l + r) * scale, (b.h + t + u) * scale);
      for (const q of [0.82, 0.74, 0.66, 0.58]) { const out = cv.toDataURL('image/jpeg', q).split(',')[1]; if (out.length * 0.75 <= limit || scale < 0.4) return out; }
    }
  }, { src: `data:image/png;base64,${png.toString('base64')}`, box, colour, pad: v.phoneSize ? 16 : 24, width, limit: LIMIT });
  const jpg = Buffer.from(data, 'base64'), file = v.phoneSize ? v.phone : v.preview;
  writeAtomic(file, jpg);
  return `${file}  ${Math.round(jpg.length / 1024)} KB${log.errors.length ? `  (${log.errors.length} console error(s): ${log.errors[0].split('\n')[0]})` : ''}`;
}

async function shoot(c, { base, open, timeout }) {
  if (c.kind === 'web') return shootWeb(c, { base, open, timeout });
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
