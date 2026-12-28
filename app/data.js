// Catalog loading, filtering, faceting, searching, ordering. No DOM in here.
import { byUse } from './util.js';

export const REPO = 'https://github.com/mj1618/handfeel';
export const RAW = 'https://raw.githubusercontent.com/mj1618/handfeel/main';

const get = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  return res.json();
};

const titled = (key) => key.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());

// URL parameter, taxonomy group, heading, and how to read the values off a component.
export const FACETS = [
  { key: 'form', group: 'formFactors', title: 'Form factor', of: (c) => c.formFactors },
  { key: 'level', group: 'levels', title: 'Level', of: (c) => (c.level ? [c.level] : []) }, // one at a time, shown above the grid
  { key: 'tier', group: 'tiers', title: 'Kind', of: (c) => [c.tier ?? 'specialist'] },
  { key: 'origin', group: 'origins', title: 'Origin', of: (c) => [c.origin] },
  { key: 'cat', group: 'categories', title: 'Category', of: (c) => [c.category] },
  { key: 'input', group: 'interactions', title: 'Interaction', of: (c) => c.interactions },
  { key: 'domain', group: 'domains', title: 'Domain', of: (c) => c.domains },
  { key: 'style', group: 'styles', title: 'Style', of: (c) => c.styles },
];

export const SORTS = { useful: 'Most useful', device: 'By device', score: 'Best feel', name: 'A to Z', new: 'Newest' };

export async function loadData() {
  const [catalog, themes, devices, taxonomy] = await Promise.all([
    get('index/catalog.json'), get('kit/themes.json'), get('kit/devices.json'), get('schema/taxonomy.json').catch(() => ({})),
  ]);
  const label = (group, key) => taxonomy[group]?.[key]?.label ?? titled(key);
  const hint = (group, key) => taxonomy[group]?.[key]?.description ?? '';
  const forms = Object.keys(devices);

  const items = (catalog.components ?? []).filter((c) => devices[c.formFactors?.[0]]).map((c) => {
    const form = c.formFactors[0];
    const item = {
      ...c, form,
      domains: c.domains ?? [], styles: c.styles ?? [], interactions: c.interactions ?? [], aka: c.aka ?? [], tags: c.tags ?? [],
      viewport: c.viewport ?? devices[form].viewport,
    };
    const words = (group, keys) => keys.map((k) => `${k} ${label(group, k)}`).join(' ');
    // Searched field by field, strongest first.
    item.hay = [
      [12, c.name], [9, item.aka.join(' | ')], [6, item.tags.join(' ')],
      [5, `${words('formFactors', c.formFactors)} ${words('categories', [c.category])} ${words('interactions', item.interactions)}`],
      [4, `${words('domains', item.domains)} ${words('styles', item.styles)} ${words('origins', [c.origin])} ${words('levels', c.level ? [c.level] : [])}`],
      [3, c.summary ?? ''], [2, `${c.id} ${(c.sources ?? []).map((s) => `${s.product} ${s.publisher}`).join(' ')}`],
      [1, `${c.description ?? ''} ${c.review?.feel ?? ''}`],
    ].map(([w, s]) => [w, s.toLowerCase()]);
    return item;
  });

  // Between equally useful pieces: spread every device evenly, best-scoring first within each device.
  const groups = forms.map((f) => items.filter((c) => c.form === f)
    .sort((a, b) => (b.review?.score ?? 0) - (a.review?.score ?? 0) || (a.id < b.id ? -1 : 1)));
  groups.forEach((g, gi) => g.forEach((c, i) => { c.mix = (i + 0.5 + ((gi * 5) % 14) / 60) / g.length; }));

  const facets = FACETS.map((f) => ({
    ...f, options: Object.keys(taxonomy[f.group] ?? {}).map((k) => ({ key: k, label: label(f.group, k), hint: hint(f.group, k) })),
  }));
  facets[0].options = forms.map((k) => ({ key: k, label: devices[k].label, hint: devices[k].description }));
  return { items, hasLevels: items.some((c) => c.level), byId: new Map(items.map((c) => [c.id, c])), themes, devices, forms, facets, label, hint, taxonomy };
}

const terms = (q) => q.toLowerCase().split(/[^\p{L}\p{N}+#.-]+/u).filter(Boolean);

/** 0 when any term is missing, otherwise higher is better. */
function relevance(item, words) {
  let total = 0;
  for (const w of words) {
    let best = 0;
    for (const [weight, text] of item.hay) {
      const at = text.indexOf(w);
      if (at < 0) continue;
      const atWordStart = at === 0 || !/[\p{L}\p{N}]/u.test(text[at - 1]) || text.includes(` ${w}`);
      best = Math.max(best, weight * (atWordStart ? 1 : 0.35));
      if (atWordStart) break;
    }
    if (!best) return 0;
    total += best;
  }
  return total;
}

export function query(data, state) {
  const words = terms(state.q);
  const rel = new Map();
  if (words.length) data.items.forEach((c) => rel.set(c, relevance(c, words)));
  const found = data.items.filter((c) => !words.length || rel.get(c) > 0);
  const passes = (c, except) => FACETS.every((f) => f.key === except || !state[f.key].length || f.of(c).some((v) => state[f.key].includes(v)));
  const results = found.filter((c) => passes(c));

  // A facet's own choices do not limit its own counts: picking a second device adds to the first.
  const counts = {};
  for (const f of FACETS) {
    const tally = counts[f.key] = {};
    for (const c of found) if (passes(c, f.key)) for (const v of f.of(c)) tally[v] = (tally[v] ?? 0) + 1;
  }
  const everyLevel = found.filter((c) => passes(c, 'level')).length; // includes entries that have no level yet

  // With devices chosen, pieces made for them come before pieces that merely also work there.
  const guest = (c) => (state.form.length && !state.form.includes(c.form) ? 1 : 0);
  const byMix = (a, b) => guest(a) - guest(b) || byUse(a, b) || a.mix - b.mix;
  const score = (c) => c.review?.score ?? -1;
  const order = {
    useful: words.length ? (a, b) => rel.get(b) - rel.get(a) || byMix(a, b) : byMix,
    device: (a, b) => data.forms.indexOf(a.form) - data.forms.indexOf(b.form) || byMix(a, b),
    score: (a, b) => score(b) - score(a) || byMix(a, b),
    name: (a, b) => a.name.localeCompare(b.name),
    new: (a, b) => (b.created ?? '').localeCompare(a.created ?? '') || byMix(a, b),
  };
  results.sort(order[state.sort] ?? byMix);
  return { results, counts, everyLevel };
}

/* ---- State in the URL ---- */

const DEFAULTS = { sort: 'useful', size: 'm' };
export const emptyState = () => ({ q: '', sort: 'useful', size: 'm', c: '', ...Object.fromEntries(FACETS.map((f) => [f.key, []])) });

export function readUrl(data) {
  const p = new URLSearchParams(location.search);
  const s = emptyState();
  s.q = (p.get('q') ?? '').slice(0, 120);
  if (SORTS[p.get('sort')]) s.sort = p.get('sort');
  if (['s', 'm', 'l'].includes(p.get('size'))) s.size = p.get('size');
  for (const f of data.facets) {
    const known = new Set(f.options.map((o) => o.key));
    s[f.key] = [...new Set((p.get(f.key) ?? '').split(','))].filter((k) => known.has(k));
  }
  s.level = data.hasLevels ? s.level.slice(0, 1) : [];
  const id = p.get('c') || (location.hash.match(/^#\/c\/([a-z0-9-]+)$/) ?? [])[1];
  if (data.byId.has(id)) s.c = id;
  return s;
}

export function toUrl(s) {
  const parts = [];
  for (const f of FACETS) if (s[f.key].length) parts.push(`${f.key}=${s[f.key].join(',')}`);
  if (s.q) parts.push(`q=${encodeURIComponent(s.q)}`);
  for (const k of ['sort', 'size']) if (s[k] !== DEFAULTS[k]) parts.push(`${k}=${s[k]}`);
  if (s.c) parts.push(`c=${s.c}`);
  return parts.length ? `?${parts.join('&')}` : location.pathname;
}

export const activeCount = (s) => FACETS.reduce((n, f) => n + s[f.key].length, 0) + (s.q ? 1 : 0);
