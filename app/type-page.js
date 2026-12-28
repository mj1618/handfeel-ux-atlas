// The page for one type: every option at a glance, how to choose, the comparison, then each option in full.
import { createStage, widthButtons } from './stage.js';
import { loadDetails, loadSpecialist, tested, toUrl, SITE } from './webdata.js';
import { deviceIcon, icon } from './icons.js';
import { esc, safeUrl, copyText, usedBy } from './util.js';

const VERDICT = { 'ship-with-caveats': 'Works, with limits', 'needs-work': 'Needs work' };
const list = (items, cls = '') => (items?.length ? `<ul class="dash ${cls}">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : '');
const words = (key) => key.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());
const fold = (title, body, open) => (body ? `<details class="fold"${open ? ' open' : ''}><summary>${title}</summary><div>${body}</div></details>` : '');
// Enough columns to see every option without scrolling, never so many that a picture says nothing.
const columns = (n) => (n <= 4 ? n : n <= 6 ? 3 : n <= 8 ? 4 : 5);

/** What gets pasted to an agent. The page it points to has every option, when to use each, and exact behaviour. */
export function agentPrompt(t, v) {
  return [
    v ? `Build this in my project: ${t.name}, done the "${v.name}" way.` : `I need this in my project: ${t.name}.`,
    '', `Read this first. It is one page with every way to do it, when each is right, and how each behaves:`, `${SITE}/index/types/${t.id}.md`, '',
    v ? `The option I want is "${v.id}": ${v.idea}` : 'Pick the option that suits my case with its "how to choose" lines. Tell me which one and why, in a sentence or two, before you build.',
    '', 'Rebuild the experience in my own stack, with my components and design tokens. Do not copy the demo code.',
    'Keep the flow, the order of information, every state, the keyboard and focus behaviour, and what it does on a phone.',
    v ? `To see it working: ${SITE}/${toUrl({ type: t.id, option: v.id }).slice(2)}` : '',
  ].join('\n').trim();
}

export function createTypePage({ main, kit, type: t, thumbs, theme, onSpy, onCompare }) {
  const small = innerWidth < 640, phoneFirst = small && t.variants.some((v) => v.width === 'full');
  let gone = false, picked = [];
  const stages = new Map(), at = (id) => `${t.id}/${id}`, link = (v) => toUrl({ type: v.type.id, option: v.id });
  const option = (ref) => { const x = kit.find(ref, t); return x?.v ? `<a href="${link(x.v)}">${esc(x.v.name)}</a>` : x ? `<a href="${toUrl({ type: x.t.id })}">${esc(x.t.name)}</a>` : esc(words(String(ref))); };
  const n = t.variants.length;

  main.innerHTML = `<div class="page type">
    <p class="crumbs"><a href="${toUrl({ section: t.section })}">${esc(t.sectionName)}</a>${usedBy(t) ? `<span>${usedBy(t)}</span>` : ''}${t.tested ? '' : '<span>Not tested yet</span>'}</p>
    <div class="t-head"><div><h1 tabindex="-1">${esc(t.name)}</h1><p class="lead">${esc(t.job ?? t.summary)}</p></div>
      <button type="button" class="ui-btn ui-btn--primary ui-btn--lg" data-copy="">${icon('copy')}Copy for my agent</button></div>
    <section class="t-all" aria-labelledby="all-h">
      <div class="t-bar"><h2 id="all-h">${n} way${n === 1 ? '' : 's'} to do it</h2>
        <fieldset class="seg" id="pic-as"><legend class="vh">Pictures</legend>${[['', 'desktop', 'Desktop'], ['phone', 'phone', 'Phone']].map(([k, d, l]) => `<label><input class="vh" type="radio" name="pic-as" value="${k}"${!!k === phoneFirst ? ' checked' : ''}>${deviceIcon(d)}<span>${l}</span></label>`).join('')}</fieldset>
        ${n > 1 ? '<button type="button" class="ui-btn ui-btn--lg" id="try-two">Try two side by side</button>' : ''}</div>
      <ol class="choices${phoneFirst ? ' phones' : ''}" style="--cols:${columns(n)}">${t.variants.map((v) => `<li>
        <div class="thumb" data-thumb="${at(v.id)}"${phoneFirst ? ' data-as="phone"' : ''}></div>
        <h3><a href="${link(v)}">${esc(v.name)}</a></h3><p>${esc(v.idea)}</p>
        ${n > 2 ? `<label class="pick"><input type="checkbox" value="${v.id}"><span>Compare</span></label>` : ''}</li>`).join('')}</ol>
    </section>
    <div id="deep"></div></div>`;

  /* ---- Choosing ---- */
  function chooseHtml() {
    const rows = (t.decide ?? []).map((d) => `<li><span class="if">${esc(d.if)}</span><span class="use">${option(d.use)}</span><span class="why">${esc(d.because)}</span></li>`).join('');
    const best = (t.review?.best ?? []).map((b) => `<li><span class="if">${esc(b.for)}</span><span class="use">${option(b.option)}</span><span class="why">${esc(b.why)}</span></li>`).join('');
    return `${rows ? `<section class="t-choose"><h2>How to choose</h2><p class="cols" aria-hidden="true"><span>If</span><span>Use</span><span>Because</span></p><ul>${rows}</ul></section>` : ''}
      ${best ? `<section class="t-choose"><h2>What the tests showed</h2><ul>${best}</ul></section>` : ''}`;
  }
  function tableHtml() {
    const crit = t.compare?.criteria ?? []; if (!crit.length) return '';
    const results = t.variants.map((v) => tested(t, v.id)), any = results.some((r) => r?.n);
    const cell = (label, body) => `<td data-label="${esc(label)}">${body}</td>`;
    return `<section class="t-compare"><h2>Compared</h2><table><thead><tr><th scope="col">Option</th>${crit.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}${any ? '<th scope="col" class="num">First press right</th><th scope="col" class="num">Ease in tests</th>' : ''}</tr></thead>
      <tbody>${t.variants.map((v, i) => { const r = results[i]; return `<tr><th scope="row"><a href="${link(v)}">${esc(v.name)}</a></th>${crit.map((c, j) => cell(c, esc(t.compare.rows?.[v.id]?.[j] ?? ''))).join('')}${any ? `${cell('First press right', r?.n ? `${r.first} of ${r.n}` : 'Not tested').replace('<td', '<td class="num"')}${cell('Ease in tests', r?.n ? `${r.ease.toFixed(1)} of 7` : 'Not tested').replace('<td', '<td class="num"')}` : ''}</tr>`; }).join('')}</tbody></table>
      ${any ? `<p class="fine">AI agents tried the same ${t.review.goals.length} goals on every option, on a wide and a narrow screen, in a real browser engine. No people were involved.</p>` : ''}</section>`;
  }

  /* ---- One option ---- */
  function linksHtml(v) {
    const same = [...v.equivalents.map((e) => ({ ...e, x: kit.find(e.ref, t), form: kit.formName(e.formFactor) })),
      ...v.from.filter((f) => !v.equivalents.some((e) => kit.find(e.ref, t)?.v === f.v)).map((f) => ({ x: { t: f.v.type, v: f.v }, form: 'Related', how: f.v.idea }))];
    const tile = (e) => {
      const name = e.x?.v ? option(`${e.x.t.id}/${e.x.v.id}`) : e.x ? option(e.x.t.id) : e.ref ? `<a href="specialist.html?c=${esc(e.ref)}" data-piece="${esc(e.ref)}">${esc(words(e.ref))}</a>` : '';
      const pic = e.x?.v ? `<div class="thumb" data-thumb="${e.x.t.id}/${e.x.v.id}"${e.formFactor === 'phone' ? ' data-as="phone"' : ''}></div>` : `<div class="thumb blank" data-pic="${esc(e.x ? '' : e.ref)}">${deviceIcon(e.formFactor in kit.devices ? e.formFactor : 'desktop')}</div>`;
      return `<li>${pic}<p class="form">${esc(e.form)}</p>${name ? `<h4>${name}</h4>` : ''}<p>${esc(e.how)}</p></li>`;
    };
    const alt = v.alternatives.map((r) => ({ r, x: kit.find(r, t) }));
    return `${same.length ? `<div class="same"><h3>The same on other devices</h3><ul>${same.map(tile).join('')}</ul></div>` : ''}
      ${alt.length ? `<p class="alts"><strong>Look at these too</strong> ${alt.map(({ r, x }) => `<span>${option(r)}${x && x.t !== t && x.v ? ` in ${esc(x.t.name)}` : ''}</span>`).join('')}</p>` : ''}`;
  }
  function specHtml(v) {
    const s = v.spec; if (!s) return '';
    const part = (title, body) => (body ? `<div><h4>${title}</h4>${body}</div>` : '');
    const keys = (s.keyboard ?? []).map((k) => { const i = k.indexOf(':'); return i > 0 ? `<div><dt>${esc(k.slice(0, i))}</dt><dd>${esc(k.slice(i + 1).trim())}</dd></div>` : `<div><dt></dt><dd>${esc(k)}</dd></div>`; }).join('');
    const steps = s.flow?.length ? `<ol>${s.flow.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>` : '';
    return fold('Full UX spec', `<div class="spec">${part('What is on it', list(s.anatomy))}${part('Step by step', steps)}${part('Rules', list(s.behaviour))}${part('States', list(s.states))}${part('Keyboard', keys && `<dl>${keys}</dl>`)}${part('On a phone', s.phone && `<p>${esc(s.phone)}</p>`)}${part('Accessibility', list([s.a11y ?? []].flat()))}${part('Wording', list(s.copy))}</div>`);
  }
  function feelHtml(v) {
    const r = tested(t, v.id);
    if (!r) return '<div class="feel"><h3>How it feels</h3><p class="fine">Not tested yet.</p></div>';
    const facts = r.n ? [`Goals reached <b>${r.reached} of ${r.n}</b>`, `First press right <b>${r.first} of ${r.n}</b>`, `Ease <b>${r.ease.toFixed(1)} of 7</b>`] : [];
    return `<div class="feel"><h3>How it feels</h3><blockquote>${esc(r.feel)}</blockquote>
      <ul class="facts">${facts.map((f) => `<li>${f}</li>`).join('')}</ul>
      <div class="two"><div><h4>Easy</h4>${list(r.easy)}</div><div><h4>Hard</h4>${list(r.hard)}</div></div>
      ${r.openIssues?.length ? `<h4>Still open</h4>${list(r.openIssues)}` : ''}</div>`;
  }
  function optionHtml(v, i) {
    const r = tested(t, v.id), note = VERDICT[r?.verdict];
    return `<section class="option" id="opt-${v.id}" data-id="${v.id}" aria-labelledby="o-${v.id}" tabindex="-1">
      <div class="o-head"><div><h2 id="o-${v.id}">${esc(v.name)}${note ? `<span class="tag ${r.verdict}">${note}</span>` : ''}</h2><p>${esc(v.idea)}</p></div>
        <button type="button" class="ui-btn" data-copy="${v.id}">${icon('copy')}Copy for my agent</button></div>
      <div class="o-tools">${widthButtons(`w-${v.id}`, innerWidth < 700 ? 'phone' : 'desktop')}<span class="px"></span>
        ${v.states.length > 1 ? `<label class="state">Show <span class="ui-select ui-select--sm"><select data-state="${v.id}">${v.states.map((s, k) => `<option value="${k ? s : ''}">${esc(words(s))}</option>`).join('')}</select></span></label>` : ''}
        <a class="link" href="${esc(v.path)}?theme=${theme()}" target="_blank" rel="noopener" data-alone>${icon('out')}Open alone</a></div>
      <div class="o-stage" data-stage="${v.id}"></div>
      <div class="o-notes">
        <div><h3>Best for</h3><p>${esc(v.bestFor)}</p>${v.tradeoffs?.gains?.length ? `<h3>You gain</h3>${list(v.tradeoffs.gains, 'plus')}` : ''}</div>
        <div><h3>Avoid when</h3><p>${esc(v.avoidWhen)}</p>${v.tradeoffs?.costs?.length ? `<h3>It costs</h3>${list(v.tradeoffs.costs, 'minus')}` : ''}</div>
        ${feelHtml(v)}
      </div>
      ${specHtml(v)}
      ${linksHtml(v)}
      ${v.seenIn?.length ? `<p class="fine">Seen in ${v.seenIn.map(esc).join(', ')}</p>` : ''}
    </section>`;
  }

  /* ---- The rest of the type ---- */
  function restHtml() {
    const chips = (set) => [...set].map((x) => `<li><a href="${toUrl({ type: x.id })}">${esc(x.name)}</a></li>`).join('');
    const parts = kit.screens.get(t);
    const row = (title, set) => (set?.size ? `<div><h3>${title}</h3><ul class="links">${chips(set)}</ul></div>` : '');
    const links = row('Made of', parts) + row('Goes with', t.near) + row('Used in', t.screens);
    const sources = (t.sources ?? []).map((s) => { const u = safeUrl(s.url); return `<li><p>${u ? `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(s.title)}</a>` : esc(s.title)}${s.publisher ? `, ${esc(s.publisher)}` : ''}</p><p class="fine">${esc(s.howUsed)}${s.verified === false ? ' This page could not be opened to confirm it.' : ''}</p></li>`; }).join('');
    const fixed = (t.review?.fixed ?? []).map((f) => `<li>${esc(f.what)}<span class="fine"> ${esc(f.fix)}</span></li>`).join('');
    return `${links ? `<section class="t-links">${links}</section>` : ''}
      ${fold('What usually goes wrong', list(t.pitfalls), true)}
      ${fold('Small variations, not worth an option', list(t.smallVariations))}
      ${fixed ? fold('Found and fixed in testing', `<ul class="dash">${fixed}</ul>`) : ''}
      ${sources ? fold('Sources', `<ul class="sources">${sources}</ul>`) : ''}
      <p class="fine t-foot">The same page as text, for an agent: <a href="index/types/${t.id}.md">index/types/${t.id}.md</a>${t.aka.length ? `. Also called ${t.aka.map(esc).join(', ')}` : ''}.</p>`;
  }

  /* ---- Putting it on the page ---- */
  const deep = main.querySelector('#deep');
  const loader = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { stages.get(e.target.dataset.stage)?.load(); loader.unobserve(e.target); } }), { rootMargin: '40% 0px' });
  let seen = '';
  function spy() {
    const line = innerHeight * 0.4; let now = '';
    for (const el of deep.querySelectorAll('.option')) if (el.getBoundingClientRect().top <= line) now = el.dataset.id;
    if (now !== seen) { seen = now; onSpy(now); }
  }
  addEventListener('scroll', spy, { passive: true });

  function fillDeep() {
    deep.innerHTML = `${chooseHtml()}${tableHtml()}<div class="options">${t.variants.map(optionHtml).join('')}</div>${restHtml()}`;
    for (const el of deep.querySelectorAll('[data-stage]')) {
      const v = t.variants.find((x) => x.id === el.dataset.stage), px = el.parentNode.querySelector('.px');
      stages.set(v.id, createStage(el, { v, theme, drag: innerWidth >= 640, width: innerWidth < 700 ? 'phone' : 'desktop', onWidth: (w, s, mode) => {
        px.textContent = `${w} px${s < 0.995 ? `, shown at ${Math.round(s * 100)}%` : ''}`;
        el.parentNode.querySelectorAll('.seg input').forEach((r) => { r.checked = r.value === mode; });
      } }));
      loader.observe(el);
    }
    thumbs.add(deep);
    if (t.variants.some((v) => v.equivalents.some((e) => e.ref && !kit.find(e.ref, t)))) nameSpecialist();
  }
  /** Equivalents may live in the other library, which has its own catalogue. */
  async function nameSpecialist() {
    const all = new Map((await loadSpecialist()).map((c) => [c.id, c])); if (gone) return;
    for (const a of deep.querySelectorAll('[data-piece]')) {
      const c = all.get(a.dataset.piece);
      if (!c) { a.replaceWith(a.textContent); continue; }
      a.textContent = c.name;
      const box = a.closest('li').querySelector('[data-pic]'), img = new Image();
      img.alt = ''; img.onload = () => box.replaceChildren(img); img.src = `${c.path}/preview.jpg`;
    }
  }

  const compare = () => { const [a = t.variants[0].id, b = t.variants.find((v) => v.id !== a).id] = picked; onCompare([a, b]); };
  const onClick = (e) => {
    const copy = e.target.closest('[data-copy]');
    if (copy) { const v = t.variants.find((x) => x.id === copy.dataset.copy); copyText(agentPrompt(t, v), 'Copied. Paste it to your agent.'); }
    if (e.target.closest('#try-two')) compare();
  };
  const onChange = (e) => {
    const el = e.target;
    if (el.name === 'pic-as') { const box = main.querySelector('.choices'); box.classList.toggle('phones', !!el.value); thumbs.remove(box); box.querySelectorAll('[data-thumb]').forEach((b) => { if (el.value) b.dataset.as = 'phone'; else delete b.dataset.as; }); thumbs.add(box); }
    else if (el.name?.startsWith('w-')) stages.get(el.name.slice(2)).set(el.value);
    else if (el.dataset.state !== undefined) { stages.get(el.dataset.state).setState(el.value); stages.get(el.dataset.state).load(); }
    else if (el.closest('.pick')) { // the second tick opens the pair
      picked = el.checked ? [...picked, el.value] : picked.filter((x) => x !== el.value);
      if (picked.length === 2) compare();
    }
  };
  main.addEventListener('click', onClick); main.addEventListener('change', onChange);

  thumbs.add(main);
  const ready = loadDetails(t).then(() => { if (!gone) fillDeep(); }, (err) => { console.error(err); if (!gone) deep.innerHTML = '<p class="lead">The details did not load. Check your connection and <a href="">reload</a>.</p>'; });

  return {
    /** Jumps to an option. The DOM id has a prefix, because an option may be called "menu". Frames above it already have their final desktop height, so the target does not drift. */
    async go(id) { await ready; if (gone) return; const el = document.getElementById(`opt-${id}`); if (!el) return; el.scrollIntoView({ block: 'start', behavior: 'instant' }); el.focus({ preventScroll: true }); spy(); },
    unpick() { picked = []; main.querySelectorAll('.pick input').forEach((i) => { i.checked = false; }); },
    setTheme(key) { for (const s of stages.values()) s.setTheme(key); main.querySelectorAll('[data-alone]').forEach((a) => { a.href = a.href.replace(/theme=[\w-]+/, `theme=${key}`); }); },
    destroy() { gone = true; loader.disconnect(); removeEventListener('scroll', spy); main.removeEventListener('click', onClick); main.removeEventListener('change', onChange); for (const s of stages.values()) s.destroy(); },
  };
}

/** Two options next to each other, using the whole window. */
export function createCompare({ dialog, kit, theme, onChange, onClose }) {
  let t = null, pair = [], stages = [], focusSide = 0, width = 'desktop';
  const keepToast = () => { const x = document.getElementById('toast'); if (dialog.contains(x)) document.body.append(x); }; // it visits open dialogs
  function paint() {
    stages.forEach((s) => s.destroy()); keepToast();
    const narrow = innerWidth < 700; if (narrow) width = 'phone';
    dialog.innerHTML = `<div class="c-bar"><h2 id="c-h">${esc(t.name)}</h2>${widthButtons('c-width', width, narrow ? ['phone'] : ['phone', 'desktop'])}<button type="button" class="ui-btn" data-close>${icon('close')}Close</button></div>
      <div class="c-two">${pair.map((id, i) => {
        const v = t.variants.find((x) => x.id === id), r = tested(t, id);
        return `<div class="c-side"><label><span class="vh">${i ? 'Right' : 'Left'} option</span><span class="ui-select"><select data-side="${i}">${t.variants.map((x) => `<option value="${x.id}"${x.id === id ? ' selected' : ''}${x.id === pair[1 - i] ? ' disabled' : ''}>${esc(x.name)}</option>`).join('')}</select></span></label>
          <p>${esc(v.idea)}</p><div class="c-stage"></div>
          <dl><div><dt>Best for</dt><dd>${esc(v.bestFor)}</dd></div><div><dt>Avoid when</dt><dd>${esc(v.avoidWhen)}</dd></div>${(t.compare?.criteria ?? []).map((c, j) => `<div><dt>${esc(c)}</dt><dd>${esc(t.compare.rows?.[id]?.[j] ?? '')}</dd></div>`).join('')}${r?.feel ? `<div><dt>How it feels</dt><dd>${esc(r.feel)}</dd></div>` : ''}</dl>
          <button type="button" class="ui-btn" data-copy="${id}">${icon('copy')}Copy for my agent</button></div>`;
      }).join('')}</div>`;
    stages = [...dialog.querySelectorAll('.c-stage')].map((el, i) => { const s = createStage(el, { v: t.variants.find((x) => x.id === pair[i]), theme, width, drag: false, maxHeight: Math.max(320, innerHeight - 250) }); s.load(); return s; });
  }
  dialog.addEventListener('change', (e) => {
    if (e.target.name === 'c-width') { width = e.target.value; stages.forEach((s) => s.set(width)); }
    else if (e.target.dataset.side) { const next = [...pair]; next[+e.target.dataset.side] = e.target.value; const side = e.target.dataset.side; focusSide = side; onChange(next); }
  });
  dialog.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) onClose();
    const c = e.target.closest('[data-copy]'); if (c) copyText(agentPrompt(t, t.variants.find((x) => x.id === c.dataset.copy)), 'Copied. Paste it to your agent.');
  });
  dialog.addEventListener('cancel', (e) => { if (e.target === dialog) { e.preventDefault(); onClose(); } });
  dialog.addEventListener('close', () => { if (t) onClose(); }); // a second Escape can skip "cancel"
  return {
    async show(type, ids) { const mine = t = type; pair = ids; try { await loadDetails(type); } catch { onClose(); return; } if (t !== mine) return; paint(); if (!dialog.open) { dialog.showModal(); document.documentElement.classList.add('locked'); } dialog.querySelector(`[data-side="${focusSide}"]`)?.focus(); focusSide = 0; },
    hide() { if (!t) return; t = null; stages.forEach((s) => s.destroy()); stages = []; document.documentElement.classList.remove('locked'); if (dialog.open) dialog.close(); keepToast(); dialog.replaceChildren(); },
    setTheme(key) { stages.forEach((s) => s.setTheme(key)); },
    get open() { return !!t; },
  };
}
