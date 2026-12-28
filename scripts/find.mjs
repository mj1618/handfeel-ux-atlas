#!/usr/bin/env node
// Search the library: the web kit first, then specialist and experimental components. Reads the folders directly, so results are never stale.
import { existsSync } from 'node:fs';
import path from 'node:path';
import { ROOT, usefulness, byUsefulness, listComponents, taxonomy, TIERS, tierOf, parseArgs, rejectUnknown } from './lib/components.mjs';
import { listTypes, webkit } from './lib/web.mjs';
import { tested } from './lib/web-index.mjs';

const HELP = `Usage: node scripts/find.mjs [words...] [options]

Prints the types of the web kit that match, each with all its options: what the idea is and what it is best for.
Specialist and experimental components follow. About equal matches are sorted by usefulness (0-100).
Without words, everything that passes the filters is listed by usefulness alone.

  --section tables       only this section of the web kit
  --app accounting       options that suit this kind of app; the ones made for it come first

  For components only:
  --level pattern        element, component, pattern or layout: how big a piece it is
  --tier everyday        everyday, specialist or experimental: how often people meet it
  --form watch,phone     any of these form factors (primary or secondary)
  --category input       --domain fitness       --style minimal
  --interaction crown    --origin sourced|original
  --min-score 4          mean of the six review scores

  --verdict ship         --limit 20             --json   full records with paths
  --list form            print the allowed keys for a facet

Comma-separated values mean "any of". Different options combine with "and".
Examples:
  node scripts/find.mjs command palette
  node scripts/find.mjs --section auth
  node scripts/find.mjs table --app accounting
  node scripts/find.mjs set a number without looking --form watch
  node scripts/find.mjs --category feedback-status --domain aviation,marine
  node scripts/find.mjs undo --min-score 4 --json`;

const FACETS = { tier: 'tiers', level: 'levels', form: 'formFactors', category: 'categories', domain: 'domains', style: 'styles', interaction: 'interactions', origin: 'origins', verdict: 'verdicts' };
const WEB = { section: 'sections', app: 'apps' };
const KNOWN = [...Object.keys(FACETS), ...Object.keys(WEB), 'min-score', 'limit', 'json', 'help', 'list'];
const opts = parseArgs(process.argv.slice(2), ['json', 'help']);
rejectUnknown(opts, KNOWN);
const die = (msg) => { console.error(msg); process.exit(2); };
if (opts.help || process.argv.length === 2) { console.log(HELP); process.exit(0); }
if (WEB[opts.list]) {
  for (const x of webkit[WEB[opts.list]]) console.log(`${x.id.padEnd(20)} ${x.description ?? x.name}`);
  process.exit(0);
}
if (opts.list) {
  const group = taxonomy[FACETS[opts.list]] ?? die(`--list takes one of: section, app, ${Object.keys(FACETS).filter((f) => taxonomy[FACETS[f]]).join(', ')}`);
  for (const [k, v] of Object.entries(group)) console.log(`${k.padEnd(18)} ${v.description}`);
  process.exit(0);
}

const keys = (flag) => (flag === 'tier' ? TIERS : Object.keys(taxonomy[FACETS[flag]] ?? {}));
const wanted = {};
for (const flag of Object.keys(FACETS)) {
  if (!opts[flag]) continue;
  wanted[flag] = opts[flag].split(',').map((s) => s.trim()).filter(Boolean);
  for (const v of wanted[flag]) if (!keys(flag).includes(v)) die(`Unknown ${flag} "${v}". One of: ${keys(flag).join(', ')}`);
}
for (const [flag, group] of Object.entries(WEB)) {
  if (!opts[flag]) continue;
  wanted[flag] = opts[flag].split(',').map((s) => s.trim()).filter(Boolean);
  for (const v of wanted[flag]) if (!webkit[group].some((x) => x.id === v)) die(`Unknown ${flag} "${v}". One of: ${webkit[group].map((x) => x.id).join(', ')}`);
}
const minScore = opts['min-score'] === undefined ? null : Number(opts['min-score']);
if (Number.isNaN(minScore)) die('--min-score needs a number from 1 to 5');
const limit = opts.limit === undefined ? 20 : Number(opts.limit);
if (!(limit > 0)) die('--limit needs a positive number');

const scoreOf = (r) => { const v = Object.values(r?.final?.scores ?? {}).filter((n) => typeof n === 'number'); return v.length ? Math.round((v.reduce((a, b) => a + b, 0) / v.length) * 10) / 10 : null; };
const items = listComponents().filter((c) => c.meta?.id).map((c) => ({ m: c.meta, c, score: scoreOf(c.review) }));

const has = (value, any) => !any || [value ?? []].flat().some((v) => any.includes(v));
const kept = items.filter(({ m, c, score }) =>
  has(tierOf(m), wanted.tier) && has(m.level, wanted.level) && has(m.formFactors, wanted.form) && has(m.category, wanted.category) && has(m.domains, wanted.domain) && has(m.styles, wanted.style) &&
  has(m.interactions, wanted.interaction) && has(m.origin, wanted.origin) && has(c.review?.final?.verdict, wanted.verdict) &&
  (minScore === null || (score !== null && score >= minScore)));

/* Ranking: rarer words count more, better fields count more, whole words beat prefixes, covering every word wins. */
const STOP = new Set('a an the of to for in on with and or my i is it that this how without ui component'.split(' '));
const stem = (w) => (w.length > 4 ? w.replace(/(ings?|ers?|ed|es|s)$/, '') : w.replace(/s$/, ''));
const words = (s) => String(s ?? '').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).map(stem);
const FIELDS = [
  [10, (m) => m.name], [9, (m) => m.id], [8, (m) => m.aka], [6, (m) => m.tags], [5, (m) => m.summary],
  [4, (m) => [tierOf(m), m.level, m.category, m.domains, m.styles, m.interactions, m.formFactors].flat()], [3, (m) => m.whenToUse],
  [2, (m) => m.description], [1.5, (m) => [m.inspiration, m.portingNotes, [m.sources ?? []].flat().map((s) => s?.product)].flat()],
].map(([w, get]) => [w, (m) => words([get(m) ?? []].flat().join(' '))]);

const phrase = opts._.join(' ').toLowerCase().trim();
let query = [...new Set(words(phrase))];
if (query.some((q) => !STOP.has(q))) query = query.filter((q) => !STOP.has(q));
/* A type is found by its job and by what people call it, or through one of its options. */
const text = (...v) => words(v.flat(3).filter((s) => typeof s === 'string').join(' '));
const sectionName = (id) => webkit.sections.find((s) => s.id === id)?.name ?? id;
const optionFields = (v) => { const m = v.meta ?? {}; return [[8, text(m.name, v.variant)], [8, text(m.idea)], [4, text(m.bestFor)], [3, text(m.seenIn, m.apps, m.tradeoffs?.gains)], [1.5, text(m.spec?.anatomy, m.spec?.behaviour)]]; };
const typeFields = (t) => { const m = t.meta; return [[10, text(m.name, t.id)], [10, text(m.aka)], [9, text(m.job)], [6, text(m.tags)], [5, text(m.summary)], [4, text(t.section, sectionName(t.section))], [3, text((Array.isArray(m.decide) ? m.decide : []).map((d) => d?.if))]]; };
const onlyComponents = [...Object.keys(FACETS).filter((f) => f !== 'verdict'), 'min-score'].some((f) => opts[f] !== undefined), onlyWeb = !!(opts.section || opts.app);
const kit = onlyComponents ? [] : listTypes().filter((t) => t.meta?.id && has(t.section, wanted.section)).map((t) => {
  const own = (v) => !!wanted.app && has(v.meta.apps, wanted.app);
  // Without words, --app lists only what was made for that kind of app. With words, general options count too.
  const options = t.variants.filter((v) => v.listed && v.hasDemo && (!wanted.app || own(v) || (query.length && has(v.meta.apps, ['any']))) && has(v.review?.verdict, wanted.verdict));
  options.sort((a, b) => byUsefulness(a.meta, b.meta));
  return { t, options, made: options.some(own), fields: typeFields(t), inner: options.map(optionFields) };
}).filter((x) => x.options.length);
const docs = onlyWeb ? [] : items.map((it) => ({ it, fields: FIELDS.map(([w, get]) => [w, get(it.m)]) }));
const match = (q, tokens) => (tokens.includes(q) ? 1 : q.length > 2 && tokens.some((t) => t.startsWith(q)) ? 0.6 : 0);
const entries = [...docs.map((d) => [d.fields]), ...kit.map((k) => [k.fields, ...k.inner])];
const idf = Object.fromEntries(query.map((q) => [q, Math.log(1 + entries.length / (1 + entries.filter((groups) => groups.some((fields) => fields.some(([, t]) => match(q, t)))).length)) + 0.2]));

const types = kit.map((k) => {
  let rank = 0, hits = 0;
  const best = (q, fields) => Math.max(0, ...fields.map(([w, t]) => w * match(q, t)));
  for (const q of query) {
    const type = best(q, k.fields), option = Math.max(0, ...k.inner.map((f) => best(q, f)));
    if (type || option) { hits++; rank += idf[q] * (Math.max(type, option * 0.8) + 0.15 * Math.min(type, option)); }
  }
  const named = [k.t.meta.name, ...[k.t.meta.aka ?? []].flat()].join('|').toLowerCase();
  if (phrase.length > 2 && named.includes(phrase)) rank *= 1.6;
  return { ...k, hits, rank: rank * (query.length ? hits / query.length : 1) ** 1.5 * (k.made ? 1.3 : 1) };
}).filter((k) => !query.length || k.hits);

let results = docs.filter((d) => kept.includes(d.it)).map(({ it, fields }) => {
  if (!query.length) return { ...it, rank: 0, hits: 0 };
  let rank = 0, hits = 0;
  for (const q of query) {
    const scores = fields.map(([w, t]) => w * match(q, t)).sort((a, b) => b - a);
    if (scores[0]) { hits++; rank += idf[q] * (scores[0] + 0.15 * scores.slice(1).reduce((a, b) => a + b, 0)); }
  }
  if (phrase.length > 3 && [it.m.name, it.m.aka ?? []].flat().join('|').toLowerCase().includes(phrase)) rank *= 1.6;
  return { ...it, rank: rank * (hits / query.length) ** 1.5, hits };
}).filter((r) => !query.length || r.hits);
// The match decides, in steps of a tenth of the best match: among about equally good matches the most useful comes first.
const byMatch = (list, meta, rest) => {
  const best = Math.max(0, ...list.map((x) => x.rank)) || 1, step = (x) => Math.round((x.rank / best) * 10);
  return list.sort((a, b) => step(b) - step(a) || byUsefulness(meta(a), meta(b)) || b.rank - a.rank || rest(a, b));
};
byMatch(types, (k) => k.t.meta, (a, b) => b.made - a.made); // otherwise in site order
byMatch(results, (r) => r.m, (a, b) => TIERS.indexOf(tierOf(a.m)) - TIERS.indexOf(tierOf(b.m)) || (b.score ?? 0) - (a.score ?? 0) || (a.m.id < b.m.id ? -1 : 1));
const top = types[0]?.rank ?? 0;
// A type that shares one ordinary word with the question is noise next to one that is about it.
const relevant = types.filter((k) => !query.length || k.rank >= top * 0.25);
const total = relevant.length + results.length;
let shownItems;
if (query.length) {
  // The web kit leads, but never hides the rest completely.
  const lead = relevant.slice(0, limit);
  shownItems = [...lead, ...results.slice(0, Math.max(limit - lead.length, relevant.length ? Math.min(3, limit) : limit))];
} else shownItems = [...relevant, ...results].sort((a, b) => byUsefulness(a.t?.meta ?? a.m, b.t?.meta ?? b.m)).slice(0, limit); // one list, by usefulness alone
const shown = shownItems.length;

const typeRecord = ({ t, options, rank }) => {
  const { $schema, variants, ...m } = t.meta;
  return { kind: 'web', ...m, usefulness: usefulness(m), path: t.dir, doc: `index/types/${t.id}.md`, rank: Math.round(rank * 10) / 10, options: options.map((v) => ({ ...v.meta, usefulness: usefulness(v.meta), address: v.id, path: v.file, preview: v.hasPreview ? v.preview : null, verdict: v.review?.verdict ?? null, feel: v.review?.feel ?? null, tested: tested(v.review) })) };
};
const componentRecord = ({ m, c, score, rank }) => ({
  kind: 'component', ...m, usefulness: usefulness(m), tier: tierOf(m), path: c.dir, demo: `${c.dir}/index.html`, score, verdict: c.review?.final?.verdict ?? null, feel: c.review?.final?.feel ?? null, rank: Math.round(rank * 10) / 10,
});
const rated = (m) => (usefulness(m) === null ? '' : `, usefulness ${usefulness(m)}`);
function printType({ t, options }, inFull) {
  console.log(`${t.id}  ${t.meta.name}  [${t.section}, ${options.length === t.variants.length ? '' : `${options.length} of `}${t.variants.length} option${t.variants.length === 1 ? '' : 's'}${rated(t.meta)}]`);
  console.log(`  ${t.meta.job ?? t.meta.summary}`);
  if (!inFull) console.log(`  options: ${options.map((v) => v.variant).join(', ')}`);
  else for (const v of options) {
    const r = tested(v.review);
    console.log(`  - ${v.variant}${usefulness(v.meta) === null ? '' : ` (${usefulness(v.meta)})`}: ${v.meta.idea ?? v.meta.summary ?? v.meta.name}`);
    console.log(`      best for: ${v.meta.bestFor ?? ''}${r?.ease ? `  (ease ${r.ease}/7, ${v.review.verdict})` : ''}`);
  }
  const doc = `index/types/${t.id}.md`;
  console.log(`  how to choose, with a link to each option in full: ${existsSync(path.join(ROOT, doc)) ? doc : `${t.dir}/type.json`}`);
}
function printComponent({ m, c, score }) {
  console.log(`${m.id}  [${[[m.formFactors].flat().join(','), m.category, m.level, tierOf(m)].filter(Boolean).join(' / ')}${rated(m)}]  ${score === null ? 'untested' : `${score}/5 ${c.review.final.verdict}`}`);
  console.log(`  ${m.summary}`);
  if (c.review?.final?.feel) console.log(`  feel: ${c.review.final.feel}`);
  console.log(`  ${c.dir}/`);
}

if (opts.json) {
  console.log(JSON.stringify({ total, shown, results: shownItems.map((x) => (x.t ? typeRecord(x) : componentRecord(x))) }, null, 2));
} else {
  let seenTypes = 0;
  shownItems.forEach((x, i) => {
    if (query.length && !x.t && shownItems[i - 1]?.t) console.log('\nSpecialist and experimental:');
    if (x.t) printType(x, seenTypes++ < 3); // the first ones in full, the others in a line
    else printComponent(x);
  });
  console.log(total ? `${total} match${total === 1 ? '' : 'es'}${total > shown ? `, showing ${shown} (--limit)` : ''}` : 'No matches. Fewer words, or --list section|app|tier|level|form|category|domain|style|interaction for the allowed filters.');
}
process.exitCode = total ? 0 : 1;
