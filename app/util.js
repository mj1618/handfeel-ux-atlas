// Small things both pages need.
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
/** Most useful first; what has no score yet comes last. */
export const useful = (x) => x.usefulness ?? -1;
export const byUse = (a, b) => useful(b) - useful(a);
/** The scale of docs/webkit-spec.md, section 0.1, in words. Empty without a score. */
const USED = [[90, 'Nearly every product has this'], [75, 'Most products need this at some point'], [55, 'Common in some kinds of product'], [35, 'Useful in some products'], [15, 'One trade, device or expert task'], [0, 'A novelty, rarely shipped']];
export const usedBy = (x) => USED.find(([from]) => useful(x) >= from)?.[1] ?? '';

export const safeUrl = (u) => (/^https?:\/\//i.test(u ?? '') ? u : '');

export function toast(text) {
  const t = document.getElementById('toast'), host = document.querySelector('dialog[open]') ?? document.body;
  if (t.parentNode !== host) host.append(t);
  t.textContent = text;
  t.classList.remove('on'); void t.offsetWidth; t.classList.add('on');
}

export async function copyText(text, done) {
  try { await navigator.clipboard.writeText(text); } catch {
    const t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;opacity:0';
    (document.querySelector('dialog[open]') ?? document.body).append(t); t.select(); const ok = document.execCommand('copy'); t.remove();
    if (!ok) return toast('Copying is blocked in this browser');
  }
  toast(done);
}
