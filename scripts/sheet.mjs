#!/usr/bin/env node
// Contact sheets: 30 desktop pictures on one page, to look over a whole wave without opening every file.
// Usage: node scripts/sheet.mjs <type...> --out <prefix>      writes <prefix>-0.jpg, <prefix>-1.jpg, ...
import { existsSync, readFileSync } from 'node:fs';
import { parseArgs, rejectUnknown } from './lib/components.mjs';
import { withBrowser } from './lib/browser.mjs';
import { pick } from './lib/web.mjs';

const opts = parseArgs(process.argv.slice(2), []), PER = 30;
rejectUnknown(opts, ['out']);
if (!opts._.length || !opts.out) { console.error('Usage: node scripts/sheet.mjs <type...> --out <prefix>'); process.exit(1); }
const all = pick(opts._).filter((c) => c.kind === 'web' && existsSync(c.preview));
await withBrowser(async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 1900, height: 1500 } });
  for (let i = 0; i < all.length; i += PER) {
    const cells = all.slice(i, i + PER).map((c) => `<figure><img src="data:image/jpeg;base64,${readFileSync(c.preview).toString('base64')}"><figcaption>${c.id}</figcaption></figure>`).join('');
    await page.setContent(`<style>body{margin:6px;display:grid;grid-template-columns:repeat(6,1fr);gap:6px;font:11px sans-serif}figure{margin:0;border:1px solid #999}img{width:100%;height:230px;object-fit:contain;object-position:top}figcaption{padding:2px 4px;background:#ddd}</style>${cells}`);
    await page.waitForTimeout(150);
    await page.screenshot({ path: `${opts.out}-${i / PER}.jpg`, type: 'jpeg', quality: 70, fullPage: true });
  }
});
console.log(`${all.length} picture(s) on ${Math.ceil(all.length / PER)} sheet(s)`);
