// Previews in cards are stored pictures. Resting the mouse on one brings its demo to life.

/** One live demo at a time, over the stored picture of the card the mouse rests on. Same calls as createPreviews. */
export function createHover({ theme, wait = 260 }) {
  let card = null, frame = null, timer = 0, off = false;
  const post = (msg) => frame?.contentWindow?.postMessage(msg, location.origin === 'null' ? '*' : location.origin);
  function drop(which = card) {
    if (which !== card) return;
    clearTimeout(timer); frame?.remove(); card?.classList.remove('is-live'); card = frame = null;
  }
  function start() {
    const { item, frame: place } = card._hf, mine = card;
    frame = document.createElement('iframe');
    frame.tabIndex = -1; frame.inert = true; frame.setAttribute('aria-hidden', 'true'); frame.title = '';
    frame.width = item.viewport.w; frame.height = item.viewport.h; frame.src = `${item.demo}?preview=1&theme=${theme()}`;
    frame.addEventListener('load', () => { if (card === mine) setTimeout(() => card === mine && mine.classList.add('is-live'), 120); });
    place.inner.append(frame);
  }
  const over = (e) => {
    if (e.pointerType !== 'mouse' || off) return;
    const next = e.currentTarget; drop(); card = next;
    timer = setTimeout(start, wait);
  };
  const out = (e) => drop(e.currentTarget);
  return {
    watch(el) { const { item } = el._hf; if (!item.demo || item.cropped) return; el.addEventListener('pointerenter', over); el.addEventListener('pointerleave', out); },
    unwatch(el) { drop(el); },
    drop,
    setTheme(key) { post({ type: 'hf:theme', theme: key }); },
    suspend(on) { off = on; if (on) drop(); },
  };
}
