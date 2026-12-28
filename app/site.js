// The web index: sidebar, search, the list of types, and what an app or a screen needs.
import { loadKit, loadSpecialist, search, parse, toUrl, EMPTY } from './webdata.js';
import { createTypePage, createCompare } from './type-page.js';
import { createThumbs } from './thumbs.js';
import { createThemes } from './themes.js';
import { icon } from './icons.js';
import { esc, toast, byUse, useful } from './util.js';

const $ = (id) => document.getElementById(id);
const main = $('main'), side = $('side-nav'), q = $('q'), drawer = $('drawer');
$('menu').innerHTML = `${icon('menu')}<span>Browse</span>`;
$('search-icon').innerHTML = icon('search');
$('drawer-close').innerHTML = icon('close');

let kit;
try { kit = await loadKit(); } catch (err) {
  console.error(err);
  main.innerHTML = '<div class="page"><h1 tabindex="-1">The index did not load.</h1><p class="lead">From a checkout, run <code>npm run index</code> and then <code>npm run dev</code>, and visit the address it prints. The <a href="specialist.html">specialist and experimental</a> pieces have their own page.</p></div>';
  document.documentElement.classList.add('ready');
  throw err;
}

const read = () => parse(kit, new URL(location.href));
let state = read(), page = null, token = 0;
const open = new Set();
const themes = createThemes({
  themes: kit.themes, button: $('colours'), popover: $('dyes'),
  onChange: (key) => { thumbs.setTheme(key); page?.setTheme(key); pair.setTheme(key); },
});
const thumbs = createThumbs({ kit, theme: () => themes.key });
const pair = createCompare({
  dialog: $('pair'), kit, theme: () => themes.key,
  onChange: (compare) => commit({ type: state.type, compare }, 'replace'),
  onClose: () => { if (history.state?.pair) history.back(); else commit({ type: state.type }, 'replace'); },
});
const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const lower = (s) => s.replace(/^[A-Z](?=[a-z ])/, (c) => c.toLowerCase());

/* ---- Sidebar ---- */

function paintSide() {
  const type = kit.byId.get(state.type), here = type?.section ?? state.section;
  if (here) open.add(here);
  const row = (s) => {
    const on = state.section === s.id, shown = open.has(s.id);
    return `<li><div class="s-row${on ? ' on' : ''}"><a href="${toUrl({ section: s.id })}"${on ? ' aria-current="page"' : ''}>${esc(s.name)}</a><button type="button" data-open="${s.id}" aria-expanded="${shown}" aria-label="Show what is in ${esc(s.name)}">${icon('down')}</button></div>
      <ul class="s-types"${shown ? '' : ' hidden'}>${s.types.map((t) => `<li><a href="${toUrl({ type: t.id })}"${type === t ? ' aria-current="page"' : ''}><span>${esc(t.name)}</span><span class="n" title="${plural(t.variants.length, 'option')}">${t.variants.length}</span></a>${type === t ? `<ul class="s-options">${t.variants.map((v) => `<li><a href="${toUrl({ type: t.id, option: v.id })}" data-spy="${v.id}">${esc(v.name)}</a></li>`).join('')}</ul>` : ''}</li>`).join('')}</ul></li>`;
  };
  const home = !type && toUrl(state) === './';
  side.innerHTML = `<ul><li><div class="s-row${home ? ' on' : ''}"><a href="./"${home ? ' aria-current="page"' : ''}>Everything</a></div></li></ul>
    ${kit.groups.map((g) => { const list = kit.sections.filter((s) => s.group === g.id); return list.length ? `<h2>${esc(g.name)}</h2><ul>${list.map(row).join('')}</ul>` : ''; }).join('')}
    <ul class="s-last"><li><div class="s-row"><a href="specialist.html">Specialist and experimental</a></div></li></ul>`;
}
side.addEventListener('click', (e) => {
  const b = e.target.closest('[data-open]'); if (!b) return;
  const id = b.dataset.open, on = !open.has(id);
  open[on ? 'add' : 'delete'](id);
  b.setAttribute('aria-expanded', on);
  b.parentNode.nextElementSibling.hidden = !on;
});
/** Keeps the current row in sight without moving the page. */
function revealSide() {
  const box = side.parentNode, at = side.querySelector('.s-types [aria-current=page], [aria-current=page]');
  if (!at) return;
  const a = at.getBoundingClientRect(), b = box.getBoundingClientRect();
  if (a.top < b.top + 60 || a.bottom > b.bottom - 60) box.scrollTop += a.top - b.top - b.height / 3;
}
function spy(id) { for (const a of side.querySelectorAll('[data-spy]')) a.classList.toggle('at', a.dataset.spy === id); }

/* ---- Lists ---- */

const cards = (types) => `<ul class="cards">${types.map((t) => `<li class="card"><div class="thumb" data-thumb="${t.id}/${t.variants[0].id}"></div>
    <h3><a href="${toUrl({ type: t.id })}">${esc(t.name)}</a></h3><p>${plural(t.variants.length, 'way')} to do it</p></li>`).join('')}</ul>`;
/** Types without pictures, by section, for "you will need these too". */
const names = (types) => `<div class="names">${kit.sections.map((s) => [s, types.filter((t) => t.section === s.id)]).filter(([, l]) => l.length).map(([s, l]) => `<div><h3>${esc(s.name)}</h3><ul>${l.map((t) => `<li><a href="${toUrl({ type: t.id })}">${esc(t.name)}</a><span class="n">${t.variants.length}</span></li>`).join('')}</ul></div>`).join('')}</div>`;

/** "I'm building a ...": start from the app or the screen instead of the name of a component. */
function buildingHtml() {
  const screens = [...kit.screens.keys()].sort((a, b) => a.name.localeCompare(b.name));
  if (!kit.apps.length && !screens.length) return '';
  const pick = (id, label, none, opts, now) => (opts.length ? `<label for="${id}">${label}</label><span class="ui-select"><select id="${id}"><option value="">${none}</option>${opts.map(([k, n]) => `<option value="${k}"${k === now ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></span>` : '');
  return `<div class="building"><div>${pick('b-app', "I'm building", 'pick a kind of app', kit.apps.map((a) => [a.id, a.name]), state.app)}</div><div>${pick('b-screen', kit.apps.length ? 'or one screen' : "I'm building", 'pick a screen', screens.map((t) => [t.id, t.name]), state.screen)}</div></div>`;
}
const TOP = 24;
const wrap = (title, lead, body) => { main.innerHTML = `<div class="page"><h1 tabindex="-1">${title}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}${body}</div>`; return title; };

function paintHome() {
  if (state.section) {
    const s = kit.sections.find((x) => x.id === state.section);
    return wrap(esc(s.name), esc(s.description), cards(s.types));
  }
  if (state.app) {
    const name = kit.appName(state.app), own = kit.ranked.filter((t) => t.variants.some((v) => v.apps.includes(state.app))), rest = kit.types.filter((t) => !own.includes(t) && t.variants.some((v) => !v.apps.length || v.apps.includes('any')));
    return wrap(`What ${/^[aeiou]|^hr/i.test(name) ? 'an' : 'a'} ${esc(lower(name))} app needs`, '', `${buildingHtml()}
      <section class="band"><h2>Made with it in mind</h2>${cards(own)}</section>
      ${rest.length ? `<section class="band"><h2>Needed in almost any app</h2>${names(rest)}</section>` : ''}`);
  }
  if (state.screen) {
    const t = kit.byId.get(state.screen);
    return wrap(`What goes into “${esc(t.name)}”`, `First see the <a href="${toUrl({ type: t.id })}">${plural(t.variants.length, 'way')} to lay it out</a>.`, `${buildingHtml()}<section class="band"><h2>Then pick the parts</h2>${cards([...kit.screens.get(t)].sort(byUse))}</section>`);
  }
  if (!kit.types.length) return wrap('The first pages are being made', 'This will list every good way to do a page, a layout or a component, side by side. The pieces for other devices are ready to try now.', `<p class="go"><a class="ui-btn ui-btn--primary ui-btn--lg" href="specialist.html">See the specialist and experimental pieces</a></p>
    <section class="band"><h2>What it will cover</h2><ul class="plan">${kit.planned.map((s) => `<li><strong>${esc(s.name)}</strong><span>${esc(s.description)}</span></li>`).join('')}</ul></section>`);
  const few = kit.types.length <= TOP; // a small set is one ranked list: by section it would be a column of single cards
  const top = few ? kit.ranked : kit.ranked.filter((t) => useful(t) >= 0).slice(0, TOP);
  wrap('Every good way to build it', `${kit.types.length > 1 ? `${kit.types.length} pages, layouts and components, ${plural(kit.options, 'way')} to do them. ` : ''}See the options side by side, try them, and hand the one you like to your agent.`,
    `${buildingHtml()}${top.length ? `<section class="band"><h2>Most useful${few ? ' first' : ''}</h2>${few ? '' : '<p>What nearly every product needs, from all sections.</p>'}${cards(top)}</section>` : ''}${few ? '' : kit.sections.map((s) => `<section class="band"><h2><a href="${toUrl({ section: s.id })}">${esc(s.name)}</a></h2><p>${esc(s.description)}</p>${cards(s.types)}</section>`).join('')}
    <section class="other"><h2><a href="specialist.html">Specialist and experimental</a></h2>
      <p>Pieces for a watch, a car, a cockpit or a game, and ideas nobody has proven yet. They have their own page, with filters by device.</p>
      <ul class="cards" id="pieces"></ul></section>`);
  loadSpecialist().then((all) => {
    const box = $('pieces'); if (!box || !all.length) return;
    box.innerHTML = all.slice(0, few ? 4 : 12).map((c) => `<li class="card"><div class="thumb piece"><img src="${esc(c.path)}/preview.jpg" alt="" loading="lazy" decoding="async" onerror="this.remove()"></div><h3><a href="specialist.html?c=${c.id}">${esc(c.name)}</a></h3><p>${esc(kit.formName(c.form?.[0] ?? ''))}</p></li>`).join('');
    box.insertAdjacentHTML('afterend', `<p class="go"><a class="ui-btn" href="specialist.html">See all ${all.length}</a></p>`);
  });
  return '';
}

async function paintSearch(mine) {
  const r = await search(kit, state.q); if (mine !== token) return;
  const LIMIT = 20, total = r.types.length + r.options.length + r.specialist.length;
  const rows = (list, limit, row) => `<ul class="rows">${list.slice(0, limit).map(row).join('')}</ul>`;
  wrap(`${total ? 'Results' : 'Nothing found'} for “${esc(state.q)}”`, total ? '' : 'Try the plain word for it, such as table, menu or invoice.',
    `${r.types.length ? `<section class="band">${cards(r.types)}</section>` : ''}
    ${r.options.length ? `<section class="band"><h2>Single options</h2>${rows(r.options, LIMIT, ({ v, t }) => `<li><a href="${toUrl({ type: t.id, option: v.id })}">${esc(v.name)}</a><span>${esc(t.name)}</span><p>${esc(v.idea)}</p></li>`)}${r.options.length > LIMIT ? `<p class="fine">${r.options.length - LIMIT} more. Add a word to narrow it down.</p>` : ''}</section>` : ''}
    ${r.specialist.length ? `<section class="band"><h2>Specialist and experimental</h2>${rows(r.specialist, 6, (c) => `<li><a href="specialist.html?c=${c.id}">${esc(c.name)}</a><span>${esc(kit.formName(c.form?.[0] ?? ''))}</span><p>${esc(c.summary)}</p></li>`)}${r.specialist.length > 6 ? `<p class="fine"><a href="specialist.html?q=${encodeURIComponent(state.q)}">See all ${r.specialist.length}</a></p>` : ''}</section>` : ''}`);
  $('said').textContent = total ? plural(total, 'result') : 'Nothing found';
  thumbs.add(main);
}

/* ---- Moving around ---- */

function render({ focus = true, y = 0 } = {}) {
  const mine = ++token;
  page?.destroy(); page = null; thumbs.clear();
  $('said').textContent = '';
  if (document.activeElement !== q) q.value = state.q;
  paintSide();
  let title = '';
  const type = kit.byId.get(state.type);
  if (type) {
    page = createTypePage({ main, kit, type, thumbs, theme: () => themes.key, onSpy: spy, onCompare: (compare) => commit({ type: type.id, compare }) });
    title = type.name;
  } else if (state.q) { paintSearch(mine); title = state.q; } else { title = paintHome(); thumbs.add(main); }
  document.title = title ? `${main.querySelector('h1')?.textContent ?? title} | handfeel-ui-library` : 'handfeel-ui-library: every good way to build it';
  if (state.option) page.go(state.option); else scrollTo({ top: y, behavior: 'instant' });
  if (focus && document.activeElement !== q) main.querySelector('h1')?.focus({ preventScroll: true });
  revealSide(); syncPair();
}
/** The side-by-side view lies over the type's page and has its own address. */
function syncPair() {
  if (state.compare.length === 2) { thumbs.suspend(true); pair.show(kit.byId.get(state.type), state.compare); }
  else if (pair.open) { pair.hide(); thumbs.suspend(false); page?.unpick(); $('main').querySelector('#try-two')?.focus({ preventScroll: true }); }
}
/** Same type as before: move within the page instead of building it again. */
function within(was, y) {
  if (!state.type || was.type !== state.type) return false;
  if (state.compare.length || was.compare.length) syncPair();
  else if (state.option) page.go(state.option); else scrollTo({ top: y, behavior: 'instant' });
  return true;
}

/** mode "replace" is for changes nobody wants to step back through one by one, such as typing. */
function commit(next, mode = 'push') {
  const was = state;
  state = { ...EMPTY, ...next };
  if (mode === 'push') history.replaceState({ ...history.state, y: scrollY }, '');
  history[mode === 'push' ? 'pushState' : 'replaceState']({ y: 0, pair: mode === 'push' ? state.compare.length === 2 : history.state?.pair && state.compare.length === 2 }, '', toUrl(state));
  if (!within(was, 0)) render();
}
history.scrollRestoration = 'manual';
addEventListener('popstate', (e) => {
  const was = state, y = e.state?.y ?? 0; state = read();
  if (!within(was, y)) render({ y });
});

document.addEventListener('click', (e) => {
  const a = e.target.closest('a');
  if (!a || a.target || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
  if (a.origin !== location.origin || a.pathname !== new URL('web.html', document.baseURI).pathname) return;
  if (a.classList.contains('skip')) return;
  e.preventDefault();
  if (drawer.open) drawer.close();
  q.value = '';
  commit(parse(kit, new URL(a.href)));
});

/* ---- Search, starting points, colours ---- */

let typing = 0;
const typed = () => {
  const text = q.value.trim();
  if (text === state.q || (!text && !state.q)) return;
  commit({ q: text }, state.q ? 'replace' : 'push');
};
q.addEventListener('input', () => { clearTimeout(typing); typing = setTimeout(typed, 140); });
q.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { if (q.value) { e.preventDefault(); q.value = ''; typed(); } else q.blur(); }
  if (e.key === 'Enter') { e.preventDefault(); clearTimeout(typing); typed(); }
  if (e.key === 'ArrowDown') { const first = main.querySelector('.card a, .rows a'); if (first) { e.preventDefault(); first.focus(); } }
});
main.addEventListener('change', (e) => {
  if (e.target.id !== 'b-app' && e.target.id !== 'b-screen') return;
  const id = e.target.id;
  commit({ [id === 'b-app' ? 'app' : 'screen']: e.target.value });
  $(id)?.focus({ preventScroll: true });
});
document.addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented || e.target.closest('input:not([type=checkbox]):not([type=radio]), textarea, select')) return;
  if (e.key === '/' && !document.querySelector('dialog[open]')) { e.preventDefault(); q.focus(); q.select(); }
  else if (e.key === 't' || e.key === 'T') { if (e.shiftKey) themes.shuffle(); else themes.next(); toast(kit.themes.find((x) => x.key === themes.key).name); }
});

/* The sidebar becomes a drawer when there is no room for it. */
const wide = matchMedia('(min-width: 1000px)');
const place = () => { if (wide.matches && drawer.open) drawer.close(); (wide.matches ? $('side') : $('drawer-body')).append(side); };
wide.addEventListener('change', place); place();
$('menu').addEventListener('click', () => { drawer.showModal(); revealSide(); });
$('drawer-close').addEventListener('click', () => drawer.close());
drawer.addEventListener('click', (e) => { if (e.target === drawer) drawer.close(); });

history.replaceState({ y: 0 }, '');
render({ focus: false });
document.documentElement.classList.add('ready');
