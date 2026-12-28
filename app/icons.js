// Device silhouettes. All fourteen share one 60x46 box and one ground line (y = 43),
// drawn at relative size so the row reads as a line-up: a watch is small, a TV is not.
// .d = body (outlined), .s = screen (tinted), .k = detail strokes.
const D = {
  watch: '<path class="d" d="M25.5 20l1.4-7h6.2l1.4 7M25.5 36l1.4 7h6.2l1.4-7"/><rect class="d s" x="22" y="19" width="16" height="18" rx="5"/><path class="k" d="M40 25v4"/>',
  phone: '<rect class="d s" x="21.5" y="11" width="17" height="32" rx="4"/><path class="k" d="M27.5 39.5h5"/>',
  foldable: '<path class="d s" d="M30 13L15.8 10.4a1.6 1.6 0 0 0-1.8 1.6v26.3a1.6 1.6 0 0 0 1.4 1.6L30 43l14.6-3.1a1.6 1.6 0 0 0 1.4-1.6V12a1.6 1.6 0 0 0-1.8-1.6z"/><path class="k" d="M30 13v30"/>',
  tablet: '<rect class="d s" x="8" y="13" width="38" height="30" rx="3.5"/><path class="d" d="M51 15v24l1.7 4 1.7-4V15z"/>',
  desktop: '<rect class="d s" x="6" y="8" width="48" height="29" rx="2.5"/><path class="d" d="M26 37l-1.5 6h11L34 37M20 43h20"/><path class="k" d="M6 13.5h48"/>',
  car: '<path class="d" d="M2 43V27c0-4 3-7 8-7.6 13-1.6 27-1.6 40 0 5 .6 8 3.6 8 7.6v16"/><rect class="d s" x="25" y="23.5" width="28" height="15" rx="2"/><path class="d" d="M4.5 43a10.5 10.5 0 0 1 21 0"/><path class="k" d="M10 43a5 5 0 0 1 10 0"/>',
  tv: '<rect class="d s" x="1.5" y="6" width="57" height="33" rx="1.8"/><path class="d" d="M13 39l-3 4M47 39l3 4"/>',
  console: '<path class="d" d="M13 20h34c5 0 9 3.6 9.6 8.4l1 8.6c.5 4-2 6-4.6 6-3 0-4.6-2.6-6-5H13c-1.4 2.4-3 5-6 5-2.6 0-5.1-2-4.6-6l1-8.6C4 23.6 8 20 13 20z"/><rect class="d s" x="17" y="23.5" width="26" height="14.5" rx="1.5"/><path class="k" d="M10 26v6M7 29h6"/><circle class="f" cx="50" cy="26.8" r="1.2"/><circle class="f" cx="50" cy="31.2" r="1.2"/>',
  spatial: '<path class="d s" d="M14 19h32c6 0 10 4 10 10.5S52 42 46.5 42c-5 0-6.5-1.8-9.5-4.6-2.2-2-4-3-7-3s-4.8 1-7 3C20 40.2 18.5 42 13.5 42 8 42 4 36 4 29.5S8 19 14 19z"/><path class="k" d="M4.5 27C2.5 27 1.5 28 1.5 29.5M55.5 27c2 0 3 1 3 2.5"/>',
  kiosk: '<rect class="d s" x="18.5" y="2" width="23" height="29" rx="2"/><path class="d" d="M27 31v10M33 31v10M19 43h22"/><path class="k" d="M24 26.5h12"/>',
  home: '<rect class="d s" x="11" y="16" width="38" height="23" rx="3"/><path class="d" d="M17 39l-2.5 4h31L43 39"/><circle class="f" cx="30" cy="19" r=".9"/>',
  eink: '<rect class="d" x="18" y="12" width="24" height="31" rx="2.5"/><rect class="s" x="21" y="15" width="18" height="22"/><path class="k" d="M23.5 19h13M23.5 23h13M23.5 27h13M23.5 31h8"/>',
  terminal: '<rect class="d s" x="8" y="13" width="44" height="30" rx="2.5"/><path class="k" d="M14 21l5 4.5-5 4.5M22 30.5h8"/>',
  panel: '<rect class="d" x="5" y="12" width="50" height="31" rx="1.5"/><circle class="d s" cx="20" cy="25" r="8"/><path class="k" d="M20 25l4.5-4.5"/><rect class="s d" x="33.5" y="17" width="16" height="9.5"/><circle class="d" cx="36.5" cy="34.5" r="3"/><circle class="d" cx="46.5" cy="34.5" r="3"/><path class="k" d="M9 38h15"/>',
};

export const deviceIcon = (key) =>
  `<svg class="dev" viewBox="0 0 60 46" aria-hidden="true" focusable="false">${D[key] ?? D.desktop}</svg>`;

// Left edge and width of each drawing, for small inline use where the shared box would leave gaps.
const TIGHT = { watch: [20, 23], phone: [20, 20], foldable: [12, 36], tablet: [6, 50], desktop: [4, 52], kiosk: [16, 28], home: [9, 42], eink: [16, 28], terminal: [6, 48], panel: [3, 54] };
export const deviceGlyph = (key) => {
  const [x, w] = TIGHT[key] ?? [0, 60];
  return `<svg class="dev glyph" viewBox="${x} 0 ${w} 46" style="aspect-ratio:${w}/46" aria-hidden="true" focusable="false">${D[key] ?? D.desktop}</svg>`;
};

const U = {
  search: '<circle cx="8.5" cy="8.5" r="5.5"/><path d="M12.6 12.6L17 17"/>',
  close: '<path d="M4.5 4.5l11 11M15.5 4.5l-11 11"/>',
  prev: '<path d="M12.5 4L6.5 10l6 6"/>',
  next: '<path d="M7.5 4l6 6-6 6"/>',
  up: '<path d="M4.5 12.5L10 7l5.5 5.5"/>',
  down: '<path d="M4.5 7.5L10 13l5.5-5.5"/>',
  menu: '<path d="M3 5.5h14M3 10h14M3 14.5h14"/>',
  filter: '<path d="M3 5.5h14M5.5 10h9M8 14.5h4"/>',
  shuffle: '<path d="M3 6h2.5c4 0 5 8 9 8H17M3 14h2.5c1.5 0 2.6-1.2 3.5-2.7M11 8.7C11.9 7.2 13 6 14.5 6H17M15 4l2 2-2 2M15 12l2 2-2 2"/>',
  copy: '<rect x="7" y="7" width="9.5" height="9.5" rx="1.5"/><path d="M13 7V5a1.5 1.5 0 0 0-1.5-1.5H5A1.5 1.5 0 0 0 3.5 5v6.5A1.5 1.5 0 0 0 5 13h2"/>',
  out: '<path d="M8 4.5H4.5v11h11V12M11.5 4h4.5v4.5M15.5 4.5L9 11"/>',
  reload: '<path d="M16 10a6 6 0 1 1-1.8-4.3M16 3.5V7h-3.5"/>',
  mic: '<rect x="7.5" y="2.5" width="5" height="9" rx="2.5"/><path d="M4.5 9.5a5.5 5.5 0 0 0 11 0M10 15v2.5"/>',
  tick: '<path d="M4 10.5l4 4 8-9"/>',
};
export const icon = (key) => `<svg class="ic" viewBox="0 0 20 20" aria-hidden="true" focusable="false">${U[key]}</svg>`;
