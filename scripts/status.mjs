#!/usr/bin/env node
// Where things stand: what is planned, built, tested. Usage:
//   node scripts/status.mjs                 the numbers
//   node scripts/status.mjs --build         pieces that are mapped and not built, most useful first (--showy: those for show too)
//   node scripts/status.mjs --review        what is built and waits for a test, most useful first
//   node scripts/status.mjs --again         reviewed before we judged by what a person sees at a glance, most useful first
//   node scripts/status.mjs <id>...         one type or component
//   add --json for data
import { readStatus, statusMd, pieceCounts } from './lib/status.mjs';

const args = process.argv.slice(2), flag = (f) => args.includes(`--${f}`), ids = args.filter((a) => !a.startsWith('--'));
const unknown = args.filter((a) => a.startsWith('--') && !['--build', '--review', '--again', '--json', '--showy'].includes(a));
if (unknown.length) { console.error(`unknown option ${unknown.join(' ')}`); process.exit(1); }
const s = readStatus();
const out = (data, text) => console.log(flag('json') ? JSON.stringify(data, null, 1) : text);
if (ids.length) {
  for (const id of ids) {
    const x = s.map.flatMap((a) => a.pieces).find((p) => p.id === id && !s.types.some((t) => t.id === id)) ?? s.types.find((t) => t.id === id) ?? s.components.find((c) => c.id === id) ?? s.planned.types.find((t) => t.id === id) ?? null;
    out(x, x ? `${id}: ${Object.entries(x).filter(([k]) => k !== 'id').map(([k, v]) => `${k} ${Array.isArray(v) ? v.join(' ') || '-' : v}`).join(', ')}` : `${id}: unknown`);
    if (!x) process.exitCode = 1;
  }
} else if (flag('build') && s.map.length) {
  const list = s.map.flatMap((a) => a.pieces.map((p) => ({ ...p, area: a.id }))).filter((p) => p.status === 'mapped' && (flag('showy') || !p.showy)).sort((a, b) => (b.usefulness ?? 0) - (a.usefulness ?? 0));
  out(list, list.map((p) => `${String(p.usefulness).padStart(3)}  ${p.id}  ${p.name} [${p.area}, ${p.kind}]${p.brief ? ' brief ready' : ''}: ${p.what}`).join('\n'));
} else if (flag('build')) {
  out(s.planned, [...s.planned.types.map((t) => `${String(t.usefulness).padStart(3)}  ${t.id}  ${t.name}: ${t.options.join(', ')}`), ...s.planned.options.map((o) => `     option  ${o.type}/${o.id}  ${o.name ?? ''}`), ...s.planned.devices.map((d) => `     device versions  ${d.id}`), ...s.planned.components.map((c) => `     component  ${c.id}`)].join('\n'));
} else if (flag('again')) {
  const list = s.types.filter((t) => t.test !== 'none' && !t.asPerson).sort((a, b) => b.usefulness - a.usefulness);
  out(list, list.map((t) => `${String(t.usefulness).padStart(3)}  ${t.id}`).join('\n'));
} else if (flag('review')) {
  const types = s.types.filter((t) => t.test !== 'done'), components = s.components.filter((c) => c.final === 'none' || c.firstUse === 'none');
  out({ types, components }, [...types.map((t) => `${String(t.usefulness).padStart(3)}  ${t.id}  ${t.test === 'none' ? 'not tested' : `not tested: ${t.untested.join(', ')}`}`), ...components.map((c) => `${String(c.usefulness).padStart(3)}  ${c.id}  ${c.test === 'none' ? 'not tested' : c.final === 'none' ? 'no final test' : 'no first-use test'}`)].join('\n'));
} else {
  const all = s.map.flatMap((a) => a.pieces).filter((p) => !p.showy), c = pieceCounts(all);
  out(s, `${all.length ? `pieces: ${c.mapped} mapped, ${c.built} built, ${c.reviewed} reviewed\n` : ''}web: ${s.types.length} types built, ${s.types.filter((t) => t.test === 'done').length} reviewed, ${s.types.filter((t) => t.test === 'part').length} with new options to review; other devices: ${s.components.length} built, ${s.components.filter((x) => x.final === 'done').length} reviewed\nDetails: index/status.md, --build, --review, or an id`);
}
