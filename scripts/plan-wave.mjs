#!/usr/bin/env node
// Prepares a building wave from the map: writes the briefs into backlog.json and the pieces each type must hold into a plan for the agents.
// Usage: node scripts/plan-wave.mjs <wave.json> --out <plan.json> [--add]     --add keeps what is planned and not built yet, for a wave beside a running one
// wave.json: { "types": [{ "id", "name", "section", "job", "pieces": ["piece-id"] }],
//              "options": [[{ "option": "type/option", "name", "pieces": ["piece-id"], "why"? }]] }
// Each inner list of "options" goes to one agent. All options of one type belong in the same list, or two agents edit the same type.json.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { ROOT, parseArgs, rejectUnknown } from './lib/components.mjs';

const opts = parseArgs(process.argv.slice(2), ['add']);
rejectUnknown(opts, ['out', 'add']);
if (opts._.length !== 1 || !opts.out) { console.error('Usage: node scripts/plan-wave.mjs <wave.json> --out <plan.json>'); process.exit(1); }
const read = (f) => JSON.parse(readFileSync(f, 'utf8'));
const { types = [], options = [] } = read(opts._[0]);
const map = new Map(readdirSync(path.join(ROOT, 'map')).filter((f) => f.endsWith('.json')).flatMap((f) => read(path.join(ROOT, 'map', f)).pieces.map((p) => [p.id, p])));
const web = path.join(ROOT, 'web'), sections = readdirSync(web), folder = (t) => sections.map((s) => path.join(web, s, t)).find((d) => existsSync(path.join(d, 'type.json')));
const wrong = [], say = (p) => map.get(p) ?? (wrong.push(`no piece "${p}" in the map`), { ways: [] });
const brief = ({ id, name, what, aka, usefulness, ways, refs }) => ({ id, name, what, aka, usefulness, ways, refs });

const plan = { pieces: [], options: [] }, planned = { types: [], options: [] }, owner = new Map();
for (const t of types) {
  if (folder(t.id)) wrong.push(`type "${t.id}" exists already`);
  if (!sections.includes(t.section)) wrong.push(`no section "${t.section}"`);
  const pieces = t.pieces.map(say);
  pieces.filter((p) => p.in?.length).forEach((p) => console.log(`already built: ${p.id} in ${p.in.join(', ')}`));
  plan.pieces.push(...pieces.map((p) => ({ type: t.id, ...brief(p) })));
  planned.types.push({ id: t.id, name: t.name, section: t.section, usefulness: Math.max(...pieces.map((p) => p.usefulness ?? 0)), job: t.job,
    brief: `Must hold these pieces of the map (details with node scripts/map.mjs <words>): ${pieces.map((p) => p.name).join(', ')}. The variants are a starting point; the options may split or join them where the UX really differs.`,
    variants: pieces.map((p) => ({ id: p.id, name: p.name, summary: p.what })) });
}
options.forEach((list, n) => list.forEach((o) => {
  const [type, id] = o.option.split('/'), dir = folder(type), pieces = (o.pieces ?? []).map(say);
  if (!dir) wrong.push(`no type "${type}"`);
  else if (existsSync(path.join(dir, `${id}.html`))) wrong.push(`option "${o.option}" exists already`);
  if ((owner.get(type) ?? n) !== n) wrong.push(`"${type}" is in two lists of options`);
  owner.set(type, n);
  plan.options.push(...pieces.map((p) => ({ option: o.option, ...brief(p) })));
  planned.options.push({ type, id, name: o.name, why: o.why ?? pieces.map((p) => p.what).join('; ') });
}));
if (wrong.length) { console.error(wrong.join('\n')); process.exit(1); }
const file = path.join(ROOT, 'backlog.json');
const before = read(file);
if (opts.add) {
  const open = (o) => { const d = folder(o.type); return d && !existsSync(path.join(d, `${o.id}.html`)); };
  planned.types.unshift(...(before.types ?? []).filter((t) => !folder(t.id) && !planned.types.some((x) => x.id === t.id)));
  planned.options.unshift(...(before.options ?? []).filter((o) => open(o) && !planned.options.some((x) => x.type === o.type && x.id === o.id)));
}
writeFileSync(file, `${JSON.stringify({ ...before, ...planned }, null, 2)}\n`);
writeFileSync(opts.out, JSON.stringify(plan));
console.log(`${types.length} type(s), ${options.flat().length} option(s), ${plan.pieces.length + plan.options.length} piece(s). For the workflow: ${JSON.stringify({ types: types.map((t) => t.id), options: options.map((l) => l.map((o) => o.option)) })}`);
