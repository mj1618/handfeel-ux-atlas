// Live card previews. Iframes exist only near the viewport, never more than a cap, and are only
// created while the page is still, so scrolling never waits for a demo to boot.
export function createPreviews({ theme, onLoad }) {
  const near = new Map();       // card -> entry, currently near the viewport
  const live = new Map();       // card -> iframe
  const cap = () => (innerWidth < 700 ? 8 : (navigator.hardwareConcurrency ?? 8) < 6 ? 16 : 30);
  const post = (frame, msg) => frame.contentWindow?.postMessage(msg, location.origin === 'null' ? '*' : location.origin);
  let suspended = false, booting = 0, timer = 0, lastScroll = 0;

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) near.set(e.target, true); else near.delete(e.target);
    }
    schedule();
  }, { rootMargin: '60% 0px' });
  // On screen or not: off-screen frames stay loaded for a moment but stop animating.
  const seen = new IntersectionObserver((entries) => {
    for (const e of entries) {
      e.target._seen = e.isIntersecting;
      const f = live.get(e.target);
      if (f) post(f, { type: e.isIntersecting && !suspended ? 'hf:resume' : 'hf:pause' });
    }
  });

  const distance = (card) => {
    const r = card.getBoundingClientRect();
    return Math.abs((r.top + r.bottom) / 2 - innerHeight / 2) + Math.abs((r.left + r.right) / 2 - innerWidth / 2) * 0.05;
  };

  function unmount(card) {
    live.get(card)?.remove();
    live.delete(card);
    card.classList.remove('is-live');
  }

  function mount(card) {
    const { item, frame } = card._hf;
    if (!item.demo) return;
    const f = document.createElement('iframe');
    f.tabIndex = -1; f.inert = true; f.setAttribute('aria-hidden', 'true'); f.title = '';
    f.width = item.viewport.w; f.height = item.viewport.h;
    f.src = `${item.demo}?preview=1&theme=${theme()}`;
    booting++;
    let settled = false;
    const done = () => { if (settled) return; settled = true; booting--; schedule(); };
    f.addEventListener('load', () => {
      done();
      if (!live.has(card)) return;
      post(f, { type: 'hf:theme', theme: theme() });
      if (suspended || !card._seen) post(f, { type: 'hf:pause' });
      onLoad?.(card, f);
      card.classList.add('is-live');
    });
    setTimeout(done, 4000);
    live.set(card, f);
    frame.inner.append(f);
  }

  function pump() {
    timer = 0;
    if (suspended || document.hidden) return;
    const quiet = performance.now() - lastScroll;
    if (quiet < 130) { timer = setTimeout(pump, 140 - quiet); return; }
    const wanted = [...near.keys()].filter((c) => c.isConnected).map((c) => [distance(c), c]).sort((a, b) => a[0] - b[0]).slice(0, cap()).map((x) => x[1]);
    const keep = new Set(wanted);
    for (const card of [...live.keys()]) if (!keep.has(card)) unmount(card);
    for (const card of wanted) {
      if (booting >= 3) break;
      if (!live.has(card)) mount(card);
    }
  }
  function schedule() { if (!timer) timer = setTimeout(pump, 40); }

  addEventListener('scroll', () => { lastScroll = performance.now(); if (near.size) schedule(); }, { passive: true });
  document.addEventListener('visibilitychange', schedule);

  return {
    watch(card) { io.observe(card); seen.observe(card); },
    unwatch(card) { io.unobserve(card); seen.unobserve(card); near.delete(card); unmount(card); },
    /** The browser reloads an iframe whose card moved in the document. Start those over cleanly. */
    drop: unmount,
    setTheme(key) { for (const f of live.values()) post(f, { type: 'hf:theme', theme: key }); },
    suspend(on) {
      suspended = on;
      for (const [card, f] of live) post(f, { type: on || !card._seen ? 'hf:pause' : 'hf:resume' });
      if (!on) schedule();
    },
    get count() { return live.size; },
  };
}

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
