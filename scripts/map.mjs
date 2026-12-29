#!/usr/bin/env node
// Search and check the map of all pieces (map/*.json).
//   node scripts/map.mjs seat map                 the pieces closest to these words
//   node scripts/map.mjs --batch names.txt        one search per line, the three closest for each
//   node scripts/map.mjs --check                  unique ids and names, fields, "in" exists
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const files = readdirSync(path.join(ROOT, 'map')).filter((f) => f.endsWith('.json')).sort();
const all = [], problems = [];
for (const f of files) {
  try {
    const m = JSON.parse(readFileSync(path.join(ROOT, 'map', f), 'utf8'));
    if (m.area !== f.slice(0, -5)) problems.push(`${f}: "area" is ${m.area}`);
    for (const p of m.pieces) all.push({ ...p, area: m.area });
  } catch (e) { problems.push(`${f}: ${e.message}`); }
}

const KINDS = new Set(['element', 'component', 'section', 'layout', 'screen', 'page', 'flow']);
const SMALL = new Set('a an and as at by for from in into is it its of on or that the this to with your one what who how'.split(' '));
const stem = (w) => (w.length > 4 ? w.replace(/(ings?|ers?|ed|es|s)$/, '') : w.length > 3 ? w.replace(/s$/, '') : w);
const words = (s) => String(s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^a-z0-9]+/).filter((w) => w && !SMALL.has(w)).map(stem);

if (args.includes('--check')) {
  const ids = new Map(), names = new Map();
  const web = new Map(JSON.parse(readFileSync(path.join(ROOT, 'index/webkit.json'), 'utf8')).sections.flatMap((s) => s.types).map((t) => [t.id, t]));
  const devices = new Set(readdirSync(path.join(ROOT, 'components')).flatMap((d) => { try { return readdirSync(path.join(ROOT, 'components', d)); } catch { return []; } }));
  for (const p of all) {
    const at = `${p.area}/${p.id}`;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.id ?? '')) problems.push(`${at}: id is not kebab-case`);
    if (!p.name || !p.what) problems.push(`${at}: name or what is missing`);
    if (!KINDS.has(p.kind)) problems.push(`${at}: kind "${p.kind}"`);
    if (!(p.usefulness >= 0 && p.usefulness <= 100)) problems.push(`${at}: usefulness "${p.usefulness}"`);
    if (ids.has(p.id)) problems.push(`${at}: id is also in ${ids.get(p.id)}`); else ids.set(p.id, p.area);
    const n = String(p.name).toLowerCase();
    if (names.has(n)) problems.push(`${at}: name is also ${names.get(n)}`); else names.set(n, at);
    for (const x of p.in ?? []) if (!web.has(x) && !devices.has(x)) problems.push(`${at}: "in" ${x} does not exist`);
    for (const w of p.ways ?? []) if (w.in) {
      const [t, o] = w.in.split('/');
      if (!(web.has(t) && (!o || existsSync(path.join(ROOT, 'web', web.get(t).section, t, `${o}.html`)))) && !devices.has(w.in)) problems.push(`${at}: way "${w.name}" is in ${w.in}, which does not exist`);
    }
    for (const r of p.refs ?? []) if (r.url && !/^https?:\/\/[^\s]+$/.test(r.url)) problems.push(`${at}: address "${r.url}"`);
  }
  console.log(problems.slice(0, 60).join('\n') + (problems.length ? '\n' : '') + `map: ${all.length} pieces in ${files.length} areas, ${problems.length} problem(s)`);
  process.exit(problems.length ? 1 : 0);
}

const index = all.map((p) => ({ p, names: [p.name, p.id, ...(p.aka ?? [])].map(words), ways: (p.ways ?? []).map((w) => ({ name: w.name, w: words(w.name) })), what: new Set(words(p.what)) }));
const seen = new Map();
for (const x of index) for (const w of new Set([...x.names.flat(), ...x.what])) seen.set(w, (seen.get(w) ?? 0) + 1);
const weight = (w) => Math.log(1 + index.length / (seen.get(w) ?? 0.5));
const overlap = (q, t) => { const s = new Set(t), hit = q.filter((w) => s.has(w)).reduce((n, w) => n + weight(w), 0); return hit ? (2 * hit) / (q.reduce((n, w) => n + weight(w), 0) + t.reduce((n, w) => n + weight(w), 0)) : 0; };
function search(text, count) {
  const q = words(text), total = q.reduce((n, w) => n + weight(w), 0) || 1;
  return index.map((x) => {
    const name = Math.max(...x.names.map((n) => overlap(q, n)));
    let way = '', best = 0; // a way that has every word counts nearly as much as a name
    for (const w of x.ways) { const set = new Set(w.w), s = Math.max(overlap(q, w.w), q.every((y) => set.has(y)) ? 1 : 0); if (s > best) { best = s; way = w.name; } }
    const bag = new Set([...x.names.flat(), ...x.what]);
    const what = q.filter((w) => bag.has(w)).reduce((n, w) => n + weight(w), 0) / total;
    return { ...x.p, score: Math.max(name, best * 0.9, what * 0.75), way: best > 0.6 && best * 0.9 > name * 0.8 ? way : '' };
  }).filter((x) => x.score > 0.25).sort((a, b) => b.score - a.score || (b.usefulness ?? 0) - (a.usefulness ?? 0)).slice(0, count);
}
const line = (x) => `  ${x.score.toFixed(2)} ${x.id} [${x.area}, ${x.usefulness}] ${x.name}${x.way ? ` (way: ${x.way})` : ''}: ${x.what}`;
const b = args.indexOf('--batch');
if (b >= 0) for (const l of readFileSync(args[b + 1], 'utf8').split('\n').filter((s) => s.trim())) console.log(`${l.trim()}\n${search(l, 3).map(line).join('\n') || '  nothing close'}`);
else if (args.length) console.log(search(args.join(' '), 12).map(line).join('\n') || 'Nothing close. Try other words before you add it.');
else console.log(`map: ${all.length} pieces in ${files.length} areas. Give words to search for, --batch <file> or --check.`);
