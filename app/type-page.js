// One type: the chosen option live, the pictures of all options, how agents choose, the comparison and the background.
import { createStage, widthButtons } from './stage.js';
import { loadDetails, loadSpecialist, tested, toUrl } from './webdata.js';
import { buildFrame } from './frames.js';
import { icon } from './icons.js';
import { esc, safeUrl, ON } from './util.js';

const list = (items) => (items?.length ? `<ul class="dash">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : '');
const words = (key) => key.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());
const fold = (title, body, open) => (body ? `<details class="d-more"${open ? ' open' : ''}><summary>${title}</summary><div>${body}</div></details>` : '');
const lower = (s) => (s ?? '').replace(/^[A-Z](?=[a-z ])/, (c) => c.toLowerCase());

/** The stored picture, whole, in the same frame as in the gallery. */
export function picture(place, v, devices) {
  const [w, h] = v.previewSize ?? [1200, 750];
  const frame = buildFrame({ cropped: v.width !== 'full', picture: { w, h }, viewport: { w, h }, formFactors: ['desktop'] }, devices.desktop);
  if (v.preview) {
    const img = new Image(w, h); img.alt = ''; img.decoding = 'async'; img.loading = 'lazy'; img.src = v.preview;
    img.onerror = () => img.remove(); frame.screen.prepend(img);
  } else frame.screen.insertAdjacentHTML('afterbegin', `<span class="soon">${esc(v.name)}<small>Picture on its way</small></span>`);
  place.append(frame.el);
  return () => frame.fit(place.clientWidth - 28, place.clientHeight - 20, 1);
}

export function createTypePage({ main, kit, type: t, theme, start, onPick, onCompare }) {
  const n = t.variants.length, small = innerWidth < 700;
  const link = (v) => toUrl({ type: v.type.id, option: v.id });
  const option = (ref) => { const x = kit.find(ref, t); return x?.v ? `<a href="${link(x.v)}"${x.t === t ? ` data-pick="${x.v.id}"` : ''}>${esc(x.v.name)}</a>` : x ? `<a href="${toUrl({ type: x.t.id })}">${esc(x.t.name)}</a>` : esc(words(String(ref))); };
  let now = null, stage = null, full = false;

  main.innerHTML = `<div class="t-page">
    <div class="t-head"><h1>${esc(t.name)}</h1><p>${esc(t.job ?? t.summary)}</p>
      <p class="t-count">${n} way${n === 1 ? '' : 's'} to build it. <span>${!t.tested ? 'Not tested yet.' : t.variants.some((v) => v.untested) ? `${t.variants.filter((v) => !v.untested).length} of ${n} tested by agents.` : 'Tested by agents.'}</span></p></div>
    <section class="t-live" id="live" aria-labelledby="live-h" tabindex="-1">
      ${n > 1 ? `<fieldset class="tabs"><legend class="vh">Which one to try</legend>${t.variants.map((v) => `<label><input class="vh" type="radio" name="live" value="${v.id}"><span>${esc(v.name)}</span></label>`).join('')}</fieldset>` : ''}
      <div class="t-bar"><h2 id="live-h"></h2>${widthButtons('w', small ? 'phone' : 'desktop')}<label class="state" hidden>Show <select></select></label><a class="link" target="_blank" rel="noopener">${icon('out')}Open alone</a></div>
      <div class="cloth"><div id="stage"></div></div>
      <div id="notes"></div>
    </section>
    ${n > 1 ? `<section class="t-ways" id="ways"><h2>All ${n} ways</h2>
    <ol class="grid t-all" style="--n:${n < 3 ? n : 3}">${t.variants.map((v) => `<li class="card ${v.origin === 'original' ? 'twill' : 'plain'}" data-id="${v.id}">
      <div class="stage"></div>
      <div class="cap"><h3><a href="${link(v)}" data-pick="${v.id}">${esc(v.name)}</a></h3>${v.origin === 'original' ? '<p class="kind">Original idea</p>' : ''}<p class="sum">${esc(v.idea)}</p>${v.bestFor ? `<p class="good">Good for ${esc(lower(v.bestFor))}</p>` : ''}</div></li>`).join('')}</ol></section>` : ''}
    <section class="t-ways" id="devices" tabindex="-1" hidden></section>
    <div id="deep"></div></div>`;
  const $ = (s) => main.querySelector(s), live = $('#live'), notes = $('#notes'), deep = $('#deep'), state = $('.state');

  const fits = n < 2 ? [] : t.variants.map((v, i) => picture(main.querySelectorAll('.t-all .stage')[i], v, kit.devices));
  if (n > 1) new ResizeObserver(() => requestAnimationFrame(() => fits.forEach((f) => f()))).observe($('.t-all'));

  /* ---- The chosen option ---- */
  function pick(id, jump) {
    const v = t.variants.find((x) => x.id === id) ?? t.variants[0];
    if (now !== v) {
      now = v;
      main.querySelectorAll('.t-all .card').forEach((c) => c.classList.toggle('on', c.dataset.id === v.id));
      main.querySelectorAll('[name=live]').forEach((r) => { r.checked = r.value === v.id; });
      $('#live-h').textContent = v.name;
      $('#live .link').href = `${v.path}?theme=${theme()}`;
      const width = $('[name=w]:checked')?.value ?? 'desktop';
      stage?.destroy();
      stage = createStage($('#stage'), { v, theme, width, maxHeight: small ? 0 : Math.max(420, innerHeight * 0.62) });
      if (jump || near) stage.load();
      paintNotes();
    }
    if (jump) { live.scrollIntoView({ block: 'start', behavior: 'instant' }); live.focus({ preventScroll: true }); }
  }
  function specHtml(s) {
    if (!s) return '';
    const part = (title, body) => (body ? `<div><h4>${title}</h4>${body}</div>` : '');
    const keys = (s.keyboard ?? []).map((k) => { const i = k.indexOf(':'); return i > 0 ? `<div><dt>${esc(k.slice(0, i))}</dt><dd>${esc(k.slice(i + 1).trim())}</dd></div>` : `<div><dt></dt><dd>${esc(k)}</dd></div>`; }).join('');
    return `<div class="spec">${part('What is on it', list(s.anatomy))}${part('Step by step', s.flow?.length ? `<ol>${s.flow.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>` : '')}${part('Rules', list(s.behaviour))}${part('States', list(s.states))}${part('Keyboard', keys && `<dl>${keys}</dl>`)}${part('On a phone', s.phone && `<p>${esc(s.phone)}</p>`)}${part('Accessibility', list([s.a11y ?? []].flat()))}${part('Wording', list(s.copy))}</div>`;
  }
  function paintNotes() {
    const v = now, r = tested(t, v.id), { gains, costs } = v.tradeoffs ?? {};
    const other = [...v.equivalents.map((e) => ({ ref: e.ref, form: kit.formName(e.formFactor), how: e.how })), ...(v.linkedFrom ?? []).filter((l) => l.as === 'equivalent').map((l) => ({ l, x: kit.find(l.ref) })).filter(({ x }) => x?.v).map(({ l, x }) => ({ ref: l.ref, form: x.t.name, how: x.v.idea }))];
    const name = (e) => { const x = kit.find(e.ref, t); return x ? option(x.v ? `${x.t.id}/${x.v.id}` : x.t.id) : `<a href="./?c=${esc(e.ref)}" data-piece="${esc(e.ref)}">${esc(words(e.ref))}</a>`; };
    const col = (title, body) => (body ? `<div><h3>${title}</h3>${body}</div>` : '');
    notes.innerHTML = `${v.newIdea ? `<div class="idea"><h3>The idea</h3><p>${esc(v.newIdea)}</p></div>` : ''}<div class="four">${col('Good for', v.bestFor && `<p>${esc(v.bestFor)}</p>`)}${col('Not so good when', v.avoidWhen && `<p>${esc(v.avoidWhen)}</p>`)}${col('You gain', list(gains))}${col('It costs', list(costs))}</div>
      ${r?.feel ? `<blockquote class="t-feel">${esc(r.feel)}</blockquote><p class="fine">${r.n ? `Goals reached ${r.reached} of ${r.n}. First press right ${r.first} of ${r.n}. Ease ${r.ease.toFixed(1)} of 7. ` : ''}Written by an AI agent that used it in a real browser.</p>` : ''}
      ${fold('How it behaves, in full', specHtml(v.spec))}
      ${fold('Notes for other devices', other.length ? `<ul class="same">${other.map((e) => `<li><b>${esc(e.form)}</b><span>${name(e)}${e.how ? `<br>${esc(e.how)}` : ''}</span></li>`).join('')}</ul>` : '')}
      ${v.seenIn?.length ? `<p class="fine">Seen in ${v.seenIn.map(esc).join(', ')}</p>` : ''}`;
    const st = v.states ?? []; state.hidden = st.length < 2;
    state.querySelector('select').innerHTML = st.map((s, k) => `<option value="${k ? esc(s) : ''}">${esc(words(s))}</option>`).join('');
    if (notes.querySelector('[data-piece]')) loadSpecialist().then((all) => { // the pieces have a catalogue of their own
      for (const a of notes.querySelectorAll('[data-piece]')) { const c = all.find((x) => x.id === a.dataset.piece); if (c) a.textContent = c.name; else a.replaceWith(a.textContent); }
    });
  }

  /* ---- How agents choose, the comparison and the background ---- */
  function table(head, rows, cls = '') {
    return `<table class="${cls}"><thead><tr>${head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td data-label="${esc(head[i])}">${c}</td>` : `<th scope="row">${c}</th>`)).join('')}</tr>`).join('')}</tbody></table>`;
  }
  function paintDevices() {
    const list = t.devices ?? [], box = $('#devices'); if (!list.length) return;
    box.hidden = false;
    box.innerHTML = `<h2>On other devices</h2><ol class="grid t-devices">${list.map((c) => `<li class="card plain"><div class="stage"></div><div class="cap"><h3><a href="./?c=${c.id}">${esc(ON[c.form] ?? c.form).replace(/^./, (l) => l.toUpperCase())}</a></h3><p class="kind">${esc(c.name)}</p><p class="sum">${esc(c.idea)}</p></div></li>`).join('')}</ol>`;
    const stages = box.querySelectorAll('.stage'), frames = list.map((c, i) => {
      const f = buildFrame({ viewport: c.viewport ?? kit.devices[c.form].viewport, formFactors: [c.form], form: c.form }, kit.devices[c.form]);
      if (c.preview) { const img = new Image(); img.alt = ''; img.loading = 'lazy'; img.decoding = 'async'; img.src = c.preview; img.onerror = () => img.remove(); f.screen.prepend(img); } else f.screen.insertAdjacentHTML('afterbegin', '<span class="soon"><small>Picture on its way</small></span>');
      stages[i].append(f.el); return f;
    });
    new ResizeObserver(() => requestAnimationFrame(() => frames.forEach((f, i) => f.fit(stages[i].clientWidth - 28, stages[i].clientHeight - 20, 1)))).observe(box);
    if (location.hash === '#devices') box.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
  function deepHtml() {
    const crit = t.compare?.criteria ?? [], results = t.variants.map((v) => tested(t, v.id)), any = results.some((r) => r?.n);
    const chosen = [...(t.decide ?? []).map((d) => [esc(d.if), option(d.use), esc(d.because)]), ...(t.review?.best ?? []).map((b) => [esc(b.for), option(b.option), esc(b.why)])];
    const rows = t.variants.map((v, i) => [option(v.id), ...crit.map((c, j) => esc(t.compare.rows?.[v.id]?.[j] ?? '')), ...(any ? [results[i]?.n ? `${results[i].first} of ${results[i].n}` : 'Not tested', results[i]?.n ? `${results[i].ease.toFixed(1)} of 7` : 'Not tested'] : [])]);
    const near = [...new Set([...t.usedIn, ...t.goesWith, ...(t.linkedFrom ?? [])].map((r) => kit.find(r)?.t))].filter((x) => x && x !== t).map((x) => `<a href="${toUrl({ type: x.id })}">${esc(x.name)}</a>`).join('');
    const sources = (t.sources ?? []).map((s) => { const u = safeUrl(s.url); return `<li>${u ? `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(s.title)}</a>` : esc(s.title)}${s.publisher ? `, ${esc(s.publisher)}` : ''}<p class="fine">${esc(s.howUsed)}${s.verified === false ? ' This page could not be opened to confirm it.' : ''}</p></li>`; }).join('');
    return `${chosen.length ? `<section><h2>How your agent chooses</h2>${table(['When', 'It takes', 'Because'], chosen, 'choose')}</section>` : ''}
      ${crit.length ? `<section><div class="t-bar"><h2>All ${n} compared</h2>${n > 1 ? '<button type="button" class="link" id="try-two">Put two next to each other</button>' : ''}</div>${table(['', ...crit, ...(any ? ['First press right', 'Ease in tests'] : [])], rows)}${any ? '<p class="fine">AI agents tried the same goals on every one, on a wide and a narrow screen. No people were involved.</p>' : ''}</section>` : ''}
      ${near ? `<section><h2>Often used with it</h2><p class="near">${near}</p></section>` : ''}
      <section>${fold('What usually goes wrong', list(t.pitfalls))}${fold('Small variations', list(t.smallVariations))}
      ${fold('Fixed after testing', list((t.review?.fixed ?? []).map((f) => `${f.what} ${f.fix}`)))}${fold('Sources', sources && `<ul class="sources">${sources}</ul>`)}</section>
      <p class="fine">What your agent reads: <a href="index/types/${t.id}.md">this page as text</a>.</p>`;
  }

  /* ---- Events ---- */
  main.addEventListener('click', (e) => {
    const a = e.target.closest('[data-pick]');
    if (a && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && !e.button) { e.preventDefault(); pick(a.dataset.pick, true); onPick(now.id); }
    if (e.target.closest('#try-two')) onCompare([now.id, t.variants.find((v) => v !== now).id]);
  });
  main.addEventListener('change', (e) => {
    const { name, value } = e.target;
    if (name === 'live') { pick(value); stage.load(); onPick(value); }
    else if (name === 'w') stage.set(value);
    else if (e.target.closest('.state')) { stage.setState(value); stage.load(); }
  });
  // The demo is loaded when it comes near, so the pictures are there first.
  let near = false;
  new IntersectionObserver((es, o) => { if (es.some((e) => e.isIntersecting)) { near = true; stage.load(); o.disconnect(); } }, { rootMargin: '30% 0px' }).observe(live);

  pick(start || t.variants[0].id);
  const ready = loadDetails(t).then(() => { paintNotes(); deep.innerHTML = deepHtml(); paintDevices(); full = true; }, (err) => { console.error(err); deep.innerHTML = '<p>The rest did not load. Check your connection and <a href="">reload</a>.</p>'; });
  if (start) { pick(start, true); ready.then(() => { if (scrollY && Math.abs(live.getBoundingClientRect().top) < 200) live.scrollIntoView({ block: 'start', behavior: 'instant' }); }); }

  return {
    pick, get option() { return now.id; }, get full() { return full; },
    setTheme(key) { stage?.setTheme(key); const a = $('#live .link'); a.href = a.href.replace(/theme=[\w-]+/, `theme=${key}`); },
  };
}

/** Two options next to each other, using the whole window. */
export function createCompare({ dialog, kit, theme, onChange, onClose }) {
  let t = null, pair = [], stages = [], focusSide = 0, width = 'desktop';
  const keepToast = () => { const x = document.getElementById('toast'); if (dialog.contains(x)) document.body.append(x); }; // it visits open dialogs
  function paint() {
    stages.forEach((s) => s.destroy()); keepToast();
    const narrow = innerWidth < 700; if (narrow) width = 'phone';
    dialog.innerHTML = `<div class="c-bar"><h2 id="c-h">${esc(t.name)}</h2>${narrow ? '' : widthButtons('c-width', width, ['desktop', 'phone'])}<button type="button" class="btn" data-close>${icon('close')}Close</button></div>
      <div class="c-two">${pair.map((id, i) => {
        const v = t.variants.find((x) => x.id === id), r = tested(t, id);
        return `<div class="c-side"><label><span class="vh">${i ? 'Right' : 'Left'}</span><select data-side="${i}">${t.variants.map((x) => `<option value="${x.id}"${x.id === id ? ' selected' : ''}${x.id === pair[1 - i] ? ' disabled' : ''}>${esc(x.name)}</option>`).join('')}</select></label>
          <p>${esc(v.idea)}</p><div class="c-stage"></div>
          <dl><div><dt>Good for</dt><dd>${esc(v.bestFor)}</dd></div><div><dt>Not so good when</dt><dd>${esc(v.avoidWhen)}</dd></div>${(t.compare?.criteria ?? []).map((c, j) => `<div><dt>${esc(c)}</dt><dd>${esc(t.compare.rows?.[id]?.[j] ?? '')}</dd></div>`).join('')}${r?.feel ? `<div><dt>How it feels</dt><dd>${esc(r.feel)}</dd></div>` : ''}</dl></div>`;
      }).join('')}</div>`;
    stages = [...dialog.querySelectorAll('.c-stage')].map((el, i) => { const s = createStage(el, { v: t.variants.find((x) => x.id === pair[i]), theme, width, drag: false, maxHeight: Math.max(320, innerHeight - 250) }); s.load(); return s; });
  }
  dialog.addEventListener('change', (e) => {
    if (e.target.name === 'c-width') { width = e.target.value; stages.forEach((s) => s.set(width)); }
    else if (e.target.dataset.side) { const next = [...pair]; focusSide = e.target.dataset.side; next[+focusSide] = e.target.value; onChange(next); }
  });
  dialog.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) onClose(); });
  dialog.addEventListener('cancel', (e) => { if (e.target === dialog) { e.preventDefault(); onClose(); } });
  dialog.addEventListener('close', () => { if (t) onClose(); }); // a second Escape can skip "cancel"
  return {
    async show(type, ids) { const mine = t = type; pair = ids; try { await loadDetails(type); } catch { onClose(); return; } if (t !== mine) return; paint(); if (!dialog.open) { dialog.showModal(); document.documentElement.classList.add('locked'); } dialog.querySelector(`[data-side="${focusSide}"]`)?.focus(); focusSide = 0; },
    hide() { if (!t) return; t = null; stages.forEach((s) => s.destroy()); stages = []; document.documentElement.classList.remove('locked'); if (dialog.open) dialog.close(); keepToast(); dialog.replaceChildren(); },
    setTheme(key) { stages.forEach((s) => s.setTheme(key)); },
    get open() { return !!t; },
  };
}
