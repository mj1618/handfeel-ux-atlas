// Catalog loading, filtering, faceting, searching, ordering. No DOM in here.
import { byUse, useful } from './util.js';

export const REPO = 'https://github.com/mj1618/handfeel-ui-library';
export const RAW = 'https://raw.githubusercontent.com/mj1618/handfeel-ui-library/main';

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
  const [catalog, themes, devices, taxonomy, web, places] = await Promise.all([
    get('index/catalog.json'), get('kit/themes.json'), get('kit/devices.json'), get('schema/taxonomy.json').catch(() => ({})),
    get('index/webkit.json').catch(() => ({})), get('schema/gallery.json').catch(() => ({ sections: {}, types: {}, levels: {}, categories: {} })),
  ]);
  // Filters that only web types need, each after its nearest relative.
  taxonomy.levels = { ...taxonomy.levels, ...places.levels };
  for (const [key, { after, ...more }] of Object.entries(places.categories)) {
    const list = Object.entries(taxonomy.categories ?? {}); list.splice(list.findIndex(([k]) => k === after) + 1, 0, [key, more]);
    taxonomy.categories = Object.fromEntries(list);
  }
  const label = (group, key) => taxonomy[group]?.[key]?.label ?? titled(key);
  const hint = (group, key) => taxonomy[group]?.[key]?.description ?? '';
  const forms = Object.keys(devices);

  const words = (group, keys) => keys.map((k) => `${k} ${label(group, k)}`).join(' ');
  const pieces = (catalog.components ?? []).filter((c) => devices[c.formFactors?.[0]]).map((c) => {
    const form = c.formFactors[0];
    const item = {
      ...c, form,
      domains: c.domains ?? [], styles: c.styles ?? [], interactions: c.interactions ?? [], aka: c.aka ?? [], tags: c.tags ?? [],
      viewport: c.viewport ?? devices[form].viewport,
    };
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
  const groups = forms.map((f) => pieces.filter((c) => c.form === f)
    .sort((a, b) => (b.review?.score ?? 0) - (a.review?.score ?? 0) || (a.id < b.id ? -1 : 1)));
  groups.forEach((g, gi) => g.forEach((c, i) => { c.mix = (i + 0.5 + ((gi * 5) % 14) / 60) / g.length; c.rank = useful(c); }));
  const items = [...webItems(web, places, words), ...pieces];
  // A piece may be a web type's version for its device. In the full view such versions are one link on the type's first card.
  const typeOf = new Map(items.filter((c) => c.nth === 1).map((c) => [c.web.id, c]));
  for (const c of pieces) {
    const first = typeOf.get(c.equivalentOf); if (!first) continue;
    c.versionOf = first.web; (first.versions ??= []).push(c);
    c.hay.unshift([13, `${first.web.name} ${(first.web.aka ?? []).join(' | ')}`.toLowerCase()]);
  }

  const facets = FACETS.map((f) => ({
    ...f, options: Object.keys(taxonomy[f.group] ?? {}).map((k) => ({ key: k, label: label(f.group, k), hint: hint(f.group, k) })),
  }));
  facets[0].options = forms.map((k) => ({ key: k, label: devices[k].label, hint: devices[k].description }));
  return { items, hasLevels: items.some((c) => c.level), byId: new Map(items.map((c) => [c.id, c])), places, themes, devices, forms, facets, label, hint, taxonomy };
}

/** Every option of every web type as a card of its own. Options of one type stand together, as useful as their type. */
function webItems(web, places, words) {
  return (web.sections ?? []).flatMap((s) => {
    const place = places.sections[s.id] ?? { category: 'layout', level: 'component' };
    return (s.types ?? []).flatMap((t) => [...(t.variants ?? [])].sort(byUse).map((v, i, all) => {
      const level = t.level ?? places.types[t.id] ?? place.level, formFactors = ['desktop', 'tablet', 'phone'];
      const [w, h] = v.previewSize ?? [1200, 750];
      return {
        web: t, option: v, nth: i + 1, of: all.length, id: `${t.id}/${v.id}`, name: v.name, summary: v.idea ?? '', demo: v.path, path: v.path, preview: v.preview, tested: t.tested && !v.untested,
        form: 'desktop', formFactors, level, tier: 'everyday', origin: v.origin === 'original' ? 'original' : 'sourced', category: place.category, usefulness: v.usefulness, rank: useful(t), mix: 0, created: t.created,
        domains: [], styles: [], interactions: [], aka: t.aka ?? [], tags: t.tags ?? [], related: [], sources: [],
        viewport: { w: 1200, h: Math.max(320, Math.min(v.height ?? 750, 1000)) }, picture: { w, h }, cropped: v.width !== 'full',
        hay: [[14, t.name], [12, v.name], [9, (t.aka ?? []).join(' | ')], [6, (t.tags ?? []).join(' ')], [5, `${s.name} ${words('categories', [place.category])}`],
          [4, `${words('levels', [level])} ${t.job ?? ''} ${t.summary ?? ''}`], [3, `${v.idea ?? ''} ${v.newIdea ?? ''}`], [2, `${v.bestFor ?? ''} ${(v.seenIn ?? []).join(' ')}`]].map(([x, y]) => [x, y.toLowerCase()]),
      };
    }));
  });
}

/* Search. Small words are left out, common other names are translated, and a word also finds its plural and its longer forms. */
const SMALL = new Set(['a', 'an', 'and', 'for', 'in', 'of', 'on', 'or', 'the', 'to', 'up', 'with']);
const SAME = [[/\blog ?-?in\b/g, 'sign in'], [/\bsign ?-?in\b/g, 'sign in'], [/\blog ?-?out\b/g, 'sign out'], [/\b(sign|register)(ing)? ?-?up\b|\bregist(er|ration)\b/g, 'sign up'], [/\bnav ?bar\b/g, 'navbar'], [/\bdrop[ -]down\b/g, 'dropdown'], [/\bpop[ -]up\b/g, 'popover']];
function terms(q) {
  const text = SAME.reduce((s, [from, to]) => s.replace(from, to), q.toLowerCase());
  const all = text.split(/[^\p{L}\p{N}+#.-]+/u).filter(Boolean), big = all.filter((w) => !SMALL.has(w));
  const patterns = (big.length ? big : all).map((w) => {
    const stem = (w.length > 3 ? w.replace(/(?<=[^aeiou]{2}|x|ch|sh)es$|(?<=[^s])s$/, '') : w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return [new RegExp(`(?<![\\p{L}\\p{N}])${stem}(e?s)?(?![\\p{L}\\p{N}])`, 'u'), new RegExp(`(?<![\\p{L}\\p{N}])${stem}`, 'u')];
  });
  if (text.includes(' ')) patterns.phrase = text.trim();
  return patterns;
}

/** 0 when any word is missing, otherwise higher is better. A whole word counts more than the start of a longer one. */
function relevance(item, words) {
  let total = 0;
  for (const [whole, start] of words) {
    let best = 0;
    for (const [weight, text] of item.hay) {
      if (weight <= best) break; // the fields come heaviest first
      if (!start.test(text)) continue;
      best = Math.max(best, weight * (whole.test(text) ? 1 : 0.4));
    }
    if (!best) return 0;
    total += best;
  }
  if (words.phrase && item.hay.some(([weight, text]) => weight >= 9 && text.includes(words.phrase))) total += 8;
  return total;
}

export function query(data, state) {
  const words = terms(state.q);
  const rel = new Map();
  if (words.length) data.items.forEach((c) => rel.set(c, relevance(c, words)));
  const found = data.items.filter((c) => !words.length || rel.get(c) > 0);
  const passes = (c, except) => FACETS.every((f) => f.key === except || !state[f.key].length || f.of(c).some((v) => state[f.key].includes(v)));
  const folded = !words.length && !state.form.length;
  const results = found.filter((c) => passes(c) && !(folded && c.versionOf));

  // A facet's own choices do not limit its own counts: picking a second device adds to the first.
  const counts = {};
  for (const f of FACETS) {
    const tally = counts[f.key] = {};
    for (const c of found) if (passes(c, f.key)) for (const v of f.of(c)) tally[v] = (tally[v] ?? 0) + 1;
  }
  const everyLevel = found.filter((c) => passes(c, 'level')).length; // includes entries that have no level yet

  // With devices chosen, pieces made for them come before pieces that merely also work there.
  const guest = (c) => (state.form.length && !state.form.includes(c.form) ? 1 : 0);
  const group = (c) => c.web?.id ?? '';
  const byMix = (a, b) => guest(a) - guest(b) || b.rank - a.rank || (group(a) < group(b) ? -1 : group(a) > group(b) ? 1 : 0) || byUse(a, b) || a.mix - b.mix;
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
  const place = data.places.sections[p.get('section')]; // addresses of the first web index
  if (place && !s.cat.length) s.cat = [place.category];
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
