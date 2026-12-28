// Pictures of options: the stored one straight away, the live demo over it when the colours differ or no picture exists.
// Markup: <div class="thumb" data-thumb="type/option" data-as="phone"></div>. "as" may be left out for a desktop picture.
import { createPreviews } from './previews.js';
import { contentHeight } from './stage.js';

const SHAPE = { full: 1200, container: 860, small: 480 };

export function createThumbs({ kit, theme }) {
  let boxes = [];
  const previews = createPreviews({
    theme,
    onLoad(box, frame) { if (box._hf.full) return; // a small control sits in the middle of its picture instead of at the top
      const { h } = box._hf.item.viewport, tall = contentHeight(frame);
      if (tall && tall < h * 0.8) frame.style.marginTop = `${(h - tall) / 2}px`;
    },
  });
  const size = (box) => { const w = box.clientWidth; if (w) box._hf.frame.inner.style.transform = `scale(${w / box._hf.item.viewport.w})`; };
  const sizes = new ResizeObserver((list) => list.forEach((e) => size(e.target)));

  function fill(box) {
    const v = kit.find(box.dataset.thumb)?.v; if (!v) return;
    const phone = box.dataset.as === 'phone', w = phone ? 390 : SHAPE[v.width] ?? 1200, h = Math.round(w * (phone ? 1.5 : 0.625));
    const src = v.preview && (phone ? v.previewPhone : v.preview);
    box.replaceChildren(); box.classList.remove('is-live');
    if (src) {
      const img = new Image(); img.loading = 'lazy'; img.decoding = 'async'; img.alt = ''; img.src = src;
      img.onerror = () => { img.remove(); box._hf.still = false; watch(); };
      box.append(img);
    }
    const inner = document.createElement('div'); inner.className = 'thumb-in'; inner.style.cssText = `width:${w}px;height:${h}px`;
    box.append(inner);
    // A stored picture is in the first colour scheme. For a small control it is mostly empty page, so that one is always live.
    box._hf = { full: v.width === 'full', item: { demo: v.path, viewport: { w, h } }, frame: { inner }, still: !!src && (phone || v.width === 'full') };
    size(box); sizes.observe(box); boxes.push(box);
  }
  function watch() { for (const b of boxes) if (!b._on && !(b._hf.still && theme() === kit.themes[0].key)) { b._on = true; previews.watch(b); } }
  const drop = (gone) => { for (const b of boxes) if (gone(b)) { sizes.unobserve(b); if (b._on) previews.unwatch(b); b._on = false; } boxes = boxes.filter((b) => !gone(b)); };

  return {
    /** Fills every picture under an element that has not been filled yet. */
    add(root) { root.querySelectorAll('[data-thumb]').forEach((b) => { if (!boxes.includes(b)) fill(b); }); watch(); },
    remove(root) { drop((b) => root.contains(b)); },
    clear() { drop(() => true); },
    setTheme(key) { previews.setTheme(key); watch(); },
    suspend: previews.suspend,
  };
}
