import { byUse } from './util.js';

// The web index's data: loading, links in both directions, search, and the address bar. No DOM in here.
export const SITE = 'https://mj1618.github.io/handfeel';
const ok = (res) => { if (!res.ok) throw new Error(`${res.url}: ${res.status}`); return res; };
const get = (url) => fetch(url).then(ok).then((r) => r.json());
const titled = (key) => key.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());

export async function loadKit() {
  const [index, lists, themes, devices] = await Promise.all([fetch('index/webkit.json').then((r) => (r.status === 404 ? {} : ok(r).json())), get('schema/webkit.json'), get('kit/themes.json'), get('kit/devices.json')]);
  const known = new Map(lists.sections.map((s) => [s.id, s]));
  const sections = (index.sections ?? []).map((s) => ({
    ...known.get(s.id), ...s,
    types: (s.types ?? []).filter((t) => t.variants?.length).map((t) => {
      const type = { ...t, section: s.id, sectionName: s.name };
      for (const k of ['aka', 'tags', 'usedIn', 'goesWith']) type[k] = t[k] ?? [];
      type.variants = t.variants.map((v) => ({ ...v, type, path: v.path ?? `${t.path}/${v.id}.html`, apps: v.apps ?? [], states: v.states ?? [], equivalents: v.equivalents ?? [], alternatives: v.alternatives ?? [] })).sort(byUse);
      return type;
    }).sort(byUse),
  })).filter((s) => s.types.length);

  const types = sections.flatMap((s) => s.types), byId = new Map(types.map((t) => [t.id, t]));
  for (const t of types) {
    t.hay = weigh([[12, t.name], [10, t.aka.join(' | ')], [6, t.tags.join(' ')], [5, t.sectionName], [4, `${t.job ?? ''} ${t.summary ?? ''}`]]);
    for (const v of t.variants) v.hay = weigh([[10, v.name], [6, v.idea], [4, (v.seenIn ?? []).join(' | ')], [3, `${v.bestFor ?? ''} ${t.name} ${t.aka.join(' ')}`]]);
  }

  /** "type/option", "type", or the id of an option of the type the reference is written in. */
  const find = (ref, home) => {
    const [a, b] = String(ref ?? '').split('/'), t = byId.get(a);
    if (b && !t && byId.has(b)) return { t: byId.get(b) }; // "section/type"
    if (b) { const v = t?.variants.find((x) => x.id === b); return v ? { t, v } : t ? { t } : null; }
    const own = home?.variants.find((x) => x.id === a);
    return own ? { t: home, v: own } : t ? { t } : null;
  };

  /* Links are written once and shown at both ends. */
  const screens = new Map(); // the screen -> what goes into it
  for (const t of types) { t.near = new Set(); t.screens = new Set(); for (const v of t.variants) v.from = []; }
  for (const t of types) {
    for (const r of t.goesWith) { const x = find(r)?.t; if (x && x !== t) { t.near.add(x); x.near.add(t); } }
    for (const r of t.usedIn) { const x = find(r)?.t; if (x && x !== t) { t.screens.add(x); if (!screens.has(x)) screens.set(x, new Set()); screens.get(x).add(t); } }
    for (const v of t.variants) for (const e of v.equivalents) { const x = find(e.ref, t); if (x?.v && x.v !== v) x.v.from.push({ v, how: e.how }); }
  }
  const used = new Set(types.flatMap((t) => t.variants.flatMap((v) => v.apps)));
  return {
    sections, types, ranked: [...types].sort(byUse), themes, devices, byId, find,
    planned: lists.sections, groups: lists.groups, apps: lists.apps.filter((a) => a.id !== 'any' && used.has(a.id)),
    appName: (id) => lists.apps.find((a) => a.id === id)?.name ?? id,
    formName: (key) => devices[key]?.label ?? titled(key),
    screens, options: types.reduce((n, t) => n + t.variants.length, 0),
  };
}

/** How to choose, the behaviour specs and the test results are long, so each type has a file of its own for them. */
export async function loadDetails(t) {
  t.loading ??= get(`index/types/${t.id}.json`).then(({ variants, aka, tags, usedIn, goesWith, ...full }) => {
    Object.assign(t, full);
    for (const v of t.variants) {
      const { states = [], equivalents, alternatives, ...more } = variants.find((x) => x.id === v.id) ?? {};
      Object.assign(v, more, { states });
    }
  });
  try { await t.loading; } catch (err) { t.loading = null; throw err; }
  return t;
}

/** The other library, one line per piece. Fetched when it is first needed. */
let other;
export const loadSpecialist = () => (other ??= fetch('index/catalog.jsonl').then(ok).then((r) => r.text()).then((text) => text.trim().split('\n').filter(Boolean).map((line) => JSON.parse(line)).filter((c) => c.kind !== 'web').map((c) => ({
  ...c, hay: weigh([[12, c.name], [9, (c.aka ?? []).join(' | ')], [6, (c.tags ?? []).join(' ')], [4, `${c.category} ${(c.form ?? []).join(' ')} ${(c.domains ?? []).join(' ')}`], [3, c.summary]]),
})).sort(byUse)).catch(() => { other = undefined; return []; }));

/** What a type's test record says about one option. */
export function tested(t, id) {
  const o = t.review?.options?.[id]; if (!o) return null;
  if (!o.results && o.tested) { const s = o.tested; return { ...o, n: s.goals, reached: s.reached, first: s.firstPressRight, ease: s.ease }; } // the index sums them up
  const r = o.results ?? [], n = r.length, share = (k) => r.filter((x) => x[k]).length;
  return { ...o, n, reached: share('reached'), first: share('firstPressRight'), ease: n ? r.reduce((s, x) => s + x.ease, 0) / n : null };
}

const weigh = (fields) => fields.map(([w, s]) => [w, String(s ?? '').toLowerCase()]);
const terms = (q) => q.toLowerCase().split(/[^\p{L}\p{N}+#.]+/u).filter(Boolean);
const stem = (w) => (w.length > 3 ? w.replace(/(ies|es|s)$/, '') : w);

/** 0 when any word is missing, otherwise higher is better. */
function relevance(hay, words) {
  let total = 0;
  for (const w of words) {
    let best = 0;
    for (const [weight, text] of hay) {
      const at = text.indexOf(w);
      if (at < 0) continue;
      const start = at === 0 || !/[\p{L}\p{N}]/u.test(text[at - 1]) || text.includes(` ${w}`);
      if (start || w.length > 3) best = Math.max(best, weight * (start ? 1 : 0.35));
      if (start) break;
    }
    if (!best) return 0;
    total += best;
  }
  return total;
}
const rank = (list, words) => list.map((x) => [relevance(x.hay, words), x]).filter((r) => r[0]).sort((a, b) => b[0] - a[0] || byUse(a[1].v ?? a[1], b[1].v ?? b[1])).map((r) => r[1]);

export async function search(kit, q) {
  const words = terms(q).map(stem);
  const types = rank(kit.types, words), named = new Set(types);
  // An option gets its own line only when it says something its type does not.
  const options = rank(kit.types.flatMap((t) => t.variants.map((v) => ({ v, t, hay: named.has(t) ? v.hay.slice(0, 3) : v.hay }))), words);
  return { types, options, specialist: rank(await loadSpecialist(), words) };
}

/* ---- The address bar ----
   ./                       everything             ./?section=tables     one section
   ./?app=accounting        what an app needs     ./?screen=dashboards  what a screen needs      ./?q=invoice   search
   ./?type=launchers        one type              ./?type=launchers#action-panel   one of its options
   ./?type=launchers&compare=action-panel,plain   two options next to each other */
export const EMPTY = { type: '', option: '', compare: [], section: '', app: '', screen: '', q: '' };
export function parse(kit, url) {
  const p = url.searchParams, s = { ...EMPTY }, t = kit.byId.get(p.get('type'));
  if (t) {
    const has = (id) => t.variants.some((v) => v.id === id);
    s.type = t.id;
    if (has(decodeURIComponent(url.hash.slice(1)))) s.option = decodeURIComponent(url.hash.slice(1));
    const pair = [...new Set((p.get('compare') ?? '').split(','))].filter(has).slice(0, 2);
    if (pair.length === 2) s.compare = pair;
    return s;
  }
  if (kit.sections.some((x) => x.id === p.get('section'))) s.section = p.get('section');
  else if (kit.apps.some((x) => x.id === p.get('app'))) s.app = p.get('app');
  else if (kit.screens.has(kit.byId.get(p.get('screen')))) s.screen = p.get('screen');
  else s.q = (p.get('q') ?? '').slice(0, 120);
  return s;
}
export function toUrl(s) {
  const p = s.type ? [`type=${s.type}`, s.compare?.length === 2 && `compare=${s.compare}`]
    : [s.section && `section=${s.section}`, s.app && `app=${s.app}`, s.screen && `screen=${s.screen}`, s.q && `q=${encodeURIComponent(s.q)}`];
  const query = p.filter(Boolean).join('&');
  return `./${query ? `?${query}` : ''}${s.type && s.option ? `#${s.option}` : ''}`;
}
