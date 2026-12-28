#!/usr/bin/env node
// Search the library. Reads components/ directly, so results are never stale.
import { listComponents, taxonomy, parseArgs, rejectUnknown } from './lib/components.mjs';

const HELP = `Usage: node scripts/find.mjs [words...] [options]

  --level pattern        element, component, pattern or layout: how big a piece it is
  --form watch,phone     any of these form factors (primary or secondary)
  --category input       --domain fitness       --style minimal
  --interaction crown    --origin sourced|original
  --verdict ship         --min-score 4          mean of the six review scores
  --limit 20             --json                 full records with paths
  --list form            print the allowed keys for a facet

Comma-separated values mean "any of". Different options combine with "and".
Examples:
  node scripts/find.mjs set a number without looking --form watch
  node scripts/find.mjs --category feedback-status --domain aviation,marine
  node scripts/find.mjs undo --min-score 4 --json`;

const FACETS = { level: 'levels', form: 'formFactors', category: 'categories', domain: 'domains', style: 'styles', interaction: 'interactions', origin: 'origins', verdict: 'verdicts' };
const KNOWN = [...Object.keys(FACETS), 'min-score', 'limit', 'json', 'help', 'list'];
const opts = parseArgs(process.argv.slice(2), ['json', 'help']);
rejectUnknown(opts, KNOWN);
const die = (msg) => { console.error(msg); process.exit(2); };
if (opts.help || process.argv.length === 2) { console.log(HELP); process.exit(0); }
if (opts.list) {
  const group = taxonomy[FACETS[opts.list]] ?? die(`--list takes one of: ${Object.keys(FACETS).filter((f) => taxonomy[FACETS[f]]).join(', ')}`);
  for (const [k, v] of Object.entries(group)) console.log(`${k.padEnd(18)} ${v.description}`);
  process.exit(0);
}

const wanted = {};
for (const [flag, group] of Object.entries(FACETS)) {
  if (!opts[flag]) continue;
  wanted[flag] = opts[flag].split(',').map((s) => s.trim()).filter(Boolean);
  for (const v of wanted[flag]) if (!taxonomy[group]?.[v]) die(`Unknown ${flag} "${v}". One of: ${Object.keys(taxonomy[group] ?? {}).join(', ')}`);
}
const minScore = opts['min-score'] === undefined ? null : Number(opts['min-score']);
if (Number.isNaN(minScore)) die('--min-score needs a number from 1 to 5');
const limit = opts.limit === undefined ? 20 : Number(opts.limit);
if (!(limit > 0)) die('--limit needs a positive number');

const scoreOf = (r) => { const v = Object.values(r?.final?.scores ?? {}).filter((n) => typeof n === 'number'); return v.length ? Math.round((v.reduce((a, b) => a + b, 0) / v.length) * 10) / 10 : null; };
const items = listComponents().filter((c) => c.meta?.id).map((c) => ({ m: c.meta, c, score: scoreOf(c.review) }));

const has = (value, any) => !any || [value ?? []].flat().some((v) => any.includes(v));
const kept = items.filter(({ m, c, score }) =>
  has(m.level, wanted.level) && has(m.formFactors, wanted.form) && has(m.category, wanted.category) && has(m.domains, wanted.domain) && has(m.styles, wanted.style) &&
  has(m.interactions, wanted.interaction) && has(m.origin, wanted.origin) && has(c.review?.final?.verdict, wanted.verdict) &&
  (minScore === null || (score !== null && score >= minScore)));

/* Ranking: rarer words count more, better fields count more, whole words beat prefixes, covering every word wins. */
const STOP = new Set('a an the of to for in on with and or my i is it that this how without ui component'.split(' '));
const stem = (w) => (w.length > 4 ? w.replace(/(ings?|ers?|ed|es|s)$/, '') : w.replace(/s$/, ''));
const words = (s) => String(s ?? '').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).map(stem);
const FIELDS = [
  [10, (m) => m.name], [9, (m) => m.id], [8, (m) => m.aka], [6, (m) => m.tags], [5, (m) => m.summary],
  [4, (m) => [m.level, m.category, m.domains, m.styles, m.interactions, m.formFactors].flat()], [3, (m) => m.whenToUse],
  [2, (m) => m.description], [1.5, (m) => [m.inspiration, m.portingNotes, [m.sources ?? []].flat().map((s) => s?.product)].flat()],
].map(([w, get]) => [w, (m) => words([get(m) ?? []].flat().join(' '))]);

const phrase = opts._.join(' ').toLowerCase().trim();
let query = [...new Set(words(phrase))];
if (query.some((q) => !STOP.has(q))) query = query.filter((q) => !STOP.has(q));
const docs = items.map((it) => ({ it, fields: FIELDS.map(([w, get]) => [w, get(it.m)]) }));
const match = (q, tokens) => (tokens.includes(q) ? 1 : q.length > 2 && tokens.some((t) => t.startsWith(q)) ? 0.6 : 0);
const idf = Object.fromEntries(query.map((q) => [q, Math.log(1 + docs.length / (1 + docs.filter((d) => d.fields.some(([, t]) => match(q, t))).length)) + 0.2]));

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
results.sort((a, b) => b.rank - a.rank || (b.score ?? 0) - (a.score ?? 0) || (a.m.id < b.m.id ? -1 : 1));
const total = results.length;
results = results.slice(0, limit);

if (opts.json) {
  console.log(JSON.stringify({ total, shown: results.length, results: results.map(({ m, c, score, rank }) => ({
    ...m, path: c.dir, demo: `${c.dir}/index.html`, score, verdict: c.review?.final?.verdict ?? null, feel: c.review?.final?.feel ?? null, rank: Math.round(rank * 10) / 10,
  })) }, null, 2));
} else {
  for (const { m, c, score } of results) {
    console.log(`${m.id}  [${[[m.formFactors].flat().join(','), m.category, m.level].filter(Boolean).join(' / ')}]  ${score === null ? 'untested' : `${score}/5 ${c.review.final.verdict}`}`);
    console.log(`  ${m.summary}`);
    if (c.review?.final?.feel) console.log(`  feel: ${c.review.final.feel}`);
    console.log(`  ${c.dir}/`);
  }
  console.log(total ? `${total} match${total === 1 ? '' : 'es'}${total > results.length ? `, showing ${results.length} (--limit)` : ''}` : 'No matches. Fewer words, or --list level|form|category|domain|style|interaction for the allowed filters.');
}
process.exitCode = total ? 0 : 1;
