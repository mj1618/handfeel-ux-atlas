#!/usr/bin/env node
// Adds what a round of widening found to the map (workflow widen-map), one piece per line.
// Usage: node scripts/add-pieces.mjs <joined.json>
// { "pieces": [{ "area", "piece": { id, name, ... } }], "ways": [{ "piece": "piece-id", "way": "short plain name" }] }
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { ROOT } from './lib/components.mjs';

const [file] = process.argv.slice(2);
if (!file) { console.error('Usage: node scripts/add-pieces.mjs <joined.json>'); process.exit(1); }
const { pieces = [], ways = [] } = JSON.parse(readFileSync(file, 'utf8')), dir = path.join(ROOT, 'map');
const line = (v) => (Array.isArray(v) ? `[${v.map(line).join(', ')}]` : v && typeof v === 'object' ? `{${Object.entries(v).map(([k, y]) => `${JSON.stringify(k)}: ${line(y)}`).join(', ')}}` : JSON.stringify(v));
const areas = new Map(readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => [f.slice(0, -5), { f, lines: readFileSync(path.join(dir, f), 'utf8').split('\n') }])), at = new Map(), names = new Set();
for (const a of areas.values()) a.lines.forEach((l) => { if (l.startsWith('{"id"')) { const p = JSON.parse(l.replace(/,$/, '')); at.set(p.id, { a, start: l }); names.add(p.name.toLowerCase()); } });
const wrong = []; let added = 0, newWays = 0;
for (const { area, piece: p } of pieces) {
  const a = areas.get(area);
  if (!a || at.has(p.id) || names.has(p.name.toLowerCase())) { wrong.push(`${area}/${p.id}: ${a ? 'id or name exists already' : 'no such area'}`); continue; }
  const { id, name, kind, what, aka = [], usefulness, showy = false, trades = [], refs = [], ways: w = [] } = p;
  const last = a.lines.findLastIndex((l) => l.startsWith('{"id"')), l = line({ id, name, kind, what, aka, usefulness, showy, trades, refs, ways: w, in: [] });
  a.lines[last] = `${a.lines[last].replace(/,$/, '')},`; a.lines.splice(last + 1, 0, l);
  at.set(id, { a }); names.add(name.toLowerCase()); added++;
}
for (const { piece, way } of ways) {
  const a = at.get(piece)?.a, i = a?.lines.findIndex((l) => l.startsWith(`{"id": ${JSON.stringify(piece)},`)) ?? -1;
  if (i < 0) { wrong.push(`way for ${piece}: no such piece`); continue; }
  const end = a.lines[i].endsWith(',') ? ',' : '', p = JSON.parse(end ? a.lines[i].slice(0, -1) : a.lines[i]), name = way.trim().slice(0, 60);
  if (p.ways.some((w) => w.name.toLowerCase() === name.toLowerCase())) continue;
  p.ways.push({ name, in: '' }); a.lines[i] = line(p) + end; newWays++;
}
for (const { f, lines } of areas.values()) { const s = lines.join('\n'); JSON.parse(s); writeFileSync(path.join(dir, f), s); }
console.log(`${added} piece(s) and ${newWays} way(s) added${wrong.length ? `\nleft out:\n${wrong.join('\n')}` : ''}`);
