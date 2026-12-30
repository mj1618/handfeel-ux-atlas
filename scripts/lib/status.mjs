// Where every piece stands. Read from the files themselves, so nobody has to keep a list by hand:
// a stage is done when the file that proves it is there. What is planned comes from backlog.json and the catalogue.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { ROOT } from './components.mjs';

const read = (f) => { try { return JSON.parse(readFileSync(path.join(ROOT, f), 'utf8')); } catch { return null; } };
const dirs = (d) => (existsSync(path.join(ROOT, d)) ? readdirSync(path.join(ROOT, d), { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name).sort() : []);
const arr = (v) => (Array.isArray(v) ? v : []);
const byUse = (a, b) => (b.usefulness ?? 0) - (a.usefulness ?? 0) || (a.id < b.id ? -1 : 1);

export function readStatus() {
  const types = [], components = [];
  for (const section of dirs('web')) for (const id of dirs(`web/${section}`)) {
    const t = read(`web/${section}/${id}/type.json`);
    if (!t) continue;
    const r = read(`web/${section}/${id}/review.json`), options = arr(t.variants).map((v) => v.id);
    const untested = options.filter((o) => !r?.options?.[o]);
    const open = options.reduce((n, o) => n + arr(r?.options?.[o]?.openIssues).length, 0);
    types.push({ id, section, usefulness: t.usefulness ?? 0, options: options.length, untested, asPerson: !!r && options.every((o) => !r.options?.[o] || r.options[o].glance), test: !r ? 'none' : untested.length ? 'part' : 'done', openIssues: open, devices: [] });
  }
  const byId = new Map(types.map((t) => [t.id, t]));
  for (const form of dirs('components')) for (const id of dirs(`components/${form}`)) {
    const c = read(`components/${form}/${id}/component.json`);
    if (!c) continue;
    const r = read(`components/${form}/${id}/review.json`), f = r?.final;
    const everyday = c.tier === 'everyday' || Boolean(c.equivalentOf);
    components.push({ id, form, usefulness: c.usefulness ?? 0, of: c.equivalentOf ?? null, test: arr(r?.rounds).length ? 'done' : 'none', final: f ? 'done' : 'none', firstUse: f?.blind ? 'done' : everyday ? 'none' : 'not needed', verdict: f?.verdict ?? null, openIssues: arr(f?.openIssues).length });
    if (c.equivalentOf) byId.get(c.equivalentOf)?.devices.push(form);
  }
  types.sort(byUse); components.sort(byUse);

  const backlog = read('backlog.json') ?? {}, has = new Set(components.map((c) => c.id));
  const catalogue = arr(read('research/webkit-catalogue.json')?.types);
  const planned = {
    types: [...arr(backlog.types), ...catalogue].filter((t, i, all) => !byId.has(t.id) && all.findIndex((x) => x.id === t.id) === i)
      .map((t) => ({ id: t.id, name: t.name, section: t.section, usefulness: t.usefulness ?? 0, job: t.job, options: arr(t.variants).map((v) => v.id) })).sort(byUse),
    options: arr(backlog.options).filter((o) => !existsSync(path.join(ROOT, 'web', byId.get(o.type)?.section ?? '-', o.type, `${o.id}.html`))),
    devices: arr(backlog.devices).map((id) => (typeof id === 'string' ? { id } : id)).filter((d) => !byId.get(d.id)?.devices.length),
    components: arr(backlog.components).filter((c) => !has.has(c.id)),
  };
  return { types, components, planned, map: readMap(byId, new Map(components.map((c) => [c.id, c])), new Set(planned.types.map((t) => t.id))) };
}

/** map/<area>.json lists every piece we know of. Its status follows from what "in" points at: mapped, built, reviewed. */
function readMap(types, components, briefs) {
  const files = existsSync(path.join(ROOT, 'map')) ? readdirSync(path.join(ROOT, 'map')).filter((f) => f.endsWith('.json')).sort() : [];
  const areas = files.map((f) => {
    const pieces = arr(read(`map/${f}`)?.pieces).filter((p) => p?.id && p.name).map((p) => {
      const at = arr(p.in).filter((id) => types.has(id) || components.has(id));
      const ways = arr(p.ways).map((w) => { const [t, o] = String(w.in ?? '').split('/'), type = types.get(t); return { name: w.name, in: w.in || '', status: type && o && existsSync(path.join(ROOT, 'web', type.section, t, `${o}.html`)) ? (type.untested.includes(o) ? 'built' : 'reviewed') : 'mapped' }; });
      // Reviewed: the type is tested as a whole, or, when options were added since, one of the options that do this piece is.
      const done = at.some((id) => types.get(id)?.test === 'done' || components.get(id)?.final === 'done') || ways.some((w) => w.status === 'reviewed' && at.includes(w.in.split('/')[0]));
      return { ...p, at, ways, status: done ? 'reviewed' : at.length ? 'built' : 'mapped', brief: !at.length && arr(p.in).concat(p.id).some((id) => briefs.has(id)) };
    }).sort(byUse);
    return { id: f.replace(/\.json$/, ''), pieces };
  });
  return areas.filter((a) => a.pieces.length);
}

export const pieceCounts = (pieces) => ({ mapped: pieces.length, built: pieces.filter((p) => p.status !== 'mapped').length, reviewed: pieces.filter((p) => p.status === 'reviewed').length });
const pct = (n, of) => (of ? `${n} (${Math.round((n / of) * 100)} %)` : '0');
const cell = (s) => String(s ?? '').replace(/\|/g, '/').replace(/\s+/g, ' ');

/** One page per area: every piece with its status, for whoever looks for something to do. */
export function areaPages({ map }) {
  return Object.fromEntries(map.map((a) => {
    const row = (p) => `| ${cell(p.name)} \`${p.id}\`${p.showy ? ' (for show)' : ''} | ${p.kind ?? ''} | ${p.usefulness ?? ''} | ${p.status}${p.brief ? ', brief ready' : ''} | ${p.at.map((x) => `\`${x}\``).join(' ')} | ${p.ways.filter((w) => w.status !== 'mapped').length} of ${p.ways.length} | ${cell(p.what)} |`;
    return [`index/status/${a.id}.md`, `# Status: ${a.id}\n\nGenerated from \`map/${a.id}.json\` and the files. Mapped: we know it exists. Built: it is live here. Reviewed: agents tested it. Back to [all areas](../status.md).\n\n| Piece | Kind | Usefulness | Status | Where | Ways built | What it is for |\n|---|---|---|---|---|---|---|\n${a.pieces.map(row).join('\n')}\n`];
  }));
}

function mapMd(map) {
  if (!map.length) return '';
  const all = map.flatMap((a) => a.pieces), real = all.filter((p) => !p.showy), bands = [['70 to 100, most products', 70, 101], ['50 to 69, many products', 50, 70], ['below 50, certain trades or rare', 0, 50]];
  const line = (name, list) => { const c = pieceCounts(list), w = list.flatMap((p) => p.ways); return `| ${name} | ${c.mapped} | ${pct(c.built, c.mapped)} | ${pct(c.reviewed, c.mapped)} | ${pct(w.filter((x) => x.status !== 'mapped').length, w.length)} of ${w.length} |`; };
  const head = (h) => `| ${h} | Mapped | Built | Reviewed | Ways built |\n|---|---|---|---|---|`;
  return `## Pieces

A piece is any UI thing with a job of its own. How complete the map itself is, measured with sources nobody used for it: [map/README.md](../map/README.md).

${head('Usefulness')}
${bands.map(([n, lo, hi]) => line(n, real.filter((p) => (p.usefulness ?? 0) >= lo && (p.usefulness ?? 0) < hi))).join('\n')}
${line('**All that do a job**', real)}
${line('Mainly for show, later', all.filter((p) => p.showy))}

${head('Area')}
${map.map((a) => line(`[${a.id}](status/${a.id}.md)`, a.pieces.filter((p) => !p.showy || a.id === 'showy'))).join('\n')}

`;
}

const names = (list, show = (x) => `\`${x.id}\``) => (list.length ? list.map(show).join(', ') : 'none');

export function statusMd({ types, components, planned, map }) {
  const T = (s) => types.filter((t) => t.test === s), sum = (l, k) => l.reduce((n, t) => n + t[k], 0);
  const C = (k, v) => components.filter((c) => c[k] === v), untestedOptions = types.reduce((n, t) => n + t.untested.length, 0);
  return `# Status

Every piece is **mapped** (we know it exists), **built** (it is live here and passes the check, marked "Not tested yet") or **reviewed** (agents have tested it). Three separate jobs: take any of them, see AGENTS.md, "Looking for something to do?". This page is generated by \`npm run index\` from the files; \`node scripts/status.mjs\` prints it for one stage or one piece. What to build comes from [backlog.json](../backlog.json).

${mapMd(map)}## Files

| Stage | Pages and components for the web (types) | Pieces for other devices |
|---|---|---|
| Planned, not built | ${planned.types.length} types, ${planned.options.length} more options | ${planned.devices.length} sets of device versions, ${planned.components.length} components |
| **Built** | ${types.length} types, ${sum(types, 'options')} options | ${components.length} |
| **Tested** side by side / test and fix | ${T('done').length} types, ${sum(types, 'options') - untestedOptions} options | ${C('test', 'done').length} |
| Final test | not used | ${C('final', 'done').length} |
| First use without help | not used | ${C('firstUse', 'done').length} of ${components.length - C('firstUse', 'not needed').length} everyday ones |
| Has versions for other devices | ${types.filter((t) => t.devices.length).length} types | |

## To build

Types, most useful first:

${planned.types.map((t) => `- \`${t.id}\` (${t.usefulness}, ${t.section}): ${t.name}. ${t.options.length} options planned`).join('\n') || 'none'}

More options for types that exist: ${names(planned.options, (o) => `\`${o.type}/${o.id}\``)}

Device versions: ${names(planned.devices)}

Components: ${names(planned.components)}

## To review

Built, never tested (${T('none').length} types): ${names(T('none'), (t) => `\`${t.id}\` (${t.usefulness})`)}

Some options not tested (${T('part').length} types): ${names(T('part'), (t) => `\`${t.id}\`: ${t.untested.join(', ')}`)}

Components never tested: ${names(C('test', 'none'))}

Components without a final test: ${names(components.filter((c) => c.test === 'done' && c.final === 'none'))}

Everyday components without a first-use test: ${names(components.filter((c) => c.final === 'done' && c.firstUse === 'none'))}
`;
}
