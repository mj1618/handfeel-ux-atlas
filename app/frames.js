// Device frames: a line-drawn SVG body behind a scaled screen. Everything is computed from the
// screen's scaled size, so the same frame works at 90 px in a card and at full size in the detail view.

const n = (v) => Math.round(v * 100) / 100;
const box = (x, y, w, h, r, cls = 'fb') => `<rect class="${cls}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(r)}"/>`;
const line = (d, cls = 'fl') => `<path class="${cls}" d="${d.replace(/-?\d+\.\d{3,}/g, (m) => n(+m))}"/>`;
const dot = (x, y, r, cls = 'fl') => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;

/* Each frame: pad(sw, sh) -> [top, right, bottom, left] around the screen, screen radius, and the drawing.
   g = { W, H, x, y, w, h } where x/y/w/h is the screen. */
const FRAMES = {
  watch: {
    pad: (w) => { const b = Math.max(4, w * 0.075), s = w * 0.15, c = w * 0.06; return [b + s, b + c, b + s, b + c]; },
    r: (w) => w * 0.17,
    draw: ({ W, H, x, y, w, h }) => {
      const b = Math.max(4, w * 0.075), bw = w + 2 * b, bx = x - b, by = y - b, bh = h + 2 * b, i = bw * 0.15, t = bw * 0.2;
      return line(`M${bx + i} ${by + b * 1.6}L${bx + t} 0H${bx + bw - t}L${bx + bw - i} ${by + b * 1.6}M${bx + i} ${by + bh - b * 1.6}L${bx + t} ${H}H${bx + bw - t}L${bx + bw - i} ${by + bh - b * 1.6}`, 'fb')
        + box(bx + bw - 1, y + h * 0.24, w * 0.06, h * 0.17, w * 0.02) + box(bx, by, bw, bh, w * 0.24);
    },
  },
  round: {
    pad: (w) => { const b = Math.max(5, w * 0.08), s = w * 0.13; return [b + s, b, b + s, b]; },
    r: (w) => w / 2,
    draw: ({ H, x, y, w, h }) => {
      const b = Math.max(5, w * 0.08), cx = x + w / 2, a = w * 0.27;
      return line(`M${cx - a} ${y + b}L${cx - a * 0.85} 0H${cx + a * 0.85}L${cx + a} ${y + b}M${cx - a} ${y + h - b}L${cx - a * 0.85} ${H}H${cx + a * 0.85}L${cx + a} ${y + h - b}`, 'fb') + dot(cx, y + h / 2, w / 2 + b, 'fb');
    },
  },
  phone: {
    pad: (w) => { const b = Math.max(3, w * 0.034); return [b, b + 1.5, b, b + 1.5]; },
    r: (w) => w * 0.115,
    draw: ({ W, H, x, w, h }) => line(`M${W - 0.75} ${H * 0.23}v${h * 0.09}M.75 ${H * 0.19}v${h * 0.055}M.75 ${H * 0.265}v${h * 0.055}`, 'fk') + box(1.5, 0, W - 3, H, w * 0.115 + x - 1.5),
  },
  foldable: {
    pad: (w) => { const b = Math.max(3, w * 0.02); return [b, b, b, b]; },
    r: (w) => w * 0.03,
    draw: ({ W, H, x, w }) => { const c = W / 2, g = Math.max(2, w * 0.012); return box(0, 0, W, H, w * 0.03 + x) + line(`M${c - g} 0v${x}M${c + g} 0v${x}M${c - g} ${H}v${-x}M${c + g} ${H}v${-x}`); },
  },
  tablet: {
    pad: (w) => { const b = Math.max(4, w * 0.028); return [b, b, b, b]; },
    r: (w) => w * 0.014,
    draw: ({ W, H, x, w }) => box(0, 0, W, H, w * 0.014 + x) + dot(W / 2, x / 2, Math.max(0.7, w * 0.0025), 'fd'),
  },
  window: {
    pad: (w) => [Math.max(9, Math.min(26, w * 0.028)), 1, 1, 1],
    r: () => 0, rBottom: 5,
    draw: ({ W, H, y }) => box(0, 0, W, H, 6) + [1, 2, 3].map((i) => dot(y * 0.62 * i, y / 2, Math.min(4, y * 0.15), 'fd')).join(''),
  },
  terminal: {
    pad: (w) => [Math.max(9, Math.min(26, w * 0.032)), 1, 1, 1],
    r: () => 0, rBottom: 3,
    draw: ({ W, H, y }) => { const t = y * 0.24, m = y / 2; return box(0, 0, W, H, 4) + line(`M${y * 0.5} ${m - t}l${t} ${t}l${-t} ${t}M${y * 0.95} ${m + t}h${t * 1.8}`, 'fk'); },
  },
  dash: {
    pad: (w) => { const b = Math.max(6, w * 0.026); return [b * 1.2, b * 1.7, b * 1.2, b * 1.7]; },
    r: (w) => w * 0.012,
    draw: ({ W, H, x, y }) => line(`M${W * 0.05} ${y * 0.45}C${W * 0.3} ${-y * 0.15} ${W * 0.7} ${-y * 0.15} ${W * 0.95} ${y * 0.45}Q${W} ${y * 0.6} ${W} ${y * 1.8}L${W - x * 0.2} ${H - y * 1.1}Q${W - x * 0.3} ${H} ${W - x * 1.2} ${H}H${x * 1.2}Q${x * 0.3} ${H} ${x * 0.2} ${H - y * 1.1}L0 ${y * 1.8}Q0 ${y * 0.6} ${W * 0.05} ${y * 0.45}Z`, 'fb'),
  },
  tv: {
    pad: (w) => { const b = Math.max(2, w * 0.008); return [b, b, b + w * 0.026, b]; },
    r: () => 1,
    draw: ({ W, H, y, h }) => { const b = y * 2 + h, f = H - b; return line(`M${W * 0.2} ${b}L${W * 0.2 - f} ${H - 0.5}M${W * 0.8} ${b}L${W * 0.8 + f} ${H - 0.5}`, 'fk') + box(0, 0, W, b, 3); },
  },
  handheld: {
    pad: (w) => [w * 0.022, w * 0.125, w * 0.022, w * 0.125],
    r: () => 2,
    draw: ({ W, H, x, h }) => {
      const c = x * 0.5, r = x * 0.2, a = x * 0.085, d = x * 0.21;
      const abxy = (cx, cy) => [[0, -1], [1, 0], [0, 1], [-1, 0]].map(([i, j]) => dot(cx + i * d, cy + j * d, a)).join('');
      return box(0, 0, W, H, x * 0.62) + dot(c, H * 0.3, r) + dot(c, H * 0.3, r * 0.55)
        + line(`M${c - d} ${H * 0.58}h${d * 2}M${c} ${H * 0.58 - d}v${d * 2}`, 'fk')
        + abxy(W - c, H * 0.3) + dot(W - c, H * 0.58, r) + dot(W - c, H * 0.58, r * 0.55);
    },
  },
  visor: {
    pad: (w) => { const b = Math.max(6, w * 0.026); return [b, b * 1.3, b * 1.9, b * 1.3]; },
    r: (w) => w * 0.045,
    draw: ({ W, H, y, w }) => {
      const r = w * 0.075, nx = W * 0.09, nh = y * 1.5, c = W / 2;
      return line(`M${r} 0H${W - r}Q${W} 0 ${W} ${r}V${H - r * 1.2}Q${W} ${H} ${W - r * 1.2} ${H}H${c + nx * 1.5}C${c + nx * 0.8} ${H} ${c + nx * 0.7} ${H - nh} ${c} ${H - nh}S${c - nx * 0.8} ${H} ${c - nx * 1.5} ${H}H${r * 1.2}Q0 ${H} 0 ${H - r * 1.2}V${r}Q0 0 ${r} 0Z`, 'fb');
    },
  },
  kiosk: {
    pad: (w, h) => { const b = Math.max(4, w * 0.035); return [b, b, b + h * 0.085, b]; },
    r: () => 1,
    draw: ({ W, H, x, y, h }) => { const b = y * 2 + h; return line(`M${W * 0.4} ${b}V${H - 0.75}M${W * 0.6} ${b}V${H - 0.75}M${W * 0.2} ${H - 0.75}H${W * 0.8}`, 'fk') + box(0, 0, W, b, x * 1.1); },
  },
  hub: {
    pad: (w) => { const b = Math.max(5, w * 0.032); return [b, b, b + w * 0.04, b]; },
    r: (w) => w * 0.012,
    draw: ({ W, H, x, y, h }) => { const b = y * 2 + h; return line(`M${W * 0.16} ${b - 2}L${W * 0.11} ${H - 0.5}H${W * 0.89}L${W * 0.84} ${b - 2}`, 'fb') + box(0, 0, W, b, x * 1.2) + dot(W / 2, y / 2, Math.max(0.8, y * 0.09), 'fd'); },
  },
  ereader: {
    pad: (w) => { const b = Math.max(5, w * 0.055); return [b, b, b * 2.1, b]; },
    r: () => 0,
    draw: ({ W, H, x, y, h }) => box(0, 0, W, H, x * 0.7) + line(`M${W / 2 - W * 0.05} ${(H + y + h) / 2}h${W * 0.1}`, 'fk'),
  },
  rack: {
    pad: (w) => { const b = Math.max(4, w * 0.014), e = Math.max(9, w * 0.036); return [b, e, b, e]; },
    r: () => 1,
    draw: ({ W, H, x }) => {
      const s = Math.min(6, x * 0.24), slot = (cx, cy) => dot(cx, cy, s) + line(`M${cx - s * 0.6} ${cy + s * 0.6}L${cx + s * 0.6} ${cy - s * 0.6}`);
      return box(0, 0, W, H, 2) + [[x / 2, x * 0.7], [W - x / 2, x * 0.7], [x / 2, H - x * 0.7], [W - x / 2, H - x * 0.7]].map(([a, b]) => slot(a, b)).join('');
    },
  },
  // A component cropped tighter than its device is shown as an offcut: no body, just an edge.
  cut: { pad: () => [1, 1, 1, 1], r: () => 7, draw: ({ W, H }) => box(0, 0, W, H, 8) },
};

export function frameKind(item, device) {
  if (item.cropped && item.picture) return 'cut'; // the picture shows the component alone, without a screen around it
  const { w, h } = item.viewport, d = device.viewport;
  if (device.frame === 'watch' && Math.abs(w / h - 1) < 0.03 && /\bround\b/i.test([...item.tags, ...item.aka].join(' '))) return 'round';
  let off = (w / h) / (d.w / d.h);
  if (/tablet|ereader/.test(device.frame) && (w > h) !== (d.w > d.h)) off = (h / w) / (d.w / d.h); // simply turned on its side
  return off > 0.86 && off < 1.16 && FRAMES[device.frame] ? device.frame : 'cut';
}

export const isWide = (item) => !!item.web || item.viewport.w / item.viewport.h > 1.12;

/** Builds the frame once. Call .fit(maxW, maxH, maxScale) whenever the space changes. */
export function buildFrame(item, device) {
  const kind = frameKind(item, device), f = FRAMES[kind], { w, h } = item.viewport;
  const el = document.createElement('div');
  el.className = `dv dv-${kind}`;
  el.innerHTML = '<svg class="dv-body" aria-hidden="true" focusable="false"></svg><div class="dv-screen"><div class="dv-inner"></div></div>';
  const [svg, screen] = el.children, inner = screen.firstChild;
  inner.style.cssText = `width:${w}px;height:${h}px`;
  let last = '';
  return {
    el, screen, inner, scale: 1,
    fit(maxW, maxH, maxScale = 1) {
      let s = Math.min(maxScale, maxW / w, maxH / h);
      for (let i = 0; i < 4; i++) { // padding depends on the scale, so settle on it
        const [t, r, b, l] = f.pad(w * s, h * s);
        s = Math.max(0.02, Math.min(maxScale, (maxW - l - r) / w, (maxH - t - b) / h));
      }
      const sw = w * s, sh = h * s, [t, r, b, l] = f.pad(sw, sh), W = sw + l + r, H = sh + t + b;
      const sig = `${n(W)}x${n(H)}`;
      if (sig === last) return this;
      last = sig;
      this.scale = s; this.width = W; this.height = H;
      el.style.cssText = `width:${n(W)}px;height:${n(H)}px`;
      svg.setAttribute('viewBox', `0 0 ${n(W)} ${n(H)}`);
      svg.innerHTML = f.draw({ W, H, x: l, y: t, w: sw, h: sh });
      const rad = n(f.r(sw));
      screen.style.cssText = `left:${n(l)}px;top:${n(t)}px;width:${n(sw)}px;height:${n(sh)}px;border-radius:${f.rBottom ? `0 0 ${f.rBottom}px ${f.rBottom}px` : `${rad}px`}`;
      inner.style.transform = `scale(${s})`;
      return this;
    },
  };
}
