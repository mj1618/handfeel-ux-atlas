#!/usr/bin/env node
// Generates index/*, llms.txt and llms-full.txt from components/. Same input, same bytes out.
// Usage: node scripts/build-index.mjs [--check] [--strict]
//   --check   write nothing, exit 1 if the files on disk are stale
//   --strict  a component that cannot be read is an error (exit 1, nothing written) instead of being left out with a warning
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { ROOT, listComponents, taxonomy, devices, writeAtomic, parseArgs, rejectUnknown } from './lib/components.mjs';

const opts = parseArgs(process.argv.slice(2), ['check', 'strict']);
rejectUnknown(opts, ['check', 'strict']);

const forms = Object.keys(devices);
const levels = Object.keys(taxonomy.levels ?? {});
const usable = [];
const warnings = [];
// Others may be in the middle of writing a component, so nothing here may assume that a file is complete.
const arr = (v) => (Array.isArray(v) ? v : []);
const strings = (v) => arr(v).filter((s) => typeof s === 'string');
function unusable(c) {
  const m = c.meta;
  if (!m) return c.errors.find((e) => e.startsWith('component.json')) ?? 'component.json is missing';
  if (!c.hasDemo) return 'index.html is missing';
  if (m.id !== c.id) return `component.json id "${m.id}" does not match the folder`;
  if (!m.name || !m.summary) return 'component.json has no name or summary';
  if (!devices[c.form] || !strings(m.formFactors).length) return 'component.json has no usable formFactors';
  if (!taxonomy.categories[m.category]) return `unknown category "${m.category}"`;
  return null;
}
for (const c of listComponents()) {
  const why = unusable(c);
  if (why) { warnings.push(`left out ${c.dir}: ${why}`); continue; }
  usable.push(c);
  const review = c.errors.find((e) => e.startsWith('review.json'));
  if (review) warnings.push(`listed as untested ${c.dir}: ${review}`);
}
usable.sort((a, b) => forms.indexOf(a.form) - forms.indexOf(b.form) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));

function reviewSummary(r) {
  const f = r?.final;
  if (!f?.scores || typeof f.scores !== 'object') return null;
  const values = Object.values(f.scores).filter((n) => typeof n === 'number');
  const found = arr(r.rounds).flatMap((x) => arr(x?.findings)).filter(Boolean);
  return {
    score: values.length ? Math.round((values.reduce((a, b) => a + b, 0) / values.length) * 10) / 10 : null,
    verdict: f.verdict, feel: f.feel, scores: f.scores, easy: strings(f.easy), hard: strings(f.hard), openIssues: strings(f.openIssues),
    measured: f.measured ?? null, tester: f.tester, date: f.date,
    rounds: arr(r.rounds).length, findings: found.length, fixed: found.filter((x) => x.fixed).length,
  };
}

const components = usable.map((c) => {
  const { $schema, ...m } = c.meta;
  return {
    ...m,
    level: levels.includes(m.level) ? m.level : null,
    ...Object.fromEntries(['formFactors', 'domains', 'styles', 'interactions', 'aka', 'tags', 'related', 'whenToUse', 'whenNotToUse'].map((k) => [k, strings(m[k])])),
    sources: arr(m.sources).filter((s) => s && typeof s === 'object'),
    viewport: m.viewport ?? devices[c.form].viewport,
    path: c.dir,
    demo: c.hasDemo ? `${c.dir}/index.html` : null,
    preview: c.hasPreview ? `${c.dir}/preview.jpg` : null,
    meta: `${c.dir}/component.json`,
    reviewFile: c.review ? `${c.dir}/review.json` : null,
    review: reviewSummary(c.review),
  };
});

const tally = (group, get) => Object.fromEntries(Object.keys(taxonomy[group] ?? {}).map((k) => [k, components.filter((c) => [get(c)].flat().includes(k)).length]));
const facets = {
  total: components.length,
  reviewed: components.filter((c) => c.review).length,
  levels: tally('levels', (c) => c.level),
  formFactors: tally('formFactors', (c) => c.formFactors),
  categories: tally('categories', (c) => c.category),
  domains: tally('domains', (c) => c.domains ?? []),
  styles: tally('styles', (c) => c.styles ?? []),
  interactions: tally('interactions', (c) => c.interactions ?? []),
  origins: tally('origins', (c) => c.origin),
  verdicts: tally('verdicts', (c) => c.review?.verdict),
};

const compact = (c) => ({
  id: c.id, name: c.name, summary: c.summary, level: c.level, form: c.formFactors, category: c.category, domains: c.domains, styles: c.styles,
  interactions: c.interactions, origin: c.origin, aka: c.aka, tags: c.tags, score: c.review?.score ?? null, verdict: c.review?.verdict ?? null, feel: c.review?.feel ?? null, path: c.path,
});

const cell = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim();
const present = forms.filter((f) => components.some((c) => c.path.split('/')[1] === f));
const inForm = (f) => components.filter((c) => c.path.split('/')[1] === f);
// Small parts first, whole screens last, and what nobody has sorted yet at the end.
const levelLabel = (k) => (k ? taxonomy.levels[k].label ?? k : 'Level not set');
const byLevel = (list) => [...levels, null].map((k) => [k, list.filter((c) => c.level === k)]).filter(([, l]) => l.length);
const table = (list) => `| Component | What it does | Category | Input | Origin | Score | Feel |
|---|---|---|---|---|---|---|
${list.map((c) => `| [${cell(c.name)}](../${c.path}/) \`${c.id}\` | ${cell(c.summary)} | ${c.category} | ${(c.interactions ?? []).join(', ')} | ${c.origin} | ${c.review?.score ?? ''} | ${cell(c.review?.feel)} |`).join('\n')}`;
const columns = [...levels, ...(components.some((c) => !c.level) ? [null] : [])];
const levelTable = () => `
| Form factor | ${columns.map(levelLabel).join(' | ')} | All |
|---|${columns.map(() => '---|').join('')}---|
${present.map((f) => `| ${devices[f].label} | ${columns.map((k) => inForm(f).filter((c) => c.level === k).length || '').join(' | ')} | ${inForm(f).length} |`).join('\n')}
`;
const levelled = components.some((c) => c.level);

const indexMd = `<!-- Generated by scripts/build-index.mjs. Do not edit. -->
# Handfeel index

${components.length} components, ${facets.reviewed} user-tested. Score is the mean of six 1-5 ratings from the final review.
Search instead of scanning: \`node scripts/find.mjs "volume knob" --form car\`.

${present.map((f) => `- [${devices[f].label}](#${devices[f].label.toLowerCase()}) (${inForm(f).length})`).join('\n')}
${levelled ? levelTable() : ''}${present.map((f) => `
## ${devices[f].label}

${devices[f].description}

${levelled ? byLevel(inForm(f)).map(([k, list]) => `### ${devices[f].label}: ${levelLabel(k)}\n\n${table(list)}`).join('\n\n') : table(inForm(f))}
`).join('')}`;

const intro = `# Handfeel

> An open library of ${components.length} working UI components for ${forms.length} form factors, from watches to flight panels. Every component is one self-contained HTML file with a record of where the pattern came from and how it feels to use.

Paths are relative to this file. For a component at PATH: PATH/component.json has the metadata, PATH/index.html the working demo (copy what is between the handfeel:component markers), PATH/review.json the user test.
`;

const llms = `${intro}
## Finding things

- [index/catalog.jsonl](index/catalog.jsonl): one compact line per component. Grep this first.
- [index/catalog.json](index/catalog.json): everything, merged, including sources and review summaries.
- [index/facets.json](index/facets.json): counts per ${levels.length ? 'level, ' : ''}form factor, category, domain, style, interaction.
- [index/INDEX.md](index/INDEX.md): tables by form factor${levelled ? ' and level' : ''}.
- [llms-full.txt](llms-full.txt): when to use each component, how it feels and how to port it.
- With the repo checked out: \`node scripts/find.mjs "set a value" --form watch --json\`

## Using and extending

- [docs/component-spec.md](docs/component-spec.md): the contract every component follows.
- [schema/taxonomy.json](schema/taxonomy.json): the closed lists of ${levels.length ? 'levels, ' : ''}form factors, categories, domains, styles and interactions.
- [scripts/README.md](scripts/README.md): checking, driving and measuring a demo.
${present.map((f) => `
## ${devices[f].label}

${byLevel(inForm(f)).flatMap(([k, list]) => list.map((c) => `- [${c.name}](${c.path}/component.json): ${k ? `${levelLabel(k)}. ` : ''}${c.summary}`)).join('\n')}
`).join('')}`;

const lines = (label, items) => (items?.length ? `${label}:\n${items.map((i) => `- ${i}`).join('\n')}\n` : '');
const full = `${intro}${components.map((c) => `
---

## ${c.name} (${c.id})

${c.summary}

${c.description ?? ''}

- Path: ${c.path}${c.level ? `\n- Level: ${c.level}` : ''}
- Form factors: ${c.formFactors.join(', ')}. Category: ${c.category}.${c.domains?.length ? ` Domains: ${c.domains.join(', ')}.` : ''} Styles: ${(c.styles ?? []).join(', ')}. Input: ${(c.interactions ?? []).join(', ')}.
- Origin: ${c.origin}${c.sources.map((s) => `\n- Source: ${s.title} (${s.url}). ${s.howUsed ?? ''}`).join('')}${c.inspiration ? `\n- Idea: ${c.inspiration}` : ''}
${lines('\nUse it when', c.whenToUse)}${lines('\nAvoid it when', c.whenNotToUse)}${c.a11y ? `\nAccessibility: ${c.a11y}\n` : ''}${c.portingNotes ? `\nNative: ${c.portingNotes}\n` : ''}${c.review ? `\nTested: ${c.review.score}/5, ${c.review.verdict}. ${c.review.feel}\n${lines('Easy', c.review.easy)}${lines('Hard', c.review.hard)}${lines('Open issues', c.review.openIssues)}` : '\nNot user-tested yet.\n'}`).join('')}`;

const files = {
  'index/catalog.json': `${JSON.stringify({ name: 'handfeel', total: components.length, components }, null, 1)}\n`,
  'index/catalog.jsonl': components.map((c) => `${JSON.stringify(compact(c))}\n`).join(''),
  'index/facets.json': `${JSON.stringify(facets, null, 2)}\n`,
  'index/INDEX.md': indexMd,
  'llms.txt': llms,
  'llms-full.txt': full,
};

warnings.forEach((w) => console.error(`${opts.strict ? 'FAIL' : 'warn'} ${w}`));
const broken = opts.strict && warnings.length > 0;
if (opts.check) {
  const stale = Object.entries(files).filter(([f, text]) => !existsSync(path.join(ROOT, f)) || readFileSync(path.join(ROOT, f), 'utf8') !== text).map(([f]) => f);
  if (stale.length) console.log(`index: stale: ${stale.join(', ')}. Run: npm run index`);
  else console.log(`index: up to date, ${components.length} component(s)`);
  process.exitCode = stale.length || broken ? 1 : 0;
} else if (broken) {
  console.log(`index: not written, ${warnings.length} problem(s)`);
  process.exitCode = 1;
} else {
  for (const [f, text] of Object.entries(files)) writeAtomic(f, text);
  console.log(`index: ${components.length} component(s), ${facets.reviewed} reviewed${warnings.length ? `, ${warnings.length} warning(s)` : ''}`);
}
