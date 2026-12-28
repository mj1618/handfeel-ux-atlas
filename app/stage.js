// One live demo in a frame of a real width: phone, tablet, desktop, or dragged to anything in between.
import { deviceGlyph } from './icons.js';
export const WIDTHS = { phone: 390, tablet: 768, desktop: 1200 };
const LABEL = { phone: 'Phone', tablet: 'Tablet', desktop: 'Desktop' };

/** How far down the content of a same-origin frame reaches, in its own pixels. */
export function contentHeight(frame) {
  let doc; try { doc = frame.contentDocument; } catch { return 0; }
  if (!doc?.body) return 0;
  let end = 0;
  for (const el of doc.body.children) {
    const cs = el.matches('script, style, template') ? null : doc.defaultView.getComputedStyle(el);
    if (!cs || cs.display === 'none' || cs.position === 'fixed') continue;
    end = Math.max(end, el.getBoundingClientRect().bottom + doc.defaultView.scrollY + (parseFloat(cs.marginBottom) || 0));
  }
  return Math.ceil(Math.max(end + (parseFloat(doc.defaultView.getComputedStyle(doc.body).paddingBottom) || 0), doc.body.scrollHeight > doc.defaultView.innerHeight ? doc.body.scrollHeight : 0));
}

export const widthButtons = (name, on, keys = Object.keys(WIDTHS)) => `<fieldset class="seg"><legend class="vh">Preview width</legend>${keys.map((k) => `<label title="${LABEL[k]}, ${WIDTHS[k]} px"><input class="vh" type="radio" name="${name}" value="${k}"${k === on ? ' checked' : ''}>${deviceGlyph(k)}<span>${LABEL[k]}</span></label>`).join('')}</fieldset>`;

/** el is an empty element. The demo is not loaded until load() is called. */
export function createStage(el, { v, theme, width = 'desktop', drag = true, onWidth, maxHeight = 0 }) {
  el.classList.add('stage');
  el.innerHTML = `<div class="stage-box">${v.preview ? `<img src="${v.preview}" alt="" loading="lazy" decoding="async">` : ''}<div class="stage-in"></div></div>${drag ? '<div class="grip" role="separator" aria-orientation="vertical" aria-label="Preview width" tabindex="0"></div>' : ''}`;
  const box = el.firstChild, inner = box.querySelector('.stage-in'), grip = el.querySelector('.grip');
  let frame = null, mode = width, custom = 0, state = '', tall = v.height ?? 600, last = '';

  const room = () => el.clientWidth - (drag ? 18 : 2);
  // "Desktop" uses all the room there is, and is drawn smaller when there is less than a desktop needs.
  const wide = () => custom || (mode === 'desktop' ? Math.max(WIDTHS.desktop, Math.floor(room())) : WIDTHS[mode]);
  const base = () => (wide() < 600 && (v.height ?? 600) > 600 ? 844 : v.height ?? 600);

  function lay() {
    if (room() <= 0) return;
    const w = wide(), s = Math.min(1, room() / w), h = maxHeight ? Math.min(tall, maxHeight / s) : tall;
    const key = `${w} ${s} ${h}`; if (key === last) return; last = key;
    box.style.cssText = `width:${w * s}px;height:${h * s}px`;
    inner.style.cssText = `width:${w}px;height:${h}px;transform:scale(${s})`;
    if (grip) { grip.setAttribute('aria-valuenow', w); grip.setAttribute('aria-valuemin', 320); grip.setAttribute('aria-valuemax', Math.max(1200, Math.floor(room()))); }
    onWidth?.(w, s, custom ? '' : mode);
  }
  /** The declared height is for a desktop. Narrower, things stack, so ask the demo. */
  function measure() {
    tall = base(); lay();
    if (!frame) return;
    const need = contentHeight(frame), cap = wide() < 600 && (v.height ?? 0) > 600 ? 844 : 2400;
    if (need > tall + 2) { const was = tall; tall = Math.min(cap, need); lay(); if (contentHeight(frame) > tall + (need - was) - 2 && tall < cap) { tall = was; lay(); } }
  }
  function load() {
    if (frame) return;
    frame = document.createElement('iframe');
    frame.title = `${v.name}, working demo`;
    frame.addEventListener('load', () => {
      post({ type: 'hf:theme', theme: theme() });
      box.classList.add('is-live'); measure();
      const win = frame?.contentWindow; if (!win) return;
      // Escape belongs to the demo while it has the keyboard, so Shift+Escape is the way out.
      win.addEventListener('keydown', (e) => { if (e.key === 'Escape' && e.shiftKey) { e.preventDefault(); e.stopImmediatePropagation(); (grip ?? el.closest('[tabindex], dialog'))?.focus(); } }, true);
    });
    frame.src = url();
    inner.append(frame);
  }
  const url = () => `${v.path}?theme=${theme()}${state ? `&state=${state}` : ''}`;
  const post = (m) => frame?.contentWindow?.postMessage(m, location.origin === 'null' ? '*' : location.origin);
  const set = (next, px = 0) => { mode = next; custom = px; tall = base(); lay(); requestAnimationFrame(measure); };

  if (grip) {
    grip.addEventListener('pointerdown', (e) => {
      grip.setPointerCapture(e.pointerId); el.classList.add('dragging');
      const from = e.clientX, start = box.offsetWidth;
      const move = (m) => { custom = Math.round(Math.max(320, Math.min(room(), start + m.clientX - from))); lay(); };
      const up = () => { grip.removeEventListener('pointermove', move); el.classList.remove('dragging'); measure(); };
      grip.addEventListener('pointermove', move); grip.addEventListener('lostpointercapture', up, { once: true });
    });
    grip.addEventListener('keydown', (e) => {
      const d = { ArrowLeft: -20, ArrowRight: 20 }[e.key]; if (!d) return;
      e.preventDefault(); custom = Math.round(Math.max(320, Math.min(room(), box.offsetWidth + d))); measure();
    });
  }
  const watch = new ResizeObserver(() => { last = ''; lay(); }); watch.observe(el);
  lay();
  return {
    load, set, get loaded() { return !!frame; },
    setState(s) { state = s; if (frame) { box.classList.remove('is-live'); frame.contentWindow.location.replace(new URL(url(), document.baseURI)); } }, // replace() keeps states out of the Back history
    setTheme(key) { post({ type: 'hf:theme', theme: key }); },
    destroy() { watch.disconnect(); frame?.remove(); frame = null; el.replaceChildren(); },
  };
}
