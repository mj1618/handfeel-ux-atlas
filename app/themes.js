// Colour schemes: recolours this page and every live demo at once.
import { icon } from './icons.js';

const root = document.documentElement;
const STORE = 'handfeel:colour'; // written only when somebody picks one. The older "handfeel:theme" could hold a dark one nobody chose

export function createThemes({ themes, button, popover, onChange }) {
  const keys = themes.map((t) => t.key);
  // Light for everybody, whatever the system says. Dark only when somebody picks it.
  const systemKey = () => (keys.includes('paper') ? 'paper' : themes[0].key);
  const saved = () => { try { return localStorage.getItem(STORE); } catch { return null; } };
  const listeners = [onChange];
  let current = keys.includes(root.dataset.theme) ? root.dataset.theme : systemKey();
  let bag = [];

  const plaid = (s) => `--w1:${s[0]};--w2:${s[1]};--w3:${s[2]};--w4:${s[3]};--w5:${s[4]}`;
  popover.innerHTML = `<div class="dyes-head"><h2>Colour scheme</h2><button type="button" class="btn ui-btn" data-shuffle aria-keyshortcuts="Shift+T">${icon('shuffle')}Shuffle</button></div>
    <div class="dyes-grid" role="radiogroup" aria-label="Colour scheme">${themes.map((t) => `<button type="button" role="radio" data-key="${t.key}" title="${t.description}"><span class="plaid" style="${plaid(t.swatch)}"></span><span class="dye-name">${t.name}</span></button>`).join('')}</div>
    <p class="dyes-note"></p>`;
  const radios = [...popover.querySelectorAll('[role=radio]')], note = popover.querySelector('.dyes-note');

  function paint() {
    const t = themes[keys.indexOf(current)];
    button.innerHTML = `<span class="dots" aria-hidden="true">${['accent', 'accent-2', 'c3', 'c4', 'text'].map((c) => `<i style="background:var(--${c})"></i>`).join('')}</span><span class="dye-label">${t.name}</span>`;
    button.setAttribute('aria-label', `Colour scheme: ${t.name}`);
    note.textContent = t.description;
    for (const r of radios) { const on = r.dataset.key === current; r.setAttribute('aria-checked', on); r.tabIndex = on ? 0 : -1; }
  }

  function set(key, remember = true) {
    if (!keys.includes(key)) return;
    current = key;
    root.dataset.theme = key;
    if (remember) try { localStorage.setItem(STORE, key); } catch { /* private window */ }
    paint();
    listeners.forEach((fn) => fn(key));
  }
  const next = (step = 1) => set(keys[(keys.indexOf(current) + step + keys.length) % keys.length]);
  function shuffle() { // deal every scheme once before repeating any
    if (!bag.length) bag = keys.filter((k) => k !== current).sort(() => Math.random() - 0.5);
    set(bag.pop());
  }

  popover.addEventListener('click', (e) => {
    const r = e.target.closest('[role=radio]');
    if (r) set(r.dataset.key); else if (e.target.closest('[data-shuffle]')) shuffle();
  });
  popover.addEventListener('keydown', (e) => {
    const i = radios.indexOf(e.target); if (i < 0) return;
    const cols = getComputedStyle(radios[0].parentNode).gridTemplateColumns.split(' ').length;
    const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols }[e.key];
    if (!step) return;
    e.preventDefault(); e.stopPropagation();
    const to = radios[Math.min(radios.length - 1, Math.max(0, i + step))];
    set(to.dataset.key); to.focus();
  });
  popover.addEventListener('toggle', (e) => {
    document.querySelectorAll('.dye').forEach((b) => b.setAttribute('aria-expanded', e.newState === 'open'));
    if (e.newState === 'open') radios[keys.indexOf(current)].focus({ preventScroll: true });
  });

  /** Opens under a button. The popover must live inside an open modal dialog to be reachable. */
  function openFrom(anchor) {
    const host = anchor.closest('dialog') ?? document.body;
    if (popover.matches(':popover-open')) { popover.hidePopover(); return; }
    if (popover.parentNode !== host) host.insertBefore(popover, host.querySelector('[data-edge=end]'));
    popover.showPopover({ source: anchor });
    const a = anchor.getBoundingClientRect(), p = popover.getBoundingClientRect();
    popover.style.left = `${Math.max(8, Math.min(innerWidth - p.width - 8, a.right - p.width))}px`;
    popover.style.top = `${Math.max(8, Math.min(innerHeight - p.height - 8, a.bottom + 8))}px`;
  }
  // Light dismiss closes the popover on pointerdown, so remember whether this press is the one that closed it.
  let wasOpen = false;
  document.addEventListener('pointerdown', () => { wasOpen = popover.matches(':popover-open'); }, true);
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.dye'); if (!b) return;
    if (wasOpen && e.detail) { wasOpen = false; if (popover.matches(':popover-open')) popover.hidePopover(); return; }
    openFrom(b);
  });
  // A second colour button (in the detail view) mirrors the first.
  const mirror = (b) => { b.innerHTML = button.innerHTML; b.setAttribute('aria-label', button.getAttribute('aria-label')); };

  paint();
  if (root.dataset.theme !== current) root.dataset.theme = current;
  return { get key() { return current; }, set, next, shuffle, mirror, on: (fn) => listeners.push(fn), home: () => { if (popover.matches(':popover-open')) popover.hidePopover(); document.body.append(popover); } };
}
