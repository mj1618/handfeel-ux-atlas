#!/usr/bin/env node
// Where things stand: what is planned, built, tested. Usage:
//   node scripts/status.mjs                 the numbers
//   node scripts/status.mjs --build         what to build next, most useful first
//   node scripts/status.mjs --review        what is built and waits for a test, most useful first
//   node scripts/status.mjs <id>...         one type or component
//   add --json for data
import { readStatus, statusMd } from './lib/status.mjs';

const args = process.argv.slice(2), flag = (f) => args.includes(`--${f}`), ids = args.filter((a) => !a.startsWith('--'));
const unknown = args.filter((a) => a.startsWith('--') && !['--build', '--review', '--json'].includes(a));
if (unknown.length) { console.error(`unknown option ${unknown.join(' ')}`); process.exit(1); }
const s = readStatus();
const out = (data, text) => console.log(flag('json') ? JSON.stringify(data, null, 1) : text);
if (ids.length) {
  for (const id of ids) {
    const x = s.types.find((t) => t.id === id) ?? s.components.find((c) => c.id === id) ?? s.planned.types.find((t) => t.id === id) ?? null;
    out(x, x ? `${id}: ${Object.entries(x).filter(([k]) => k !== 'id').map(([k, v]) => `${k} ${Array.isArray(v) ? v.join(' ') || '-' : v}`).join(', ')}` : `${id}: unknown`);
    if (!x) process.exitCode = 1;
  }
} else if (flag('build')) {
  out(s.planned, [...s.planned.types.map((t) => `${String(t.usefulness).padStart(3)}  ${t.id}  ${t.name}: ${t.options.join(', ')}`), ...s.planned.options.map((o) => `     option  ${o.type}/${o.id}  ${o.name ?? ''}`), ...s.planned.devices.map((d) => `     device versions  ${d.id}`), ...s.planned.components.map((c) => `     component  ${c.id}`)].join('\n'));
} else if (flag('review')) {
  const types = s.types.filter((t) => t.test !== 'done'), components = s.components.filter((c) => c.final === 'none' || c.firstUse === 'none');
  out({ types, components }, [...types.map((t) => `${String(t.usefulness).padStart(3)}  ${t.id}  ${t.test === 'none' ? 'not tested' : `not tested: ${t.untested.join(', ')}`}`), ...components.map((c) => `${String(c.usefulness).padStart(3)}  ${c.id}  ${c.test === 'none' ? 'not tested' : c.final === 'none' ? 'no final test' : 'no first-use test'}`)].join('\n'));
} else out(s, statusMd(s).split('\n').slice(4, 14).join('\n'));
