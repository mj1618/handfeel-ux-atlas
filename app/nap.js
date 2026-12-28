// The wordmark is a swatch of pile fabric. Stroke it and the nap lies down the way you brushed it,
// changing shade like velvet does, then slowly stands back up.

// Monoline letters on a grid: x-height 0..1 (down), ascender -8.
const LETTERS = [
  ['h', 'M0 -8V10M0 4.5A4.5 4.5 0 0 1 9 4.5V10', 9],
  ['a', 'M9.4 0V10M9.4 5A4.7 5 0 1 1 0 5A4.7 5 0 1 1 9.4 5', 9.4],
  ['n', 'M0 0V10M0 4.5A4.5 4.5 0 0 1 9 4.5V10', 9],
  ['d', 'M9.4 -8V10M9.4 5A4.7 5 0 1 1 0 5A4.7 5 0 1 1 9.4 5', 9.4],
  ['f', 'M7 -7.6A4.2 4.2 0 0 0 2.5 -3.5V10M-.8 0H6.4', 6],
  ['e', 'M.3 5H9.4A4.7 5 0 1 0 6.7 9.5', 9.4],
  ['e', 'M.3 5H9.4A4.7 5 0 1 0 6.7 9.5', 9.4],
  ['l', 'M0 -8V10', 0],
];
const GAP = 4.3;
const TOTAL = LETTERS.reduce((s, l) => s + l[2] + GAP, -GAP);

const parse = (hex) => { const v = hex.trim().replace('#', ''); const s = v.length === 3 ? [...v].map((c) => c + c).join('') : v; return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16)); };
const mix = (a, b, t) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(' ')})`;

export function createNap(canvas) {
  const cx = canvas.getContext('2d');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const REST = -Math.PI * 0.42, SHADES = 14;
  let threads = [], W = 0, H = 0, raf = 0, last = null, prev = 0, ramps = [[], []];

  function colours() {
    const cs = getComputedStyle(document.documentElement), v = (k) => parse(cs.getPropertyValue(k));
    const bg = v('--bg'), text = v('--text'), accent = v('--accent');
    const ground = accent;
    const ink = v('--on-accent'), dark = bg[0] + bg[1] + bg[2] < text[0] + text[1] + text[2];
    for (let i = 0; i < SHADES; i++) {
      const t = i / (SHADES - 1);
      ramps[0][i] = mix(ground, t < 0.5 ? (dark ? bg : text) : (dark ? text : bg), Math.abs(t - 0.5) * 0.44);
      ramps[1][i] = mix(ink, ground, (1 - t) * 0.3);
    }
    canvas.style.backgroundColor = mix(ground, text, 0.05);
  }

  function weave() {
    const r = canvas.getBoundingClientRect(), dpr = Math.min(3, devicePixelRatio || 1);
    W = r.width; H = r.height;
    if (!W) return;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Rasterise the lettering once and ask each thread whether it is dyed.
    const m = document.createElement('canvas'); m.width = Math.ceil(W); m.height = Math.ceil(H);
    const mc = m.getContext('2d', { willReadFrequently: true });
    const fine = W < 205, s = Math.min((W * 0.82) / TOTAL, (H * 0.6) / 18);
    mc.translate((W - TOTAL * s) / 2, H / 2 - s * 1.1); mc.scale(s, s);
    mc.lineWidth = fine ? 2.5 : 2.7; mc.lineCap = 'butt'; mc.lineJoin = 'round';
    for (const [, d, w] of LETTERS) { mc.stroke(new Path2D(d)); mc.translate(w + GAP, 0); }
    const px = mc.getImageData(0, 0, m.width, m.height).data;
    const gx = fine ? 1.7 : 2, gy = fine ? 1.8 : 2.1;
    threads = [];
    for (let row = 0, y = 0; y < H + 2; row++, y += gy) for (let x = (row % 2) * gx / 2; x < W + 3; x += gx) {
      const i = (Math.min(m.height - 1, Math.max(0, Math.round(y))) * m.width + Math.min(m.width - 1, Math.round(x))) * 4 + 3;
      const a = REST + (((row * 7919 + Math.round(x * 31)) % 17) / 17 - 0.5) * 0.34;
      const dyed = px[i] > 110 ? 1 : 0;
      threads.push({ x, y, dyed, rest: a, a, len: (dyed ? 1.5 : 2.3) * (fine ? 0.85 : 1) }); // half length: threads pivot at the middle so letters keep their shape
    }
    colours(); draw();
  }

  function draw() {
    cx.clearRect(0, 0, W, H);
    cx.lineWidth = W < 205 ? 1.25 : 1.5; cx.lineCap = 'round';
    // One path per shade: a few dozen strokes instead of thousands.
    const batches = Array.from({ length: SHADES * 2 }, () => []);
    for (const t of threads) {
      const shade = Math.round((0.5 + 0.5 * Math.cos(t.a - REST + 0.9)) * (SHADES - 1));
      batches[t.dyed * SHADES + shade].push(t);
    }
    batches.forEach((b, i) => {
      if (!b.length) return;
      cx.strokeStyle = ramps[i >= SHADES ? 1 : 0][i % SHADES];
      cx.beginPath();
      for (const t of b) { const c = Math.cos(t.a) * t.len, s = Math.sin(t.a) * t.len; cx.moveTo(t.x - c, t.y - s); cx.lineTo(t.x + c, t.y + s); }
      cx.stroke();
    });
  }

  const turn = (from, to) => Math.atan2(Math.sin(to - from), Math.cos(to - from));

  function tick(now) {
    const dt = Math.min(50, now - prev); prev = now;
    let moving = false;
    for (const t of threads) {
      const d = turn(t.a, t.rest);
      if (Math.abs(d) < 0.01) continue;
      if ((t.hold = (t.hold ?? 0) - dt) > 0) { moving = true; continue; }
      t.a += d * (1 - Math.exp(-dt / 900)); moving = true;
    }
    draw();
    raf = moving ? requestAnimationFrame(tick) : 0;
  }

  function stroke(x, y, dx, dy) {
    const dir = Math.atan2(dy, dx), R = 17;
    for (const t of threads) {
      const d = Math.hypot(t.x - x, t.y - y);
      if (d > R) continue;
      t.a += turn(t.a, dir) * (1 - d / R) * 0.75;
      t.hold = 700 + (t.x * 13 + t.y * 7) % 900;
    }
    if (!raf) { prev = performance.now(); if (calm.matches) draw(); else raf = requestAnimationFrame(tick); }
  }

  canvas.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (last) {
      const dx = x - last.x, dy = y - last.y, dist = Math.hypot(dx, dy), steps = Math.max(1, Math.ceil(dist / 6));
      if (dist > 0.5) for (let i = 1; i <= steps; i++) stroke(last.x + dx * i / steps, last.y + dy * i / steps, dx, dy);
    }
    last = { x, y };
  });
  canvas.addEventListener('pointerleave', () => { last = null; });
  new ResizeObserver(() => { if (Math.abs(canvas.getBoundingClientRect().width - W) > 0.5) weave(); }).observe(canvas);
  weave();
  return { recolour() { colours(); draw(); } };
}
