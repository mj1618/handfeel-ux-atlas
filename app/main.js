import { loadData, query, readUrl, toUrl, emptyState, activeCount, FACETS, SORTS } from './data.js';
import { deviceIcon, icon } from './icons.js';
import { buildFrame, isWide } from './frames.js';
import { createHover } from './previews.js';
import { createThemes } from './themes.js';
import { createNap } from './nap.js';
import { createDetail, fringe } from './detail.js';
import { esc, toast, copyText, ON } from './util.js';

const $ = (id) => document.getElementById(id);
const el = { grid: $('grid'), empty: $('empty'), q: $('q'), chips: $('chips'), count: $('count'), sort: $('sort'), density: $('density'), facets: $('facets'), lineup: $('lineup'), sheet: $('sheet'), levels: $('levels'), kinds: $('kinds'), about: $('about') };
$('search-icon').innerHTML = icon('search');
$('about-close').innerHTML = icon('close');

let data;
try { data = await loadData(); } catch (err) {
  console.error(err);
  el.empty.hidden = false;
  el.empty.innerHTML = '<h3>The catalog did not load.</h3><p>If you opened this file from disk, run <code>npm run dev</code> and visit the address it prints. Otherwise check your connection and <a href="">reload</a>.</p>';
  throw err;
}

let state = readUrl(data);
let results = [], counts = {}, everyLevel = 0, shown = [];
const nap = createNap($('nap'));
const themes = createThemes({
  themes: data.themes, button: $('colours'), popover: $('dyes'),
  onChange: (key) => { previews.setTheme(key); detail.setTheme(key); nap.recolour(); },
});
const previews = createHover({ theme: () => themes.key });
const detail = createDetail({
  dialog: $('detail'), data, themes,
  list: () => shown,
  go: (id) => { state.c = id; history.replaceState({ inApp: history.state?.inApp }, '', toUrl(state)); syncDetail(); },
  close: () => { if (!state.c) return; if (history.state?.inApp) history.back(); else commit({ c: '' }); },
});

/* ---- Static furniture ---- */

const total = data.items.length;
$('mini').textContent = `${total} components for every kind of page, already researched and compared, so your agent does not start from scratch.`;
if (innerWidth < 960) el.q.placeholder = 'Search';

const formFacet = data.facets[0];
el.lineup.insertAdjacentHTML('beforeend', formFacet.options.map((o) => `
  <label title="${esc(o.hint)}"><input class="vh" type="checkbox" name="form" value="${o.key}">${deviceIcon(o.key)}<span class="ln">${o.label}</span><span class="lc"></span></label>`).join(''));

const OPEN = innerHeight > 860 ? ['tier', 'cat'] : ['tier'];
el.facets.innerHTML = data.facets.slice(1).filter((f) => f.key !== 'level').map((f) => {
  const rows = f.options.map((o) => `<label title="${esc(o.hint)}"><input type="checkbox" name="${f.key}" value="${o.key}">${f.key === 'origin' ? `<span class="weave ${o.key === 'original' ? 'twill' : 'plain'}"></span>` : ''}<span>${o.label}</span><span class="n"></span></label>`).join('');
  if (f.key === 'origin') return `<fieldset class="origin"><legend class="vh">Origin</legend>${rows}</fieldset>`;
  return `<details class="facet" name="" data-key="${f.key}" ${OPEN.includes(f.key) || state[f.key].length ? 'open' : ''}><summary>${f.title}<span class="on"></span></summary><fieldset><legend class="vh">${f.title}</legend>${rows}</fieldset></details>`;
}).join('');

/* Level sits above the grid, because "show me the layouts" is the first thing many people want to say. */
el.levels.hidden = !data.hasLevels;
$('level-tabs').insertAdjacentHTML('beforeend', [{ key: '', label: 'Everything', hint: 'The whole library' }, ...data.facets.find((f) => f.key === 'level').options.map((o) => ({ ...o, label: `${o.label}s` }))].map((o) => `
  <label title="${esc(o.hint)}"><input class="vh" type="radio" name="level" value="${o.key}"><span>${o.label}</span><span class="n"></span></label>`).join(''));

el.sort.innerHTML = Object.entries(SORTS).map(([k, v]) => `<option value="${k}">${v}</option>`).join('');
el.density.insertAdjacentHTML('beforeend', [['s', 'Small', 3], ['m', 'Medium', 2], ['l', 'Large', 1]].map(([k, name, n]) => `
  <label title="${name} previews"><input class="vh" type="radio" name="size" value="${k}"><span class="vh">${name}</span><svg class="ic" viewBox="0 0 20 20" aria-hidden="true">${Array.from({ length: n * n }, (_, i) => { const s = (15 - (n - 1) * 2) / n; return `<rect x="${2.5 + (i % n) * (s + 2)}" y="${2.5 + Math.floor(i / n) * (s + 2)}" width="${s}" height="${s}"/>`; }).join('')}</svg></label>`).join(''));

$('key-fringe').innerHTML = fringe({ scores: { a: 4, b: 3, c: 5, d: 4, e: 2, f: 4 } }, data);
$('key-scores').textContent = `The feel score. Longer threads are better, left to right: ${Object.keys(data.taxonomy.scores ?? {}).map((k) => data.label('scores', k).toLowerCase()).join(', ')}.`;

/* ---- Cards ---- */

const cards = new Map();
function cardFor(item) {
  let li = cards.get(item.id);
  if (li) return li;
  li = document.createElement('li');
  li.className = `card ${item.origin === 'original' ? 'twill' : 'plain'}`;
  const r = item.review, more = item.formFactors.length - 2;
  if (item.web) return webCard(li, item);
  const forms = item.formFactors.slice(0, 2).map((f, i) => (i ? data.label('formFactors', f).replace(/^([A-Z])(?=[a-z])/, (x) => x.toLowerCase()) : data.label('formFactors', f))).join(', ') + (more > 0 ? ` +${more}` : '');
  li.innerHTML = `
    <div class="stage"></div>
    <div class="cap">
      ${r ? `<span class="score">${fringe(r, data)}<b>${r.score?.toFixed(1) ?? ''}</b><span class="vh"> out of 5 for feel</span></span>` : ''}
      <h3><a href="?c=${item.id}">${esc(item.name)}</a></h3>
      <p class="kind">${item.versionOf ? `<a class="of" href="web.html?type=${item.versionOf.id}#devices">${esc(item.versionOf.name)}, ${ON[item.form]}</a>` : `<span>${forms}</span>`}<span>${item.origin === 'original' ? 'Original' : 'Sourced'}</span>${r?.verdict === 'needs-work' ? '<span class="warn">Needs work</span>' : ''}</p>
      <p class="sum">${esc(item.summary)}</p>
      ${r?.feel ? `<p class="feel">${esc(r.feel)}</p>` : '<p class="feel untested">Not tested yet.</p>'}
    </div>`;
  const frame = buildFrame(item, data.devices[item.form]);
  if (item.preview) {
    const img = new Image();
    img.loading = 'lazy'; img.decoding = 'async'; img.alt = ''; img.src = item.preview;
    img.onerror = () => img.remove();
    frame.screen.prepend(img);
  }
  li.firstElementChild.append(frame.el);
  li._hf = { item, frame, wide: isWide(item) };
  cards.set(item.id, li);
  return li;
}

let refit = 0;
/** An option of a web type: its picture whole, and a way to all the options of that type. */
function webCard(li, item) {
  li.innerHTML = `
    <div class="stage"></div>
    <div class="cap">
      <h3><a href="?c=${item.id}">${esc(item.name)}</a></h3>
      <p class="kind"><a class="of" href="web.html?type=${item.web.id}" title="Compare all ${item.of} ways">${esc(item.web.name)}, ${item.nth} of ${item.of}</a>${item.versions ? `<a class="of" href="web.html?type=${item.web.id}#devices">+ ${item.versions.length} device${item.versions.length === 1 ? '' : 's'}</a>` : ''}</p>
      <p class="sum">${esc(item.summary)}</p>
      ${item.tested ? '' : '<p class="feel untested">Not tested yet.</p>'}
    </div>`;
  let frame = buildFrame({ ...item, viewport: item.picture }, data.devices.desktop);
  if (item.preview) {
    const img = new Image(item.picture.w, item.picture.h);
    img.loading = 'lazy'; img.decoding = 'async'; img.alt = ''; img.src = item.preview;
    img.onerror = () => { img.remove(); frame.el.classList.add('bare'); };
    img.onload = () => { // the index may be older than the picture: the frame takes the shape the picture really has
      const { naturalWidth: w, naturalHeight: h } = img, { picture } = item;
      if (!w || Math.abs(w / h - picture.w / picture.h) < 0.01) return;
      item.picture = { w, h }; const old = frame; frame = buildFrame({ ...item, viewport: item.picture }, data.devices.desktop);
      frame.screen.prepend(img); old.el.replaceWith(frame.el); li._hf = { ...li._hf, item: { ...item, viewport: item.picture }, frame }; clearTimeout(refit); refit = setTimeout(() => layout(true), 60);
    };
    frame.screen.prepend(img);
  } else { frame.el.classList.add('bare'); frame.screen.insertAdjacentHTML('afterbegin', `<span class="soon">${esc(item.name)}<small>Picture on its way</small></span>`); }
  li.firstElementChild.append(frame.el);
  li._hf = { item: { ...item, viewport: item.picture }, frame, wide: true };
  cards.set(item.id, li);
  return li;
}

/* Portrait pieces take one column and landscape pieces two, all with the same stage height, so rows stay level.
   The packing is done here rather than by CSS "dense" so that reading order, tab order and prev/next all agree. */
const MIN = { s: 118, m: 164, l: 270 };
let layoutKey = '';
function layout(force) {
  const W = el.grid.clientWidth; if (!W) return;
  const gap = state.size === 's' ? 14 : 20, phone = W < 560;
  const allWide = results.length > 0 && results.every((c) => isWide(c));
  const screens = results.length > 0 && results.every((c) => c.level === 'layout'); // whole screens need more room to be read
  let N = Math.max(2, Math.floor((W + gap) / (MIN[state.size] * (screens ? 1.45 : 1) + gap)));
  if (phone) N = { s: 3, m: 2, l: 1 }[state.size];
  const mostlyWide = !allWide && results.slice(0, 60).filter(isWide).length > 40; // pairs of columns, so that rows fill up in order
  if (mostlyWide && N % 2 && N > 1) N += N > 4 ? -1 : 1;
  if (allWide && N % 2 && N > 1) N += state.size === 'l' || screens ? 1 : -1;
  const key = `${W}|${N}|${state.size}|${allWide}|${screens}`;
  if (!force && key === layoutKey) return;
  layoutKey = key;
  const col = (W - gap * (N - 1)) / N, pair = N === 1 ? col : col * 2 + gap;
  const H = Math.round(allWide || N === 1 ? Math.min(pair * 0.68, results.some((c) => !isWide(c)) ? 460 : 9999) : col * (state.size === 's' ? 1.5 : 1.42));

  const order = [], queue = [...results];
  let room = N, row = 0;
  while (queue.length) {
    if (room === N) row = order.length;
    const span = (c) => Math.min(N, isWide(c) ? 2 : 1);
    let i = queue.findIndex((c) => span(c) <= room);
    // A piece that is moved up to fill a gap goes before the options of one type, never between them.
    const type = i > 0 ? queue[0].web : null; let k = order.length;
    if (type) while (k > row && order[k - 1].c.web === type) k--;
    if (type && k === row && order[k - 1]?.c.web === type) i = -1;
    if (i < 0 || i > 40) { // nothing fits the gap: widen the piece before it instead of leaving a hole
      order[order.length - 1].span += room; room = N; continue;
    }
    const [c] = queue.splice(i, 1);
    order.splice(k, 0, { c, span: span(c) });
    room -= span(c); if (!room) room = N;
  }

  shown = order.map((o) => o.c);
  const keep = new Set(shown.map((c) => c.id));
  for (const [id, li] of cards) if (!keep.has(id) && li.isConnected) { previews.unwatch(li); li.remove(); }
  el.grid.style.cssText = `--n:${N};--gap:${gap}px;--h:${H}px`;
  el.grid.dataset.size = state.size;
  let at = el.grid.firstElementChild;
  for (const { c, span } of order) {
    const li = cardFor(c), fresh = !li.isConnected;
    li.style.setProperty('--span', span);
    if (li === at) at = at.nextElementSibling;
    else if (!fresh && el.grid.moveBefore) el.grid.moveBefore(li, at); // keeps the live demo running
    else { if (!fresh) previews.drop(li); el.grid.insertBefore(li, at); }
    const w = col * span + gap * (span - 1), pad = state.size === 's' ? 8 : 11;
    li._hf.frame.fit(w - pad * 2, H - pad * 2);
    if (fresh) previews.watch(li);
  }
}

/* ---- Filters ---- */

function paintFilters() {
  for (const input of document.querySelectorAll('#lineup input, #facets input')) {
    const n = counts[input.name][input.value] ?? 0, on = state[input.name].includes(input.value);
    input.checked = on; input.disabled = !n && !on;
    const label = input.closest('label');
    label.classList.toggle('none', !n);
    label.lastElementChild.textContent = n;
  }
  for (const input of el.levels.querySelectorAll('input')) {
    const n = input.value ? counts.level[input.value] ?? 0 : everyLevel, on = (state.level[0] ?? '') === input.value;
    input.checked = on; input.disabled = !n && !on;
    const label = input.closest('label');
    label.classList.toggle('none', !n);
    label.lastElementChild.textContent = n;
  }
  paintKinds();
  for (const d of el.facets.querySelectorAll('details')) d.querySelector('.on').textContent = state[d.dataset.key].length || '';
  el.lineup.classList.toggle('some', state.form.length > 0);
  if (document.activeElement !== el.q) el.q.value = state.q;
  el.sort.value = state.sort;
  el.sort.options[0].textContent = state.q ? 'Best match' : SORTS.useful;
  for (const i of el.density.querySelectorAll('input')) i.checked = i.value === state.size;

  const active = activeCount(state), n = results.length, inSheet = active - state.level.length;
  el.count.innerHTML = active ? `<b>${n}</b> of ${total}` : `<b>${total}</b> component${total === 1 ? '' : 's'}`;
  el.chips.hidden = !active;
  el.chips.innerHTML = active ? [
    ...(state.q ? [chip('q', '', `“${state.q}”`)] : []),
    ...data.facets.flatMap((f) => state[f.key].map((v) => chip(f.key, v, f.options.find((o) => o.key === v).label + (f.key === 'level' ? 's' : '')))),
    '<button type="button" class="clear" data-clear>Clear all</button>',
  ].join('') : '';
  $('open-filters').innerHTML = `${icon('filter')}Filter${inSheet ? `<b>${inSheet}</b>` : ''}`;
  $('sheet-done').textContent = n ? `Show ${n} component${n === 1 ? '' : 's'}` : 'Nothing matches';
  $('sheet-clear').disabled = !active;

  el.empty.hidden = n > 0;
  if (!n) paintEmpty();
}
/* "Pages" holds hundreds of options, most useful first, so a landing page would never come up. One press per kind of page. */
function paintKinds() {
  const focused = el.kinds.contains(document.activeElement) && document.activeElement.dataset.kind;
  const kinds = state.level[0] === 'page' ? data.facets.find((f) => f.key === 'cat').options.filter((o) => counts.cat[o.key] || state.cat.includes(o.key)) : [];
  kinds.sort((a, b) => (b.key === 'marketing') - (a.key === 'marketing') || (counts.cat[b.key] ?? 0) - (counts.cat[a.key] ?? 0));
  el.kinds.hidden = kinds.length < 2;
  el.kinds.innerHTML = kinds.map((o) => `<button type="button" data-kind="${o.key}" aria-pressed="${state.cat.includes(o.key)}" title="${esc(o.hint)}">${o.label}<span class="n">${counts.cat[o.key] ?? 0}</span></button>`).join('');
  if (focused) el.kinds.querySelector(`[data-kind="${focused}"]`)?.focus();
}
const chip = (key, value, text) => `<button type="button" class="chip" data-key="${key}" data-value="${value}" aria-label="Remove filter ${esc(text)}">${esc(text)}${icon('close')}</button>`;

/** Work out which single filter is in the way, and offer to drop it. */
function paintEmpty() {
  if (!total) { el.empty.innerHTML = '<h3>The library is empty.</h3><p>Run <code>npm run index</code> after adding a component.</p>'; return; }
  const ways = [];
  if (state.q) ways.push([{ q: '' }, `the search “${state.q}”`]);
  for (const f of data.facets) if (state[f.key].length) ways.push([{ [f.key]: [] }, state[f.key].map((v) => f.options.find((o) => o.key === v).label).join(' or ')]);
  const count = (patch) => query(data, { ...state, ...patch }).results.length;
  let lead = 'Drop one and you get:', offers = ways.map(([patch, text]) => [patch, `Without ${text}`, count(patch)]).filter((w) => w[2]);
  if (!offers.length) { // more than one filter is in the way: offer each on its own instead
    lead = 'Keep just one and you get:';
    const none = Object.assign({}, ...ways.map((w) => w[0]));
    offers = ways.map(([patch, text]) => { const own = Object.keys(patch)[0], only = { ...none, [own]: state[own] }; return [only, `Only ${text}`, count(only)]; }).filter((w) => w[2]);
  }
  offers.sort((a, b) => b[2] - a[2]);
  el.empty.innerHTML = `<h3>No component ${ways.length > 1 ? 'is all of those things' : 'matches that'}.</h3>
    ${offers.length && ways.length > 1 ? `<p>${lead}</p><ul>${offers.map(([, text, n], i) => `<li><button type="button" class="btn" data-drop="${i}">${esc(text)}<b>${n}</b></button></li>`).join('')}</ul>` : ''}
    <p><button type="button" class="btn" data-clear>Clear all filters</button> <a href="https://github.com/mj1618/handfeel-ux-library/issues">Suggest a component</a></p>`;
  el.empty.querySelectorAll('[data-drop]').forEach((b) => { b.onclick = () => { const patch = offers[+b.dataset.drop][0]; if (patch.q === '') el.q.value = ''; commit(patch); el.grid.focus({ preventScroll: true }); }; });
}

/* ---- State ---- */

function render() {
  ({ results, counts, everyLevel } = query(data, state));
  paintFilters();
  layout(true);
}

/** mode "replace" is for changes nobody wants to step back through one by one, such as typing. */
function commit(patch, mode = 'push') {
  const before = toUrl(state);
  state = { ...state, ...patch };
  const url = toUrl(state);
  if (url !== before) history[mode === 'push' ? 'pushState' : 'replaceState']({ inApp: mode === 'push' || history.state?.inApp }, '', url);
  if (Object.keys(patch).some((k) => k !== 'c')) {
    render();
    const top = (el.levels.hidden ? el.grid : el.levels).getBoundingClientRect().top + scrollY - $('bar').offsetHeight - 12;
    if (!('size' in patch) && scrollY > top) scrollTo({ top, behavior: 'instant' });
  }
  syncDetail();
}

let opener = null;
function syncDetail() {
  const item = state.c && data.byId.get(state.c);
  if (item) {
    if (!detail.open) { opener = document.activeElement; previews.suspend(true); }
    detail.show(item);
  } else if (detail.open) {
    const last = detail.current;
    detail.hide(); previews.suspend(false);
    // Focus goes to the card you were last looking at, which may not be the one you opened.
    const link = (last && cards.get(last.id)?.isConnected && cards.get(last.id).querySelector('a')) || opener;
    link?.focus({ preventScroll: true });
    link?.closest?.('.card')?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }
}

/* The text for agents is in the page itself. The button to copy its first line needs a script, so it is made here. */
const say = document.querySelector('.for-agents .say');
say.insertAdjacentHTML('afterend', `<button type="button" class="btn">${icon('copy')}Copy</button>`);
say.nextElementSibling.addEventListener('click', () => { $('for-agents').hidePopover(); copyText(`${say.textContent.trim()} `, 'Copied. Paste it to your agent and finish the sentence.'); });

addEventListener('popstate', () => {
  const was = toUrl({ ...state, c: '' });
  state = readUrl(data);
  if (location.hash.startsWith('#/c/')) history.replaceState({ inApp: false }, '', toUrl(state));
  if (toUrl({ ...state, c: '' }) !== was) render();
  syncDetail();
});

/* ---- Events ---- */

const onFacet = (e) => {
  const { name, value, checked } = e.target;
  if (!FACETS.some((f) => f.key === name)) return;
  commit({ [name]: checked ? [...state[name], value] : state[name].filter((v) => v !== value) });
};
el.lineup.addEventListener('change', onFacet);
el.facets.addEventListener('change', onFacet);
el.levels.addEventListener('change', (e) => commit({ level: e.target.value ? [e.target.value] : [] }));
el.kinds.addEventListener('click', (e) => {
  const kind = e.target.closest('button')?.dataset.kind;
  if (kind) commit({ cat: state.cat.length === 1 && state.cat[0] === kind ? [] : [kind] });
});
el.density.addEventListener('change', (e) => commit({ size: e.target.value }, 'replace'));
el.sort.addEventListener('change', () => commit({ sort: el.sort.value }));

let typing = 0;
el.q.addEventListener('input', () => {
  clearTimeout(typing);
  typing = setTimeout(() => { const q = el.q.value.trim(); if (q !== state.q) commit({ q }, state.q ? 'replace' : 'push'); }, 110);
});
el.q.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { if (el.q.value) { e.preventDefault(); el.q.value = ''; commit({ q: '' }, 'replace'); } else el.q.blur(); }
  if (e.key === 'Enter' || e.key === 'ArrowDown') { e.preventDefault(); el.grid.querySelector('a')?.focus(); }
});

const clearAll = () => { el.q.value = ''; commit({ ...emptyState(), sort: state.sort, size: state.size, c: state.c }); };
document.addEventListener('click', (e) => {
  const t = e.target;
  if (t.closest('[data-clear], #sheet-clear')) { clearAll(); el.q.focus({ preventScroll: true }); return; }
  const c = t.closest('.chip');
  if (c) {
    const { key, value } = c.dataset;
    if (key === 'q') el.q.value = '';
    commit(key === 'q' ? { q: '' } : { [key]: state[key].filter((v) => v !== value) });
    (el.chips.querySelector('button') ?? el.q).focus({ preventScroll: true });
    return;
  }
  const a = t.closest('.card a:not(.of), a[data-c]');
  if (a && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
    e.preventDefault();
    commit({ c: new URLSearchParams(a.search).get('c') }, a.dataset.c ? 'replace' : 'push');
  }
});

document.addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return;
  if (e.target.closest('input:not([type=checkbox]):not([type=radio]), textarea, select')) return;
  if (e.key === '/' && !document.querySelector('dialog[open]')) { e.preventDefault(); el.q.focus(); el.q.select(); }
  else if (e.key === 't' || e.key === 'T') { if (e.shiftKey) themes.shuffle(); else themes.next(); const t = data.themes.find((x) => x.key === themes.key); toast(t.name); }
});

/* Dialogs */
const rail = $('rail'), filters = $('filters');
const openSheet = () => { $('sheet-body').append(el.lineup, filters, $('view')); el.sheet.showModal(); };
el.sheet.addEventListener('close', () => {
  document.querySelector('.mast').append(el.lineup); rail.append(filters); $('colours').before($('view'));
  $('open-filters').focus({ preventScroll: true });
});
$('open-filters').addEventListener('click', openSheet);
$('sheet-done').addEventListener('click', () => el.sheet.close());
matchMedia('(min-width: 960px)').addEventListener('change', (e) => { if (e.matches && el.sheet.open) el.sheet.close(); });
for (const b of document.querySelectorAll('.open-about')) b.addEventListener('click', () => el.about.showModal());
$('about-close').addEventListener('click', () => el.about.close());
for (const d of [el.sheet, el.about]) d.addEventListener('click', (e) => { if (e.target === d) d.close(); });

new ResizeObserver(() => requestAnimationFrame(() => layout(false))).observe(el.grid);
new ResizeObserver(([e]) => document.documentElement.style.setProperty('--bar', `${Math.round(e.borderBoxSize[0].blockSize)}px`)).observe($('bar'));

render();
// A link straight to a component: put the gallery under it, so closing has somewhere to go.
history.replaceState({ inApp: false }, '', toUrl(state));
syncDetail();
/* Back and reload return to the same place. The browser tries too early, while the list is still empty. */
const spot = () => `handfeel-ux-library:y:${location.pathname}${location.search}`;
if (performance.getEntriesByType('navigation')[0]?.type !== 'navigate') { try { scrollTo({ top: +sessionStorage.getItem(spot()) || 0, behavior: 'instant' }); } catch {} }
addEventListener('pagehide', () => { try { sessionStorage.setItem(spot(), Math.round(scrollY)); } catch {} });
document.documentElement.classList.add('ready');
