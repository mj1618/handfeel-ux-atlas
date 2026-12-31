#!/usr/bin/env node
// Writes into the map where pieces were built. Builders return that list, so no agent is needed for it.
// Usage: node scripts/link-pieces.mjs <result.json>     { "pieces": [{ "piece": "piece-id", "option": "type/option", "way": "short plain name" }] }     a device piece has "component": "component-id" in place of "option"
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { ROOT } from './lib/components.mjs';

const [file] = process.argv.slice(2);
if (!file) { console.error('Usage: node scripts/link-pieces.mjs <result.json>'); process.exit(1); }
const read = (f) => JSON.parse(readFileSync(f, 'utf8'));
const web = path.join(ROOT, 'web'), dir = path.join(ROOT, 'map'), options = new Set();
for (const s of readdirSync(web)) for (const t of readdirSync(path.join(web, s))) { try { read(path.join(web, s, t, 'type.json')).variants.forEach((v) => options.add(`${t}/${v.id}`)); } catch { /* not a type */ } }
for (const d of readdirSync(path.join(ROOT, 'components'))) { try { readdirSync(path.join(ROOT, 'components', d)).forEach((c) => options.add(c)); } catch { /* not a folder */ } }
// One piece per line, so that a change to one piece is a change to one line.
const files = readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => ({ f, lines: readFileSync(path.join(dir, f), 'utf8').split('\n') })), at = new Map();
for (const x of files) x.lines.forEach((l, i) => { if (l.startsWith('{"id"')) { const end = l.endsWith(',') ? ',' : ''; at.set(JSON.parse(end ? l.slice(0, -1) : l).id, { x, i, end, p: JSON.parse(end ? l.slice(0, -1) : l) }); } });
const line = (v) => (Array.isArray(v) ? `[${v.map(line).join(', ')}]` : v && typeof v === 'object' ? `{${Object.entries(v).map(([k, y]) => `${JSON.stringify(k)}: ${line(y)}`).join(', ')}}` : JSON.stringify(v));
let built = 0, ways = 0; const wrong = [], changed = new Set();
for (const r of read(file).pieces) {
  const option = (r.option ?? r.component).replace(/^\/|\/$/g, ''), e = at.get(r.piece), type = option.split('/')[0], way = (r.way ?? '').trim().slice(0, 60);
  if (!e || !options.has(option)) { wrong.push(`${r.piece} -> ${option}`); continue; }
  if (!e.p.in.includes(type)) { if (!e.p.in.length) built++; e.p.in.push(type); changed.add(e); }
  if (e.p.ways.some((w) => w.in === option)) continue;
  const same = e.p.ways.find((w) => w.name.toLowerCase() === way.toLowerCase());
  if (same && !same.in) same.in = option; else if (way && !same) e.p.ways.push({ name: way, in: option }); else continue;
  ways++; changed.add(e);
}
for (const e of changed) e.x.lines[e.i] = line(e.p) + e.end;
for (const x of new Set([...changed].map((e) => e.x))) { JSON.parse(x.lines.join('\n')); writeFileSync(path.join(dir, x.f), x.lines.join('\n')); }
console.log(`${built} piece(s) newly built, ${ways} way(s) linked${wrong.length ? `\nnot found, check by hand:\n${wrong.join('\n')}` : ''}`);
if (wrong.length) process.exitCode = 1;
