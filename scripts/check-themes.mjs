#!/usr/bin/env node
// Proves the contrast of every theme in kit/themes.css.  Usage: node scripts/check-themes.mjs [--table]
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { ROOT, themes } from './lib/components.mjs';
import { contrast } from './lib/color.mjs';

const read = (f) => readFileSync(path.join(ROOT, f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const props = (body) => Object.fromEntries([...body.matchAll(/(--[\w-]+|color-scheme)\s*:\s*([^;]+);/g)].map((m) => [m[1].replace(/^--/, ''), m[2].trim()]));
const blocks = Object.fromEntries([...read('kit/themes.css').matchAll(/html\[data-theme="([\w-]+)"\]\s*\{([^}]*)\}/g)].map((m) => [m[1], props(m[2])]));
const defaults = props(/:root\s*\{([^}]*)\}/.exec(read('kit/tokens.css'))[1]);

const COLOURS = ['bg', 'surface', 'surface-2', 'text', 'text-muted', 'border', 'accent', 'on-accent', 'accent-2', 'on-accent-2', 'good', 'warn', 'bad', 'info', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6'];
const TEXTS = ['text', 'text-muted', 'accent', 'accent-2', 'good', 'warn', 'bad', 'info'];
const PAIRS = [
  ...TEXTS.flatMap((t) => ['bg', 'surface', 'surface-2'].map((b) => [t, b, 4.5])),
  ['on-accent', 'accent', 4.5], ['on-accent-2', 'accent-2', 4.5],
  ...[1, 2, 3, 4, 5, 6].flatMap((n) => ['bg', 'surface'].map((b) => [`c${n}`, b, 3])),
];

const problems = [];
const rows = [];
if (themes.length < 12) problems.push(`only ${themes.length} themes, need 12`);
for (const key of Object.keys(blocks)) if (!themes.some((t) => t.key === key)) problems.push(`${key}: in themes.css but not themes.json`);
for (const { key, scheme, swatch } of themes) {
  const t = blocks[key];
  if (!t) { problems.push(`${key}: in themes.json but not themes.css`); continue; }
  const bad = COLOURS.filter((c) => !/^#[0-9a-f]{6}$/i.test(t[c] ?? ''));
  if (bad.length) { problems.push(`${key}: missing or not #rrggbb: ${bad.join(', ')}`); continue; }
  if (t['color-scheme'] !== scheme) problems.push(`${key}: color-scheme is ${t['color-scheme']}, themes.json says ${scheme}`);
  const want = ['bg', 'surface', 'text', 'accent', 'accent-2'].map((c) => t[c]);
  if (swatch.join() !== want.join()) problems.push(`${key}: swatch is stale, expected ${want.join(' ')}`);
  let worst = { r: 99 };
  for (const [fg, bg, min] of PAIRS) {
    const r = contrast(t[fg], t[bg]);
    if (r < min) problems.push(`${key}: ${fg} on ${bg} is ${r.toFixed(2)}, needs ${min}`);
    if (min === 4.5 && r < worst.r) worst = { r, pair: `${fg} on ${bg}` };
  }
  rows.push(`${key.padEnd(12)} ${scheme.padEnd(6)} lowest text contrast ${worst.r.toFixed(2)}  (${worst.pair})`);
}
for (const c of COLOURS) if (defaults[c] !== blocks[themes[0].key]?.[c]) problems.push(`tokens.css --${c} differs from the default theme "${themes[0].key}"`);

if (process.argv.includes('--table') || problems.length) console.log(rows.join('\n'));
problems.forEach((p) => console.log(`FAIL ${p}`));
console.log(problems.length ? `themes: ${problems.length} problem(s)` : `themes: ${themes.length} pass, ${PAIRS.length} pairs each`);
process.exit(problems.length ? 1 : 0);
