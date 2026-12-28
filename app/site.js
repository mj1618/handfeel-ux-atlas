// web.html: the page that compares the ways to build one thing. Links between pages are ordinary links.
import { loadKit, parse, toUrl } from './webdata.js';
import { createTypePage, createCompare } from './type-page.js';
import { createThemes } from './themes.js';
import { createNap } from './nap.js';
import { icon } from './icons.js';
import { toast } from './util.js';

const $ = (id) => document.getElementById(id), main = $('main'), q = $('q');
$('search-icon').innerHTML = icon('search');

let kit;
try { kit = await loadKit(); } catch (err) {
  console.error(err);
  main.innerHTML = '<div class="empty"><h3>This page did not load.</h3><p>Check your connection and <a href="">reload</a>. From a checkout, run <code>npm run index</code> and <code>npm run dev</code>.</p></div>';
  throw err;
}

let state = parse(kit, new URL(location.href));
const type = kit.byId.get(state.type), nap = createNap($('nap'));
const themes = createThemes({
  themes: kit.themes, button: $('colours'), popover: $('dyes'),
  onChange: (key) => { page?.setTheme(key); pair.setTheme(key); nap.recolour(); },
});
const pair = createCompare({
  dialog: $('pair'), kit, theme: () => themes.key,
  onChange: (compare) => { history.replaceState(history.state, '', toUrl({ type: type.id, compare })); sync(); },
  onClose: () => { if (history.state?.pair) history.back(); else { history.replaceState(null, '', toUrl({ type: type.id, option: page.option })); sync(); } },
});
let page = null;

/** The side-by-side view lies over the page and has its own address. */
function sync() {
  state = parse(kit, new URL(location.href));
  if (state.compare.length === 2) pair.show(type, state.compare);
  else if (pair.open) { pair.hide(); $('try-two')?.focus({ preventScroll: true }); }
}

if (!type) {
  $('agent-page').hidden = true; // no text page for it either
  document.title = 'Not here | handfeel-ui-library';
  main.innerHTML = '<div class="empty"><h3>There is no such page yet.</h3><p>The library is still growing. <a class="btn" href="./">See all components</a></p></div>';
} else {
  document.title = `${type.name}: ${type.variants.length} ways to build it | handfeel-ui-library`;
  page = createTypePage({
    main, kit, type, theme: () => themes.key, start: state.option,
    onPick: (option) => history.replaceState(history.state, '', toUrl({ type: type.id, option })),
    onCompare: (compare) => { history.pushState({ pair: true }, '', toUrl({ type: type.id, compare })); sync(); },
  });
  sync();
  addEventListener('popstate', () => { sync(); if (state.option && state.option !== page.option) page.pick(state.option, true); });
}

document.addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented || e.target.closest('input:not([type=checkbox]):not([type=radio]), textarea, select')) return;
  if (e.key === '/' && !document.querySelector('dialog[open]')) { e.preventDefault(); q.focus(); q.select(); }
  else if (e.key === 't' || e.key === 'T') { if (e.shiftKey) themes.shuffle(); else themes.next(); toast(kit.themes.find((x) => x.key === themes.key).name); }
});
