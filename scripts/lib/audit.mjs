// Functions that run inside the page. install(page) puts them on window.__hfAudit before any demo code.
export async function installAudit(context) { await context.addInitScript(source); }

function source() {
  const INTERACTIVE = 'button, a[href], input:not([type=hidden]), select, textarea, summary, [contenteditable=""], [contenteditable=true], [tabindex]:not([tabindex="-1"]), ' +
    ['button', 'link', 'slider', 'switch', 'checkbox', 'radio', 'tab', 'option', 'menuitem', 'menuitemradio', 'menuitemcheckbox', 'spinbutton', 'combobox', 'textbox', 'searchbox', 'treeitem', 'gridcell'].map((r) => `[role=${r}]`).join(', ');

  const visible = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return false;
    if (el.closest('[inert]')) return false;
    if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true, contentVisibilityAuto: true })) return false;
    return r.right > 0 && r.bottom > 0 && r.left < innerWidth && r.top < innerHeight;
  };
  const describe = (el) => {
    if (!el || el === document.body || el === document.documentElement) return 'body';
    const cls = typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/)[0] : '';
    const nm = name(el);
    return `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : cls}${nm ? ` "${nm.slice(0, 50)}"` : ''}`;
  };
  const byIds = (ids) => ids.split(/\s+/).map((id) => document.getElementById(id)?.textContent ?? '').join(' ').trim();
  function textOf(el) {
    let s = '';
    for (const n of el.childNodes) {
      if (n.nodeType === 3) s += n.data;
      else if (n.nodeType === 1 && n.getAttribute('aria-hidden') !== 'true') s += ' ' + (n.getAttribute('aria-label') || n.getAttribute('alt') || textOf(n)) + ' ';
    }
    return s.replace(/\s+/g, ' ').trim();
  }
  // Approximates the accessible name computation closely enough to find missing labels.
  function name(el) {
    const by = el.getAttribute('aria-labelledby');
    if (by && byIds(by)) return byIds(by);
    const label = el.getAttribute('aria-label');
    if (label?.trim()) return label.trim();
    if (el.labels?.length) { const t = [...el.labels].map(textOf).join(' ').trim(); if (t) return t; }
    if (el.matches('input[type=submit], input[type=button], input[type=reset]') && el.value) return el.value;
    if (!el.matches('input, select, textarea, [role=slider], [role=textbox], [role=combobox], [role=spinbutton]')) { const t = textOf(el); if (t) return t; }
    return (el.getAttribute('alt') || el.getAttribute('title') || el.getAttribute('placeholder') || '').trim();
  }
  const interactive = () => [...document.querySelectorAll(INTERACTIVE)].filter((el) => visible(el) && !el.closest('[aria-hidden=true]'));
  const disabled = (el) => el.matches(':disabled') || !!el.closest('[aria-disabled=true]');

  // Walks outwards from the centre, so hit areas enlarged with padding, labels or pseudo-elements count.
  function hitSize(el) {
    const r = el.getBoundingClientRect();
    const cx = Math.min(innerWidth - 1, Math.max(0, r.left + r.width / 2)), cy = Math.min(innerHeight - 1, Math.max(0, r.top + r.height / 2));
    const owns = (x, y) => {
      const hit = document.elementFromPoint(x, y);
      return !!hit && (el.contains(hit) || [...(el.labels ?? [])].some((l) => l.contains(hit)));
    };
    if (!owns(cx, cy)) return { w: Math.round(r.width), h: Math.round(r.height), covered: true };
    const reach = (dx, dy) => { let n = 0; while (n < 400 && owns(cx + dx * (n + 1), cy + dy * (n + 1))) n++; return n; };
    const w = Math.max(r.width, reach(1, 0) + reach(-1, 0) + 1), h = Math.max(r.height, reach(0, 1) + reach(0, -1) + 1);
    return { w: Math.round(w), h: Math.round(h) };
  }
  const inlineLink = (el) => el.matches('a[href]') && getComputedStyle(el).display === 'inline' && el.parentElement && textOf(el.parentElement).length > textOf(el).length + 8;

  function targets() {
    return interactive().filter((el) => !disabled(el)).map((el) => {
      const s = hitSize(el);
      // A focusable reading or scrolling region is not something you aim at.
      const passive = !el.matches('button, a[href], input, select, textarea, summary, [role]') || el.matches('[role=region], [role=group], [role=img], [role=application], [role=document], [role=log], [role=list], [role=listbox], [role=grid], [role=tabpanel]');
      return { el: describe(el), w: s.w, h: s.h, min: Math.min(s.w, s.h), covered: !!s.covered, exempt: inlineLink(el) || passive };
    });
  }
  const unlabelled = () => interactive().filter((el) => !name(el)).map(describe);

  /* ---- contrast ---- */
  const cv = document.createElement('canvas'); cv.width = cv.height = 1;
  const cx2d = cv.getContext('2d', { willReadFrequently: true });
  const cache = new Map();
  const rgba = (css) => {
    if (cache.has(css)) return cache.get(css);
    cx2d.clearRect(0, 0, 1, 1); cx2d.fillStyle = '#000'; cx2d.fillStyle = css; cx2d.fillRect(0, 0, 1, 1);
    const d = cx2d.getImageData(0, 0, 1, 1).data, out = [d[0], d[1], d[2], d[3] / 255];
    cache.set(css, out); return out;
  };
  const over = (top, under) => [0, 1, 2].map((i) => top[i] * top[3] + under[i] * (1 - top[3])).concat(1);
  const lum = (c) => { const f = c.slice(0, 3).map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2]; };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const opacityOf = (el) => { let o = 1; for (let n = el; n && n.nodeType === 1; n = n.parentElement) o *= parseFloat(getComputedStyle(n).opacity); return o; };

  // Colour behind a point, from the real paint stack. null = a gradient, image or canvas, which this cannot judge.
  function backdrop(el, x, y) {
    const stack = document.elementsFromPoint(x, y);
    const at = stack.findIndex((n) => n === el || el.contains(n));
    if (at < 0) return undefined; // covered or clipped
    const layers = [];
    for (const n of stack.slice(at)) {
      const st = getComputedStyle(n);
      if (n.matches('canvas, img, video, image, iframe')) return null;
      let c;
      if (n instanceof SVGElement && !(n instanceof SVGSVGElement)) {
        if (n === el || n.matches('text, tspan, g')) continue;
        if (st.fill.startsWith('url')) return null;
        c = st.fill === 'none' ? [0, 0, 0, 0] : rgba(st.fill).slice();
        c[3] *= parseFloat(st.fillOpacity);
      } else {
        if (st.backgroundImage !== 'none' && st.backgroundClip !== 'text') return null;
        c = rgba(st.backgroundColor).slice();
      }
      c[3] *= opacityOf(n);
      if (c[3] > 0) layers.push(c);
      if (c[3] > 0.99) break;
    }
    return layers.reduceRight((under, top) => over(top, under), rgba(getComputedStyle(document.documentElement).backgroundColor)[3] ? rgba(getComputedStyle(document.documentElement).backgroundColor) : [255, 255, 255, 1]);
  }

  function contrast() {
    const style = document.createElement('style');
    style.textContent = '*{pointer-events:auto!important}';
    document.head.append(style);
    const seen = new Set(), out = { min: null, checked: 0, unmeasured: 0, low: [] };
    try {
      const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (walk.nextNode()) {
        const node = walk.currentNode, el = node.parentElement;
        if (!node.data.trim() || !el || el.closest('script, style, template, [data-hf-live], option') || !visible(el) || disabled(el)) continue;
        const range = document.createRange(); range.selectNodeContents(node);
        const r = [...range.getClientRects()].find((q) => q.width > 1 && q.height > 1);
        if (!r) continue;
        const x = r.left + r.width / 2, y = r.top + r.height / 2;
        if (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight) continue;
        const st = getComputedStyle(el), svg = el instanceof SVGElement;
        const size = parseFloat(st.fontSize), bold = parseInt(st.fontWeight, 10) >= 700;
        const fg = rgba(svg ? st.fill : st.webkitTextFillColor || st.color).slice();
        fg[3] *= opacityOf(el);
        if (fg[3] < 0.05) continue;
        const bg = backdrop(el, x, y);
        if (bg === undefined) continue;
        if (bg === null) { out.unmeasured++; continue; }
        const need = size >= 24 || (size >= 18.66 && bold) ? 3 : 4.5;
        const got = Math.round(ratio(over(fg, bg), bg) * 100) / 100;
        out.checked++;
        // Normalised to the 4.5 scale so large text at 3:1 does not look like a failure.
        const norm = need === 3 ? Math.round(got * 150) / 100 : got;
        if (out.min === null || norm < out.min) out.min = norm;
        if (got < need) { const text = node.data.trim().slice(0, 30), k = `${text}|${got}`; if (!seen.has(k)) { seen.add(k); out.low.push({ text, ratio: got, need, el: describe(el), px: Math.round(size) }); } }
      }
    } finally { style.remove(); }
    out.low.sort((a, b) => a.ratio - b.ratio);
    return out;
  }

  const smallText = (min) => {
    const found = new Map();
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const el = walk.currentNode.parentElement;
      if (!walk.currentNode.data.trim() || !el || el instanceof SVGElement || el.closest('script, style, template, [data-hf-live]') || !visible(el)) continue;
      const px = parseFloat(getComputedStyle(el).fontSize);
      if (px < min - 0.01) found.set(`${px}|${walk.currentNode.data.trim().slice(0, 24)}`, { px: Math.round(px * 10) / 10, text: walk.currentNode.data.trim().slice(0, 24) });
    }
    return [...found.values()].sort((a, b) => a.px - b.px);
  };

  window.__hfAudit = {
    describe, name, interactive, targets, unlabelled, contrast, smallText,
    focus: () => { const el = document.activeElement; return { el: describe(el), value: el?.getAttribute?.('aria-valuetext') ?? el?.getAttribute?.('aria-valuenow') ?? (el && 'value' in el && el.type !== 'password' && typeof el.value === 'string' && el.value ? el.value.slice(0, 80) : undefined) }; },
    announced: () => [...document.querySelectorAll('[aria-live]:not([aria-live=off]), [role=status], [role=alert], [role=log]')].map((n) => n.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean),
    overflow: () => ({ x: document.documentElement.scrollWidth - document.documentElement.clientWidth, y: document.documentElement.scrollHeight - document.documentElement.clientHeight }),
  };
}
