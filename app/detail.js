// The detail view: one component at full size, its hardware, and everything known about it.
import { buildFrame } from './frames.js';
import { deviceGlyph, icon } from './icons.js';
import { RAW, REPO } from './data.js';
import { agentPrompt } from './prompt.js';
import { esc, byUse, usedBy, safeUrl, toast, copyText as copy } from './util.js';

/** Six threads, one per quality, longer is better. */
export function fringe(review, data) {
  const keys = Object.keys(data.taxonomy.scores ?? {}), values = keys.every((k) => k in review.scores) ? keys.map((k) => review.scores[k]) : Object.values(review.scores);
  return `<svg class="fringe" viewBox="0 0 30 26" aria-hidden="true" focusable="false">${values.map((v, i) => `<path d="M${2.5 + i * 5} 0v${(v || 0) * 4.7}"/>`).join('')}</svg>`;
}

const list = (items) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
const VERDICT = { ship: 'Ready to use', 'ship-with-caveats': 'Ready, with caveats', 'needs-work': 'Needs work' };

/** Options in the web index that name a piece as their equivalent on another device. */
let web;
const webLinks = async (id) => {
  web ??= fetch('index/webkit.json').then((r) => (r.ok ? r.json() : {})).catch(() => ({}));
  return ((await web).sections ?? []).flatMap((s) => s.types.flatMap((t) => t.variants.filter((v) => v.equivalents?.some((e) => e.ref === id)).map((v) => ({ t, v }))));
};

export function createDetail({ dialog, data, themes, list: siblings, go, close }) {
  let item = null, as = null, frame = null, iframe = null, fitMode = true, stage = null, token = 0;
  const post = (msg) => iframe?.contentWindow?.postMessage(msg, location.origin === 'null' ? '*' : location.origin);
  const send = (control, value, phase) => post({ type: 'hf:input', control, value, ...(phase && { phase }) });

  /* ---- Which hardware does this piece answer to? ---- */
  function hardware(c) {
    const device = data.devices[c.form], has = (k) => c.interactions.includes(k), out = [];
    if (has('dpad') || (c.form === 'tv' && !has('gamepad'))) out.push('dpad');
    if (has('gamepad')) { if (!out.includes('dpad')) out.push('dpad'); out.push('gamepad'); }
    if (has('crown') || (device.hardware.includes('crown') && has('rotate'))) out.push('crown');
    if (has('voice')) out.push('voice');
    return out;
  }
  const key = (control, value, label, face = '', cls = '') => `<button type="button" class="hk ${cls}" data-control="${control}" data-value="${value}" aria-label="${label}">${face || label}</button>`;
  function hardwareHtml(c) {
    const device = data.devices[c.form], parts = [];
    for (const h of hardware(c)) {
      if (h === 'dpad') parts.push(`<div class="hw dpad" role="group" aria-label="${device.dpadLabel ?? 'D-pad'}"><div class="cross">${key('dpad', 'up', 'Up', icon('up'), 'u')}${key('dpad', 'left', 'Left', icon('prev'), 'l')}${key('dpad', 'enter', 'Select', 'OK', 'o')}${key('dpad', 'right', 'Right', icon('next'), 'r')}${key('dpad', 'down', 'Down', icon('down'), 'd')}</div>${hardware(c).includes('gamepad') ? '' : key('dpad', 'back', 'Back', '', 'back')}</div>`);
      if (h === 'gamepad') parts.push(`<div class="hw pad" role="group" aria-label="Gamepad"><div class="shoulders">${key('button', 'l', 'Left shoulder', 'L')}${key('button', 'r', 'Right shoulder', 'R')}</div><div class="face">${key('button', 'y', 'Y', '', 'u')}${key('button', 'x', 'X', '', 'l')}${key('button', 'b', 'B', '', 'r')}${key('button', 'a', 'A', '', 'd')}</div></div>`);
      if (h === 'crown') { const name = device.crownLabel ?? 'Crown'; parts.push(`<div class="hw crown" role="group" aria-label="${name}">${key('crown', 'up', `${name} up`, icon('up'))}<div class="knurl" title="Drag or scroll to turn"></div>${key('crown', 'down', `${name} down`, icon('down'))}<span class="hw-name">${name}</span></div>`); }
      if (h === 'voice') parts.push(`<form class="hw voice"><label for="d-say">${icon('mic')}Say</label><input id="d-say" name="say" autocomplete="off" maxlength="200" placeholder="${esc(phrases(c)[0] ?? 'Type what you would say')}"><button class="btn">Speak</button>${phrases(c).length ? `<div class="says">${phrases(c).map((p) => `<button type="button" data-say="${esc(p)}">${esc(p)}</button>`).join('')}</div>` : ''}</form>`);
    }
    return parts.join('');
  }
  /** Example phrases, taken from the component's own list of controls. */
  function phrases(c) {
    const out = [];
    for (const x of c.controls ?? []) if (/say|voice|speak|mic/i.test(x.input)) for (const m of `${x.input} ${x.does}`.matchAll(/["“']([^"”']{2,48})["”'](?![a-z])/g)) out.push(m[1]);
    return [...new Set(out)].slice(0, 4);
  }

  /* ---- Report ---- */
  function feelHtml(c) {
    const r = c.review;
    if (!r) return '<section class="d-feel"><p class="d-quote untested">No tester has written this one up yet.</p><p class="fine">Testing is done by AI agents in real browser engines. This piece is still waiting for its turn.</p></section>';
    const rows = Object.entries(r.scores).map(([k, v]) => `<div title="${esc(data.hint('scores', k))}"><dt>${data.label('scores', k)}</dt><dd><span class="thread" style="--v:${v}" aria-hidden="true"></span><span>${v}<span class="vh"> out of 5</span></span></dd></div>`).join('');
    return `<section class="d-feel"><h3 class="vh">How it feels</h3>
      <blockquote class="d-quote">${esc(r.feel)}</blockquote>
      <div class="d-scores"><p class="d-total"><b>${r.score?.toFixed(1) ?? ''}</b><span>${VERDICT[r.verdict] ?? ''}</span></p><dl>${rows}</dl></div>
      <div class="d-blind">${blindHtml(r.blind)}</div>
      <div class="pair"><div><h4>Easy</h4>${list(r.easy)}</div><div><h4>Hard</h4>${list(r.hard)}</div></div>
      <p class="fine">Reported by an AI tester in a real browser engine, not a person${r.tester ? `. Playing: ${esc(r.tester)}` : ''}.</p></section>`;
  }
  /** First use from screenshots alone. The catalogue may not carry it, so the full review can fill it in later. */
  function blindHtml(b) {
    if (!b?.goals?.length) return '';
    const of = b.goals.length, n = (k) => b.goals.filter((g) => g[k]).length;
    const facts = [`First press right <b>${n('firstPressRight')} of ${of}</b>`, b.meanEase != null && `Ease <b>${Number(b.meanEase).toFixed(1)} of 7</b>`, `Goals reached <b>${n('reached')} of ${of}</b>`].filter(Boolean);
    return `<h4>First use, seeing only the screen</h4><ul>${facts.map((f) => `<li>${f}</li>`).join('')}</ul>`;
  }
  const blindGoals = (b) => (b?.goals?.length ? `<h4>First use, seeing only the screen</h4><ul class="found">${b.goals.map((g) => `<li class="${g.reached ? 'fixed' : 'open'}"><p>${esc(g.goal)}</p><p class="fix">${g.reached ? `${icon('tick')}Got there in ${g.presses} press${g.presses === 1 ? '' : 'es'}` : 'Did not get there'}${g.wrongTurns ? `, ${g.wrongTurns} wrong turn${g.wrongTurns === 1 ? '' : 's'}` : ''}. Ease ${g.ease} of 7${g.stoppedBy ? `. Slowed by: ${esc(g.stoppedBy)}` : ''}</p></li>`).join('')}</ul>` : '');
  const section = (title, body, open) => (body ? `<details class="d-more"${open ? ' open' : ''}><summary>${title}</summary><div>${body}</div></details>` : '');
  const para = (s) => (s ? `<p>${esc(s)}</p>` : '');

  function sourcesHtml(c) {
    return (c.sources ?? []).map((s) => {
      const url = safeUrl(s.url), host = url ? new URL(url).hostname.replace(/^www\./, '') : '';
      return `<div class="source"><p class="s-title">${url ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(s.title || host)}${icon('out')}</a>` : esc(s.title)}</p>
        <p class="s-from">${[s.product, s.publisher !== s.product && s.publisher, host].filter(Boolean).map(esc).join(', ')}</p>${para(s.howUsed)}
        ${s.verified === false ? '<p class="fine">This page could not be opened to confirm it.</p>' : s.accessed ? `<p class="fine">Opened ${esc(s.accessed)}</p>` : ''}</div>`;
    }).join('');
  }
  const testedHtml = (c, full) => {
    const r = c.review, m = r.measured ?? {};
    const facts = [m.minTargetPx != null && `Smallest target ${m.minTargetPx} px`, m.minContrast != null && `Lowest text contrast ${m.minContrast}:1`, m.keyboardOnly != null && (m.keyboardOnly ? 'Works with a keyboard alone' : 'Not usable with a keyboard alone'), m.consoleErrors != null && `${m.consoleErrors} console errors`].filter(Boolean);
    const rounds = (full?.rounds ?? []).map((round) => `<h4>Round ${round.round}<span>${esc([round.tester, round.date].filter(Boolean).join(', '))}</span></h4>${round.findings?.length ? `<ul class="found">${round.findings.map((f) => `<li class="${f.fixed ? 'fixed' : 'open'}"><p>${esc(f.what)}<span class="sev">${esc(f.severity)}</span></p>${f.fixed ? `<p class="fix">${icon('tick')}${esc(f.fix || 'Fixed')}</p>` : '<p class="fix">Still open</p>'}</li>`).join('')}</ul>` : '<p>Nothing to fix.</p>'}`).join('');
    const tasks = (full?.final?.tasks ?? []).map((t) => `<li class="${t.completed ? 'fixed' : 'open'}"><p>${esc(t.task)}</p><p class="fix">${t.completed ? `${icon('tick')}Done${t.steps ? ` in ${t.steps} step${t.steps === 1 ? '' : 's'}` : ''}` : 'Not completed'}${t.note ? `. ${esc(t.note)}` : ''}</p></li>`).join('');
    return `${rounds}${tasks ? `<h4>Final run<span>${esc([full.final.tester, full.final.date].filter(Boolean).join(', '))}</span></h4><ul class="found">${tasks}</ul>` : ''}${blindGoals(full?.final?.blind)}
      ${r.openIssues?.length ? `<h4>Known issues</h4>${list(r.openIssues)}` : ''}${facts.length ? `<h4>Measured</h4>${list(facts)}` : ''}
      ${full ? '' : `<p class="fine">${r.findings} problem${r.findings === 1 ? '' : 's'} found over ${r.rounds} round${r.rounds === 1 ? '' : 's'}, ${r.fixed} fixed.</p>`}`;
  };

  function prompt(c) {
    const r = c.review;
    return [`Build a "${c.name}" for me, based on handfeel-ui-library.`, '',
      c.summary, '',
      `Metadata: ${RAW}/${c.path}/component.json`, `Working demo: ${RAW}/${c.path}/index.html`, c.reviewFile && `User test: ${RAW}/${c.reviewFile}`,
      `(In a checkout of ${REPO} these are under ${c.path}/)`, '',
      'Read all of them first. The part to lift is between the handfeel:component:start and handfeel:component:end comments in index.html.',
      'Its colours, radii and timings are CSS custom properties defined in kit/tokens.css: map them to my design tokens, and replace the sample content with mine.',
      'Keep the keyboard, touch and reduced-motion behaviour.',
      c.portingNotes && `If this is not a web project: ${c.portingNotes}`,
      r?.easy?.length && `\nTesters found these easy, so do not lose them:\n${r.easy.map((x) => `- ${x}`).join('\n')}`,
      r?.hard?.length && `\nTesters found these hard, so improve them if you can:\n${r.hard.map((x) => `- ${x}`).join('\n')}`,
      c.whenNotToUse?.length && `\nTell me if my case is one of these, because it is the wrong component then:\n${c.whenNotToUse.map((x) => `- ${x}`).join('\n')}`,
    ].filter((l) => l !== false && l != null && l !== undefined).join('\n');
  }

  /** An option of a web type. The longer notes are in a file per type, so they arrive a moment later. */
  const notes = new Map();
  const loadNotes = (id) => { if (!notes.has(id)) notes.set(id, fetch(`index/types/${id}.json`).then((r) => (r.ok ? r.json() : null)).catch(() => { notes.delete(id); return null; })); return notes.get(id); };
  function webHtml(c) {
    const others = data.items.filter((x) => x.web === c.web && x !== c);
    return `<p class="d-kind"><span><a href="web.html?type=${c.web.id}">${esc(c.web.name)}, ${c.nth} of ${c.of}</a></span>${c.tested ? '' : '<span>Not tested yet</span>'}</p>
      <h2 id="d-name" tabindex="-1">${esc(c.name)}</h2>
      <p class="d-sum">${esc(c.summary)}</p>
      <div class="pair use"><div><h4>Good for</h4><p>${esc(c.option.bestFor ?? '')}</p></div><div><h4>Not so good when</h4><p data-note="avoid"></p></div></div>
      <div class="pair use" data-note="trade" hidden></div>
      ${others.length ? `<section><h3>Other ways to do it</h3><p class="related">${others.map((o) => `<a href="?c=${o.id}" data-c="1">${esc(o.name)}</a>`).join('')}</p><p class="d-all"><a class="btn" href="web.html?type=${c.web.id}">Compare all ${c.of}</a></p></section>` : ''}
      <div data-note="more"></div>
      ${c.option.seenIn?.length ? `<p class="fine">Seen in ${c.option.seenIn.map(esc).join(', ')}</p>` : ''}`;
  }
  function fillNotes(c, full) {
    const v = full?.variants?.find((x) => x.id === c.option.id); if (!v) return;
    const at = (k) => dialog.querySelector(`[data-note=${k}]`), { gains = [], costs = [] } = v.tradeoffs ?? {};
    at('avoid').textContent = v.avoidWhen ?? '';
    if (gains.length || costs.length) { at('trade').innerHTML = `<div><h4>You gain</h4>${list(gains)}</div><div><h4>It costs</h4>${list(costs)}</div>`; at('trade').hidden = false; }
    at('more').innerHTML = section('How it behaves', Object.entries(v.spec ?? {}).map(([k, x]) => `<h4>${esc(k.replace(/([A-Z])/g, ' $1').replace(/^./, (l) => l.toUpperCase()))}</h4>${Array.isArray(x) ? list(x.map((y) => (typeof y === 'string' ? y : Object.values(y).join(': ')))) : para(typeof x === 'string' ? x : JSON.stringify(x))}`).join(''));
  }
  const VIEWS = [['desktop', 1200], ['tablet', 768], ['phone', 390]];
  function look(k) { // the same demo on another device
    const w = VIEWS.find((v) => v[0] === k)[1], h = k === 'desktop' ? item.viewport.h : data.devices[k].viewport[k === 'phone' ? 'h' : 'w'];
    as = { ...item, cropped: false, viewport: { w, h } };
    frame = buildFrame(as, data.devices[k]); stage.replaceChildren(frame.el);
  }

  /** The colour picker and toast visit this dialog. Send them home before its contents are replaced. */
  function evacuate() {
    const t = document.getElementById('toast');
    if (dialog.contains(t)) document.body.append(t);
    if (dialog.querySelector('#dyes')) themes.home();
  }

  /* ---- View ---- */
  function show(next) {
    if (item === next && dialog.open) return;
    const refocus = dialog.open && dialog.contains(document.activeElement) ? document.activeElement.dataset?.nav : null;
    item = next; fitMode = true;
    evacuate();
    const c = item, device = data.devices[c.form], mine = ++token;
    let run = siblings(); if (!run.includes(c)) run = [...data.items].sort((a, b) => byUse(a, b) || a.mix - b.mix);
    const at = run.indexOf(c), prev = run[at - 1], after = run[at + 1];
    const hw = hardwareHtml(c), narrow = !c.web && c.viewport.w / c.viewport.h < 1.12;
    dialog.dataset.shape = narrow ? 'narrow' : c.viewport.w >= 1000 && !hw ? 'screen' : 'wide'; // a whole desktop screen gets the most room
    dialog.style.setProperty('--ar', c.viewport.w / c.viewport.h);
    dialog.innerHTML = `<span class="vh" tabindex="0" data-edge="start"></span>
      <div class="d-bar">
        <button type="button" class="btn" data-nav="prev" ${prev ? '' : 'disabled'} aria-label="Previous${prev ? `: ${esc(prev.name)}` : ''}">${icon('prev')}<span class="d-nav-name">${prev ? esc(prev.name) : ''}</span></button>
        <button type="button" class="btn" data-nav="next" ${after ? '' : 'disabled'} aria-label="Next${after ? `: ${esc(after.name)}` : ''}"><span class="d-nav-name">${after ? esc(after.name) : ''}</span>${icon('next')}</button>
        <span class="d-pos">${at + 1} of ${run.length}</span>
        <button type="button" class="btn dye" aria-haspopup="dialog"></button>
        <button type="button" class="btn d-close" data-close>${icon('close')}Close</button>
      </div>
      <div class="d-scroll">
        <div class="d-left">
          <div class="d-stage ${c.origin === 'original' ? 'twill' : 'plain'}"></div>
          ${hw ? `<div class="d-hw">${hw}</div>` : ''}
          <div class="d-tools">
            ${c.web ? `<fieldset class="d-views"><legend class="vh">Show it on</legend>${VIEWS.map(([k], i) => `<label><input class="vh" type="radio" name="d-view" value="${k}"${i ? '' : ' checked'}><span>${data.label('formFactors', k)}</span></label>`).join('')}</fieldset>` : ''}
            <button type="button" class="link" data-scale></button>
            <button type="button" class="link" data-reload>${icon('reload')}Start over</button>
            <a class="link" href="${esc(c.demo ?? '')}?theme=${themes.key}" target="_blank" rel="noopener" data-alone>${icon('out')}Open alone</a>
            <a class="link" href="${REPO}/tree/main/${esc(c.path)}" target="_blank" rel="noopener">${icon('out')}Source on GitHub</a>
            <span class="d-hint" role="status"></span>
          </div>
        </div>
        <div class="d-info"><div class="d-read">${c.web ? webHtml(c) : `
          <p class="d-kind">${c.formFactors.map((f) => `<span>${deviceGlyph(f)}${data.label('formFactors', f)}</span>`).join('')}<span>${c.origin === 'original' ? 'Original' : 'Sourced'}</span>${usedBy(c) ? `<span>${usedBy(c)}</span>` : ''}</p>
          <h2 id="d-name" tabindex="-1">${esc(c.name)}</h2>
          <p class="d-sum">${esc(c.summary)}</p>
          ${feelHtml(c)}
          <div class="pair use"><div><h4>Use it when</h4>${list(c.whenToUse ?? [])}</div><div><h4>Avoid it when</h4>${list(c.whenNotToUse ?? [])}</div></div>
          ${c.controls?.length ? `<section><h3>Controls</h3><dl class="controls">${c.controls.map((x) => `<div><dt>${esc(x.input)}</dt><dd>${esc(x.does)}</dd></div>`).join('')}</dl>${c.simulates ? `<p class="fine">${esc(c.simulates)}</p>` : ''}</section>` : ''}
          <section class="d-origin"><h3>${c.origin === 'original' ? 'The idea' : 'Where it comes from'}</h3>${c.origin === 'original' ? para(c.inspiration) + sourcesHtml(c) : sourcesHtml(c) + (c.differsFromSource ? `<h4>What we changed</h4>${para(c.differsFromSource)}` : '') + para(c.inspiration)}</section>
          ${section('How it works', para(c.description))}
          ${section('Accessibility', para(c.a11y))}
          ${c.review ? section(`Test history<span>${c.review.findings} found, ${c.review.fixed} fixed</span>`, `<div class="history">${testedHtml(c)}</div>`) : ''}
          ${section('Building it natively', para(c.portingNotes))}
          ${section('Filed under', `<p class="tags">${[...(c.level ? [data.label('levels', c.level)] : []), data.label('categories', c.category), ...c.domains.map((d) => data.label('domains', d)), ...c.styles.map((s) => data.label('styles', s)), ...c.interactions.map((s) => data.label('interactions', s)), ...c.tags].map((t) => `<span>${esc(t)}</span>`).join('')}</p>${c.aka.length ? `<p>Also called ${c.aka.map(esc).join(', ')}.</p>` : ''}`)}
          <section id="d-web" hidden></section>
          ${(c.related ?? []).some((id) => data.byId.has(id)) ? `<section><h3>Related</h3><p class="related">${c.related.filter((id) => data.byId.has(id)).map((id) => { const o = data.byId.get(id); return `<a href="?c=${id}" data-c="1">${deviceGlyph(o.form)}${esc(o.name)}</a>`; }).join('')}</p></section>` : ''}`}
        </div>
          <div class="d-take">
            <button type="button" class="btn primary" data-copy="prompt">${icon('copy')}Copy ${c.web ? '' : 'prompt '}for my agent</button>
            ${c.web ? '' : `<button type="button" class="btn" data-copy="path" title="${esc(c.path)}">Copy path</button>`}
          </div></div>
      </div><span class="vh" tabindex="0" data-edge="end"></span>`;
    themes.mirror(dialog.querySelector('.dye'));

    stage = dialog.querySelector('.d-stage');
    as = c;
    if (c.web) look('desktop'); else { frame = buildFrame(c, device); stage.append(frame.el); }
    if (c.demo) mount(); else frame.inner.innerHTML = '<p class="nodemo">This demo is not built yet.</p>';
    if (!dialog.open) { dialog.showModal(); document.documentElement.classList.add('locked'); }
    watch.disconnect(); watch.observe(stage);
    fit();
    const target = refocus && dialog.querySelector(`[data-nav=${refocus}]:not(:disabled)`);
    (target || dialog.querySelector('#d-name')).focus({ preventScroll: true });
    dialog.querySelector('.d-scroll').scrollTop = 0; // showModal() may have scrolled to whatever it focused first
    document.title = `${c.name} | handfeel-ui-library`;

    if (c.web) { loadNotes(c.web.id).then((full) => { if (mine === token) fillNotes(c, full); }); return; }
    webLinks(c.id).then((links) => {
      const box = dialog.querySelector('#d-web'); if (mine !== token || !box || !links.length) return;
      box.innerHTML = `<h3>In the web index</h3><p class="related">${links.map(({ t, v }) => `<a href="?c=${t.id}/${v.id}" data-c="1">${esc(t.name)}: ${esc(v.name)}</a>`).join('')}</p>`; box.hidden = false;
    });
    if (c.reviewFile) fetch(c.reviewFile).then((r) => (r.ok ? r.json() : null)).then((full) => {
      if (full && mine === token) {
        dialog.querySelector('.history').innerHTML = testedHtml(c, full);
        if (full.final?.blind) dialog.querySelector('.d-blind').innerHTML = blindHtml(full.final.blind);
      }
    }).catch(() => {});
  }

  function mount() {
    iframe?.remove();
    iframe = document.createElement('iframe');
    iframe.title = `${item.name}, working demo`;
    iframe.width = as.viewport.w; iframe.height = as.viewport.h;
    iframe.src = `${item.demo}?theme=${themes.key}`;
    const self = iframe;
    iframe.addEventListener('load', () => {
      post({ type: 'hf:theme', theme: themes.key });
      self.classList.add('on');
      let win; try { win = self.contentWindow; win.document; } catch { return; }
      // Escape belongs to the demo while it has the keyboard, so Shift+Escape is the way out.
      win.addEventListener('keydown', (e) => { if (e.key === 'Escape' && e.shiftKey) { e.preventDefault(); e.stopImmediatePropagation(); dialog.querySelector('[data-close]').focus(); } }, true);
      win.addEventListener('focus', () => hint('The demo has the keyboard. Shift+Esc takes it back.'));
      win.addEventListener('blur', () => hint(''));
    });
    frame.inner.replaceChildren(iframe);
  }
  const hint = (t) => { const h = dialog.querySelector('.d-hint'); if (h) h.textContent = t; };

  function fit() {
    if (!stage || !dialog.open) return;
    const cs = getComputedStyle(stage), w = stage.clientWidth - parseFloat(cs.paddingLeft) * 2, h = stage.clientHeight - parseFloat(cs.paddingTop) * 2;
    if (w <= 0) return;
    const { w: vw, h: vh } = as.viewport, small = Math.max(vw, vh) <= 520;
    frame.fit(fitMode ? w : 1e5, fitMode ? h : 1e5, fitMode && small ? 1.75 : 1);
    stage.classList.toggle('actual', !fitMode);
    const pct = Math.round(frame.scale * 100), b = dialog.querySelector('[data-scale]');
    b.textContent = fitMode ? `${pct}%, show actual size` : 'Actual size, fit to view';
    b.hidden = fitMode && pct === 100;
  }
  const watch = new ResizeObserver(() => fit());

  /* ---- Events ---- */
  const step = (dir) => dialog.querySelector(`[data-nav=${dir}]:not(:disabled)`) && (() => {
    let run = siblings(); if (!run.includes(item)) run = [...data.items].sort((a, b) => byUse(a, b) || a.mix - b.mix);
    const to = run[run.indexOf(item) + (dir === 'next' ? 1 : -1)]; if (to) go(to.id);
  })();
  dialog.addEventListener('click', (e) => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.nav) step(t.dataset.nav);
    else if ('close' in t.dataset) close();
    else if ('scale' in t.dataset) { fitMode = !fitMode; fit(); }
    else if ('reload' in t.dataset) mount();
    else if (t.dataset.copy === 'path') copy(item.path, 'Path copied');
    else if (t.dataset.copy === 'prompt') copy(item.web ? agentPrompt(item.web, item.option) : prompt(item), 'Copied. Paste it to your agent.');
    else if (t.dataset.say) send('voice', t.dataset.say);
    else if (t.dataset.control && e.detail === 0) send(t.dataset.control, t.dataset.value); // pressed with a keyboard
  });
  dialog.addEventListener('change', (e) => { if (e.target.name === 'd-view') { look(e.target.value); mount(); fit(); } });
  dialog.addEventListener('submit', (e) => {
    if (!e.target.matches('.voice')) return;
    e.preventDefault();
    const input = e.target.elements.say, text = input.value.trim() || phrases(item)[0];
    if (text) { send('voice', text); input.value = ''; }
  });
  // Hardware keys press on the way down and repeat while held, like the real thing.
  dialog.addEventListener('pointerdown', (e) => {
    const b = e.target.closest('.hk'); if (!b || e.button) return;
    const { control, value } = b.dataset, held = control === 'crown' ? undefined : 'down';
    b.setPointerCapture(e.pointerId); b.classList.add('down');
    send(control, value, held);
    let timer = 0;
    if (control === 'crown' || /up|down|left|right/.test(value)) timer = setTimeout(function again() { send(control, value, held); timer = setTimeout(again, 90); }, 420);
    const up = () => { clearTimeout(timer); b.classList.remove('down'); if (held) send(control, value, 'up'); b.removeEventListener('pointerup', up); b.removeEventListener('pointercancel', up); };
    b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up);
  });
  dialog.addEventListener('pointerdown', (e) => {
    const k = e.target.closest('.knurl'); if (!k) return;
    k.setPointerCapture(e.pointerId);
    let y = e.clientY, owed = 0, pos = parseFloat(k.style.getPropertyValue('--turn')) || 0;
    const move = (m) => {
      const dy = m.clientY - y; y = m.clientY; pos += dy; owed += dy * 2.2;
      k.style.setProperty('--turn', `${pos}px`);
      if (Math.abs(owed) >= 8) { send('crown', Math.round(owed)); owed = 0; }
    };
    const up = () => { k.removeEventListener('pointermove', move); k.removeEventListener('pointerup', up); k.removeEventListener('pointercancel', up); };
    k.addEventListener('pointermove', move); k.addEventListener('pointerup', up); k.addEventListener('pointercancel', up);
  });
  dialog.addEventListener('wheel', (e) => {
    const k = e.target.closest('.crown'); if (!k) return;
    e.preventDefault(); send('crown', e.deltaMode ? e.deltaY * 16 : e.deltaY);
    const n = k.querySelector('.knurl'); n.style.setProperty('--turn', `${(parseFloat(n.style.getPropertyValue('--turn')) || 0) + e.deltaY / 4}px`);
  }, { passive: false });
  dialog.addEventListener('keydown', (e) => {
    if (e.target.closest('input') || e.metaKey || e.ctrlKey || e.altKey || e.target.closest('[popover]')) return;
    if (e.target.closest('.crown') && /^Arrow(Up|Down)$/.test(e.key)) { e.preventDefault(); send('crown', e.key === 'ArrowUp' ? 'up' : 'down'); return; }
    if (e.key === 'ArrowLeft' && !e.target.closest('.d-hw')) step('prev');
    if (e.key === 'ArrowRight' && !e.target.closest('.d-hw')) step('next');
  });
  // Keep Tab inside: an invisible stop at each end hands focus to the other end.
  dialog.addEventListener('focusin', (e) => {
    const edge = e.target.dataset?.edge; if (!edge) return;
    const stops = [...dialog.querySelectorAll('.d-bar button:not(:disabled), .d-take button')];
    (edge === 'end' ? stops[0] : stops.at(-1)).focus();
  });
  dialog.addEventListener('cancel', (e) => { if (e.target !== dialog) return; e.preventDefault(); close(); });

  dialog.addEventListener('close', () => { if (item) close(); }); // browsers may skip "cancel" on a second Escape

  const pageTitle = document.title;
  return {
    show,
    hide() {
      token++; watch.disconnect(); iframe?.remove(); iframe = null; item = null; stage = null;
      document.documentElement.classList.remove('locked');
      evacuate(); dialog.close(); dialog.innerHTML = ''; document.title = pageTitle;
    },
    setTheme(k) {
      if (!item) return;
      post({ type: 'hf:theme', theme: k }); themes.mirror(dialog.querySelector('.dye'));
      const a = dialog.querySelector('[data-alone]'); a.href = `${item.demo}?theme=${k}`;
    },
    get open() { return dialog.open; }, get current() { return item; },
  };
}
