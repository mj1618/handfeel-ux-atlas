/* handfeel-ux-library behaviours for the ui- classes. Load it in <head> after demo.js, not deferred.
   Declarative: add the attribute, no set-up call, and markup added later works too. Reference with snippets: kit/ui.md.

   Contents: helpers, icons, overlays, menus, dialogs, tabs, option lists, comboboxes, dates, small inputs, tables, tree, chart, toast, start. */
(() => {
  'use strict';

  /* sync:start (written by sync-icons.mjs) */
  const ICONS = {
    "search": '<circle cx="9" cy="9" r="5.25"/><path d="m13 13 4 4"/>',
    "plus": '<path d="M10 4v12M4 10h12"/>',
    "minus": '<path d="M4 10h12"/>',
    "check": '<path d="m4.5 10.5 3.75 3.75 7.25-8.5"/>',
    "x": '<path d="m5 5 10 10M15 5 5 15"/>',
    "chevron-down": '<path d="m6 8 4 4 4-4"/>',
    "chevron-up": '<path d="m6 12 4-4 4 4"/>',
    "chevron-right": '<path d="m8 6 4 4-4 4"/>',
    "chevron-left": '<path d="m12 6-4 4 4 4"/>',
    "up-down": '<path d="m6.75 7.75 3.25-3.25 3.25 3.25M6.75 12.25 10 15.5l3.25-3.25"/>',
    "arrow-up": '<path d="M10 16V4M5.5 8.5 10 4l4.5 4.5"/>',
    "arrow-down": '<path d="M10 4v12M5.5 11.5 10 16l4.5-4.5"/>',
    "arrow-right": '<path d="M4 10h12M11.5 5.5 16 10l-4.5 4.5"/>',
    "external": '<path d="M6 14 14.5 5.5M8 5h7v7"/>',
    "more": '<g fill="currentColor" stroke="none"><circle cx="4.5" cy="10" r="1.35"/><circle cx="10" cy="10" r="1.35"/><circle cx="15.5" cy="10" r="1.35"/></g>',
    "menu": '<path d="M3 6h14M3 10h14M3 14h14"/>',
    "home": '<path d="M3.25 9 10 3.25 16.75 9v7.25h-4.5v-4.5h-4.5v4.5h-4.5z"/>',
    "inbox": '<path d="M3 11.5 5 4h10l2 7.5V16H3z"/><path d="M3 11.5h4a3 3 0 0 0 6 0h4"/>',
    "box": '<path d="M3.25 6.5 10 3l6.75 3.5v7L10 17l-6.75-3.5z"/><path d="M3.25 6.5 10 10l6.75-3.5M10 10v7"/>',
    "tag": '<path d="M3.25 3.25h6L17 11l-6 6-7.75-7.75z"/><circle cx="6.75" cy="6.75" r=".9" fill="currentColor" stroke="none"/>',
    "user": '<circle cx="10" cy="6.75" r="3.25"/><path d="M3.75 16.75c.5-3.25 3-5 6.25-5s5.75 1.75 6.25 5"/>',
    "users": '<circle cx="7.5" cy="7" r="3"/><path d="M2 16.25c.4-3 2.5-4.75 5.5-4.75s5.1 1.75 5.5 4.75M12.75 4.25a3 3 0 0 1 0 5.5M14.75 11.75c1.8.6 3 2.15 3.25 4.5"/>',
    "chart": '<path d="M3 3.5V17h14"/><path d="M6.75 13.5v-3M10.5 13.5v-7M14.25 13.5V9"/>',
    "settings": '<path d="M3 6h6M13 6h4M3 14h3M10 14h7"/><circle cx="11" cy="6" r="2"/><circle cx="8" cy="14" r="2"/>',
    "bell": '<path d="M5 13.75V9a5 5 0 0 1 10 0v4.75l1.25 1H3.75z"/><path d="M8.25 17.25h3.5"/>',
    "calendar": '<rect x="3.25" y="4.5" width="13.5" height="12.25" rx="1.5"/><path d="M3.25 8.5h13.5M7 2.75v3.5M13 2.75v3.5"/>',
    "clock": '<circle cx="10" cy="10" r="7"/><path d="M10 6v4.25l2.75 1.75"/>',
    "mail": '<rect x="2.75" y="4.25" width="14.5" height="11.5" rx="1.5"/><path d="m3.25 5.5 6.75 5.25 6.75-5.25"/>',
    "lock": '<rect x="4" y="9" width="12" height="8" rx="1.5"/><path d="M6.75 9V6.5a3.25 3.25 0 0 1 6.5 0V9"/>',
    "key": '<circle cx="6.75" cy="13.25" r="3.5"/><path d="m9.25 10.75 7-7M13 7l2.5 2.5"/>',
    "eye": '<path d="M2 10c1.75-3.25 4.5-5 8-5s6.25 1.75 8 5c-1.75 3.25-4.5 5-8 5s-6.25-1.75-8-5z"/><circle cx="10" cy="10" r="2.25"/>',
    "eye-off": '<path d="M8 5.2A9 9 0 0 1 10 5c3.5 0 6.25 1.75 8 5a11 11 0 0 1-2.25 2.9M12.8 14.5A8 8 0 0 1 10 15c-3.5 0-6.25-1.75-8-5 .8-1.5 1.85-2.7 3.1-3.55M3.5 3.5l13 13"/>',
    "filter": '<path d="M3 5.5h14M5.75 10h8.5M8.5 14.5h3"/>',
    "sort": '<path d="M6.5 4v12M3.5 13l3 3 3-3M11.5 5.5H17M11.5 9.5h4M11.5 13.5H14"/>',
    "columns": '<rect x="3" y="4" width="14" height="12" rx="1.5"/><path d="M7.75 4v12M12.25 4v12"/>',
    "download": '<path d="M10 3.5v9M6 8.75l4 4 4-4M3.5 16.5h13"/>',
    "upload": '<path d="M10 12.75v-9M6 7.5l4-4 4 4M3.5 16.5h13"/>',
    "file": '<path d="M5 2.75h6.5L15.5 6.75v10.5H5z"/><path d="M11.25 3v4h4"/>',
    "receipt": '<path d="M4.5 3h11v14l-2.2-1.5L11.1 17l-2.2-1.5L6.7 17l-2.2-1.5z"/><path d="M7.5 7h5M7.5 10.5h5"/>',
    "paperclip": '<path d="m15.5 9.5-5.75 5.75a3.5 3.5 0 0 1-5-5l6.25-6.25a2.3 2.3 0 0 1 3.3 3.3l-6 6a1.15 1.15 0 0 1-1.65-1.65L11.75 6.5"/>',
    "printer": '<path d="M6 7V3h8v4M6 14H3.25V7h13.5v7H14"/><path d="M6 11.5h8V17H6z"/>',
    "truck": '<path d="M2 5h9.5v9M11.5 8h3.25L18 11v3h-1.5M12.5 14h-5M3.5 14H2V5"/><circle cx="5.5" cy="14.5" r="1.9"/><circle cx="14.5" cy="14.5" r="1.9"/>',
    "card": '<rect x="2.5" y="4.25" width="15" height="11.5" rx="1.75"/><path d="M2.5 8.25h15M5.5 12.5H9"/>',
    "bank": '<path d="M3 7.5 10 3l7 4.5zM4.75 7.5v6M8.25 7.5v6M11.75 7.5v6M15.25 7.5v6M3 16.5h14"/>',
    "edit": '<path d="M3.5 16.5l.75-3.75L13 4l3 3-8.75 8.75z"/><path d="m11 6 3 3"/>',
    "trash": '<path d="M3.5 5.75h13M7.75 5.5V3.25h4.5V5.5M5 5.75l.75 11h8.5l.75-11M8.5 9v4.5M11.5 9v4.5"/>',
    "copy": '<rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M13 7V3H3v10h4"/>',
    "link": '<path d="M8.25 11.75a3.2 3.2 0 0 0 4.6 0l3-3a3.25 3.25 0 0 0-4.6-4.6l-1 1M11.75 8.25a3.2 3.2 0 0 0-4.6 0l-3 3a3.25 3.25 0 0 0 4.6 4.6l1-1"/>',
    "info": '<circle cx="10" cy="10" r="7"/><path d="M10 9.25v4.25"/><circle cx="10" cy="6.5" r=".95" fill="currentColor" stroke="none"/>',
    "alert": '<path d="M10 3.25 17.75 16.5H2.25z"/><path d="M10 8.25v3.75"/><circle cx="10" cy="14.2" r=".85" fill="currentColor" stroke="none"/>',
    "check-circle": '<circle cx="10" cy="10" r="7"/><path d="m6.9 10.25 2.25 2.25 4-4.75"/>',
    "x-circle": '<circle cx="10" cy="10" r="7"/><path d="m7.5 7.5 5 5M12.5 7.5l-5 5"/>',
    "help": '<circle cx="10" cy="10" r="7"/><path d="M7.9 8a2.15 2.15 0 1 1 3.1 1.9c-.7.35-1 .75-1 1.5"/><circle cx="10" cy="13.6" r=".9" fill="currentColor" stroke="none"/>',
    "grip": '<g fill="currentColor" stroke="none"><circle cx="7.5" cy="5" r="1.2"/><circle cx="12.5" cy="5" r="1.2"/><circle cx="7.5" cy="10" r="1.2"/><circle cx="12.5" cy="10" r="1.2"/><circle cx="7.5" cy="15" r="1.2"/><circle cx="12.5" cy="15" r="1.2"/></g>',
    "store": '<path d="M4 9v7.75h12V9M3 7.25 4.25 3.25h11.5L17 7.25a2.33 2.33 0 0 1-4.67 0 2.33 2.33 0 0 1-4.66 0 2.33 2.33 0 0 1-4.67 0z"/><path d="M8 16.5v-4h4v4"/>',
    "globe": '<circle cx="10" cy="10" r="7"/><path d="M3 10h14M10 3c2.2 2 3.25 4.33 3.25 7S12.2 15 10 17c-2.2-2-3.25-4.33-3.25-7S7.8 5 10 3z"/>',
    "refresh": '<path d="M16.25 8.5A6.5 6.5 0 0 0 4.5 6.75M4 3.5v3.75h3.75M3.75 11.5a6.5 6.5 0 0 0 11.75 1.75M16 16.5v-3.75h-3.75"/>',
    "logout": '<path d="M8 3.5H3.5v13H8M8 10h9M13.5 6.5 17 10l-3.5 3.5"/>',
    "pause": '<circle cx="10" cy="10" r="7"/><path d="M8.25 7.5v5M11.75 7.5v5"/>',
    "command": '<path d="M7.5 7.5h5v5h-5zM7.5 7.5H5.75a2 2 0 1 1 1.75-1.9zM12.5 7.5V5.6a2 2 0 1 1 1.9 1.9zM12.5 12.5h1.9a2 2 0 1 1-1.9 1.9zM7.5 12.5v1.9a2 2 0 1 1-1.9-1.9z"/>',
    "arrow-left": '<path d="M16 10H4M8.5 5.5 4 10l4.5 4.5"/>',
    "chevrons-right": '<path d="m5.5 6 4 4-4 4M11 6l4 4-4 4"/>',
    "chevrons-left": '<path d="m14.5 6-4 4 4 4M9 6l-4 4 4 4"/>',
    "enter": '<path d="M16 4.5v5a2 2 0 0 1-2 2H4.5M8 7.75 4.25 11.5 8 15.25"/>',
    "undo": '<path d="M4 7.5h8a4 4 0 0 1 0 8H7.5M7.25 4 3.75 7.5l3.5 3.5"/>',
    "redo": '<path d="M16 7.5H8a4 4 0 0 0 0 8h4.5M12.75 4l3.5 3.5-3.5 3.5"/>',
    "maximize": '<path d="M11.5 3.5h5v5M8.5 16.5h-5v-5M16.25 3.75l-5 5M3.75 16.25l5-5"/>',
    "sidebar": '<rect x="3" y="4" width="14" height="12" rx="1.5"/><path d="M8 4v12"/>',
    "grid": '<rect x="3.5" y="3.5" width="5" height="5" rx="1"/><rect x="11.5" y="3.5" width="5" height="5" rx="1"/><rect x="3.5" y="11.5" width="5" height="5" rx="1"/><rect x="11.5" y="11.5" width="5" height="5" rx="1"/>',
    "board": '<rect x="3" y="3.75" width="3.75" height="12.5" rx="1"/><rect x="8.125" y="3.75" width="3.75" height="8" rx="1"/><rect x="13.25" y="3.75" width="3.75" height="10.25" rx="1"/>',
    "table": '<rect x="3" y="4" width="14" height="12" rx="1.5"/><path d="M3 8h14M3 12h14M8 8v8"/>',
    "list": '<path d="M7.5 5.5H17M7.5 10H17M7.5 14.5H17"/><circle cx="3.9" cy="5.5" r="1" fill="currentColor" stroke="none"/><circle cx="3.9" cy="10" r="1" fill="currentColor" stroke="none"/><circle cx="3.9" cy="14.5" r="1" fill="currentColor" stroke="none"/>',
    "list-number": '<path d="M8.5 5.5H17M8.5 10H17M8.5 14.5H17M3.25 4.5 4.5 3.75V7.25M3.25 12.75c.2-.6.65-.9 1.2-.9.7 0 1.15.4 1.15 1 0 .9-1.1 1.3-2.35 2.9h2.4"/>',
    "list-check": '<path d="M9 6h8M9 14h8M3 6l1.5 1.5L7 4.75M3 14l1.5 1.5L7 12.75"/>',
    "bold": '<path d="M6 4h4.75a2.9 2.9 0 0 1 0 5.8H6zM6 9.8h5.5a3.1 3.1 0 0 1 0 6.2H6z" stroke-width="1.9"/>',
    "italic": '<path d="M8.5 4h5M6.5 16h5M11.25 4l-2.5 12"/>',
    "underline": '<path d="M6 3.5V9a4 4 0 0 0 8 0V3.5M5 16.75h10"/>',
    "heading": '<path d="M5 4v12M15 4v12M5 10h10"/>',
    "quote": '<path d="M8.25 6C5.75 6.75 4.25 8.75 4.25 11.5v2.25h4v-4h-2M16 6c-2.5.75-4 2.75-4 5.5v2.25h4v-4h-2"/>',
    "code": '<path d="m6.5 6-4 4 4 4M13.5 6l4 4-4 4M11.25 4.5l-2.5 11"/>',
    "image": '<rect x="3" y="4" width="14" height="12" rx="1.5"/><circle cx="7" cy="8" r="1.25"/><path d="m3.5 15 4.25-4 2.75 2.5 2.5-2.25L17 14.5"/>',
    "video": '<rect x="2.5" y="5" width="10.5" height="10" rx="1.5"/><path d="m13 9 4.5-2.5v7L13 11"/>',
    "mic": '<rect x="7.5" y="2.75" width="5" height="9" rx="2.5"/><path d="M4.5 9.5a5.5 5.5 0 0 0 11 0M10 15v2.25"/>',
    "play": '<path d="M6.5 4.25v11.5L16 10z"/>',
    "stop": '<rect x="5" y="5" width="10" height="10" rx="1.5"/>',
    "folder": '<path d="M2.75 15.75V4.5h5l1.75 2.25h7.75v9z"/>',
    "folder-plus": '<path d="M2.75 15.75V4.5h5l1.75 2.25h7.75v9zM10 9v4.5M7.75 11.25h4.5"/>',
    "archive": '<path d="M2.75 4h14.5v3.5H2.75zM4 7.5V16h12V7.5M8 10.5h4"/>',
    "history": '<path d="M3.75 7A7 7 0 1 1 3 10.25M3.5 3.5V7H7M10 6.25V10.25L12.75 12"/>',
    "calendar-check": '<rect x="3.25" y="4.5" width="13.5" height="12.25" rx="1.5"/><path d="M3.25 8.5h13.5M7 2.75v3.5M13 2.75v3.5M7.5 12.5l1.75 1.75 3.25-3.5"/>',
    "star": '<path d="m10 3 2.15 4.5 4.85.65-3.55 3.4.9 4.85L10 14.05 5.65 16.4l.9-4.85L3 8.15l4.85-.65z"/>',
    "heart": '<path d="M10 16.5C5.5 13.25 3 10.75 3 7.75a3.6 3.6 0 0 1 7-1.25 3.6 3.6 0 0 1 7 1.25c0 3-2.5 5.5-7 8.75z"/>',
    "flag": '<path d="M5 17V3.5h10.5L13 7.25 15.5 11H5"/>',
    "bookmark": '<path d="M5.5 3.25h9V17L10 13.5 5.5 17z"/>',
    "pin": '<path d="M7 3.5h6M8 3.5v5L5.25 12h9.5L12 8.5v-5M10 12v5"/>',
    "map-pin": '<path d="M10 17.25c-3.5-3.5-5.25-6.25-5.25-8.75a5.25 5.25 0 0 1 10.5 0c0 2.5-1.75 5.25-5.25 8.75z"/><circle cx="10" cy="8.5" r="1.9"/>',
    "phone": '<path d="M4 3.25h3.25l1.5 4-2 1.5a10.5 10.5 0 0 0 4.5 4.5l1.5-2 4 1.5V16a1 1 0 0 1-1 1C9 16.5 3.5 11 3 4.25a1 1 0 0 1 1-1z"/>',
    "mobile": '<rect x="5.5" y="2.5" width="9" height="15" rx="1.75"/><path d="M9 14.75h2"/>',
    "laptop": '<rect x="4" y="4" width="12" height="8.75" rx="1.25"/><path d="M2 15.75h16"/>',
    "chat": '<path d="M3 4h14v10H9l-3.75 3v-3H3z"/>',
    "send": '<path d="M3.5 4 17 10 3.5 16l1.75-6zM5.25 10H11"/>',
    "at": '<circle cx="10" cy="10" r="2.9"/><path d="M12.9 7.25V11a2 2 0 0 0 4.1 0v-1a7 7 0 1 0-3 5.75"/>',
    "hash": '<path d="M7.75 3.5 6.25 16.5M13.75 3.5l-1.5 13M4 7.5h12.75M3.25 12.5H16"/>',
    "smile": '<circle cx="10" cy="10" r="7"/><path d="M7 11.75c.75 1.1 1.75 1.6 3 1.6s2.25-.5 3-1.6"/><circle cx="7.6" cy="8" r="0.95" fill="currentColor" stroke="none"/><circle cx="12.4" cy="8" r="0.95" fill="currentColor" stroke="none"/>',
    "thumb-up": '<path d="M3.25 9h3v7.25h-3zM6.25 9.25 9.5 3c1.2 0 2 .8 2 2v3h4.25c.8 0 1.35.7 1.2 1.5l-1 5.5a1.5 1.5 0 0 1-1.45 1.25H6.25"/>',
    "thumb-down": '<path d="M3.25 11h3V3.75h-3zM6.25 10.75 9.5 17c1.2 0 2-.8 2-2v-3h4.25c.8 0 1.35-.7 1.2-1.5l-1-5.5A1.5 1.5 0 0 0 14.5 3.75H6.25"/>',
    "sparkle": '<path d="M9 3.5c.6 4 2 5.5 6 6.25-4 .75-5.4 2.25-6 6.25-.6-4-2-5.5-6-6.25 4-.75 5.4-2.25 6-6.25zM15.5 2.75v3.5M13.75 4.5h3.5"/>',
    "bolt": '<path d="M11.25 2.75 4.5 11.25h5l-.75 6 6.75-8.5h-5z"/>',
    "bulb": '<path d="M7.5 13.75c-1.5-1-2.5-2.5-2.5-4.5a5 5 0 0 1 10 0c0 2-1 3.5-2.5 4.5zM8 16.75h4"/>',
    "sun": '<circle cx="10" cy="10" r="3.25"/><path d="M10 2.5v1.75M10 15.75v1.75M2.5 10h1.75M15.75 10h1.75M4.7 4.7l1.2 1.2M14.1 14.1l1.2 1.2M15.3 4.7l-1.2 1.2M5.9 14.1l-1.2 1.2"/>',
    "moon": '<path d="M16.75 12A7 7 0 0 1 8 3.25 7 7 0 1 0 16.75 12z"/>',
    "shield": '<path d="M10 2.75 16 5v4.75c0 3.5-2.25 6-6 7.5-3.75-1.5-6-4-6-7.5V5z"/><path d="m7.5 9.75 1.85 1.85 3.15-3.5"/>',
    "user-plus": '<circle cx="8" cy="7" r="3"/><path d="M2.5 16.25c.4-3 2.5-4.75 5.5-4.75s5.1 1.75 5.5 4.75M15.25 6v5M12.75 8.5h5"/>',
    "building": '<path d="M4 17V3.5h8V17M12 8h4v9M2.5 17h15M6.75 7h2.5M6.75 10h2.5M6.75 13h2.5"/>',
    "briefcase": '<rect x="2.75" y="6" width="14.5" height="10.25" rx="1.5"/><path d="M7 6V3.5h6V6M2.75 10.5h14.5M10 9.5v2"/>',
    "cash": '<rect x="2.5" y="5" width="15" height="10" rx="1.5"/><circle cx="10" cy="10" r="2.25"/><path d="M5.25 10h.01M14.75 10h.01" stroke-width="2"/>',
    "percent": '<path d="m5 15 10-10"/><circle cx="6" cy="6" r="2"/><circle cx="14" cy="14" r="2"/>',
    "cart": '<path d="M2.5 3.5h2.25L6.5 12.5h8.75l1.75-6.5H5.25"/><circle cx="7.25" cy="15.75" r="1.25"/><circle cx="14" cy="15.75" r="1.25"/>',
    "gift": '<path d="M3 7h14v3H3zM4.25 10v6.75h11.5V10M10 7v9.75M10 7C7 7 6 5.75 6 4.75 6 3 9 2.5 10 7c1-4.5 4-4 4-2.25C14 5.75 13 7 10 7z"/>',
    "barcode": '<path d="M3 5v10M6 5v10M8.25 5v10M11 5v10M14 5v10M17 5v10"/>',
    "trend-up": '<path d="m3 14 4.5-4.5 3 3L17 6M12.5 6H17v4.5"/>',
    "trend-down": '<path d="m3 6 4.5 4.5 3-3L17 14M12.5 14H17V9.5"/>',
    "pie": '<path d="M9 4a6.75 6.75 0 1 0 7 7H9z"/><path d="M12 2.75A6 6 0 0 1 17.25 8H12z"/>',
    "layers": '<path d="m10 3 7.25 3.75L10 10.5 2.75 6.75zM2.75 10.25 10 14l7.25-3.75M2.75 13.5 10 17.25l7.25-3.75"/>',
    "plug": '<path d="M7 2.75V6.5M13 2.75V6.5M4.75 6.5h10.5V9A5.25 5.25 0 0 1 4.75 9zM10 14.25v3"/>',
    "cloud": '<path d="M5.75 15.5a3.5 3.5 0 0 1-.25-7 5 5 0 0 1 9.5 1.25 2.9 2.9 0 0 1-.25 5.75z"/>',
    "offline": '<path d="M3 3l14 14M2.5 8.25A11 11 0 0 1 5.25 6.3M9 5a11 11 0 0 1 8.5 3.25M5.25 11.25A7 7 0 0 1 8 9.5M12.75 10a7 7 0 0 1 2 1.25M8 14a3 3 0 0 1 3.5-.25"/><circle cx="10" cy="16.25" r="0.9" fill="currentColor" stroke="none"/>',
    "wallet": '<path d="M15.5 6.5V4H4.25A1.5 1.5 0 0 0 2.75 5.5v9A1.5 1.5 0 0 0 4.25 16H17V6.5H4.25"/><path d="M14 11.25h.01" stroke-width="2.2"/>',
    "scissors": '<circle cx="5.5" cy="5.75" r="2.25"/><circle cx="5.5" cy="14.25" r="2.25"/><path d="M7.5 7 17 14.5M7.5 13 17 5.5"/>',
    "gear": '<circle cx="10" cy="10" r="2.5"/><path d="M8.7 2.75h2.6l.4 2 1.5.85 1.95-.65 1.3 2.25-1.55 1.35v1.9l1.55 1.35-1.3 2.25-1.95-.65-1.5.85-.4 2H8.7l-.4-2-1.5-.85-1.95.65-1.3-2.25 1.55-1.35v-1.9L3.55 7.2l1.3-2.25 1.95.65 1.5-.85z"/>',
    "circle": '<circle cx="10" cy="10" r="7"/>',
    "bell-off": '<path d="M5 13.75V9c0-.9.25-1.75.65-2.5M7.6 4.6A5 5 0 0 1 15 9v2.9M13.1 14.75H3.75L5 13.75M8.25 17.25h3.5M3.5 3.5l13 13"/>',
    "tablet": '<rect x="4" y="2.5" width="12" height="15" rx="1.75"/><path d="M9 14.75h2"/>',
    "monitor": '<rect x="2.75" y="3.5" width="14.5" height="10" rx="1.5"/><path d="M10 13.5v3M6.75 16.75h6.5"/>',
    "apps": '<g fill="currentColor" stroke="none"><circle cx="4.5" cy="4.5" r="1.45"/><circle cx="10" cy="4.5" r="1.45"/><circle cx="15.5" cy="4.5" r="1.45"/><circle cx="4.5" cy="10" r="1.45"/><circle cx="10" cy="10" r="1.45"/><circle cx="15.5" cy="10" r="1.45"/><circle cx="4.5" cy="15.5" r="1.45"/><circle cx="10" cy="15.5" r="1.45"/><circle cx="15.5" cy="15.5" r="1.45"/></g>'
  };
  const ART = {
    "box": '<ellipse cx="80" cy="106" rx="58" ry="5" fill="var(--a-shade)"/><path d="M44 58h72v42a4 4 0 0 1-4 4H48a4 4 0 0 1-4-4z" fill="var(--a-main)"/><path d="M80 58h36v42a4 4 0 0 1-4 4H80z" fill="color-mix(in oklab, var(--a-main) 84%, var(--a-ink))"/><path d="M44 58l-14 14 36 8 14-22z" fill="var(--a-soft)"/><path d="M116 58l14 14-36 8-14-22z" fill="var(--a-soft)"/><rect x="70" y="84" width="20" height="10" rx="2" fill="var(--a-paper)"/><path d="M80 44V28M62 46l-7-13M98 46l7-13" fill="none" stroke="var(--a-line)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="80" cy="20" r="3" fill="var(--a-sun)"/><circle cx="52" cy="27" r="2.5" fill="var(--a-warm)"/><circle cx="108" cy="27" r="2.5" fill="var(--a-leaf)"/>',
    "search": '<ellipse cx="80" cy="106" rx="58" ry="5" fill="var(--a-shade)"/><rect x="34" y="22" width="76" height="80" rx="5" fill="var(--a-paper)" stroke="var(--a-line)" stroke-width="1.5"/><rect x="44" y="34" width="12" height="12" rx="3" fill="var(--a-soft)"/><rect x="62" y="36" width="36" height="4" rx="2" fill="var(--a-line)"/><rect x="62" y="43" width="22" height="3" rx="1.5" fill="var(--a-shade)"/><rect x="44" y="54" width="12" height="12" rx="3" fill="var(--a-soft)"/><rect x="62" y="56" width="30" height="4" rx="2" fill="var(--a-line)"/><rect x="62" y="63" width="18" height="3" rx="1.5" fill="var(--a-shade)"/><rect x="44" y="74" width="12" height="12" rx="3" fill="var(--a-soft)"/><rect x="62" y="76" width="20" height="4" rx="2" fill="var(--a-line)"/><circle cx="104" cy="70" r="20" fill="var(--a-paper)" fill-opacity=".85" stroke="var(--a-main)" stroke-width="5"/><path d="M118.5 85 132 99" fill="none" stroke="var(--a-main)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M97 70h14" fill="none" stroke="var(--a-warm)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
    "done": '<ellipse cx="80" cy="106" rx="58" ry="5" fill="var(--a-shade)"/><path d="M48 54h54v26a22 22 0 0 1-22 22h-10a22 22 0 0 1-22-22z" fill="var(--a-main)"/><path d="M102 60h6a10 10 0 0 1 0 20h-7" fill="none" stroke="var(--a-main)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M48 54h54v7H48z" fill="color-mix(in oklab, var(--a-main) 80%, var(--a-ink))"/><path d="M66 77l7 7 13-15" fill="none" stroke="var(--a-paper)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M64 44c-4-6 4-9 0-16M76 42c-4-6 4-9 0-16M88 44c-4-6 4-9 0-16" fill="none" stroke="var(--a-line)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M118 104c0-10 3-15 8-18 2 8 0 14-4 18zM122 104c-4-7-9-10-14-10 1 6 5 10 10 10z" fill="var(--a-leaf)"/>',
    "files": "<ellipse cx=\"80\" cy=\"106\" rx=\"58\" ry=\"5\" fill=\"var(--a-shade)\"/><path d=\"M30 40a4 4 0 0 1 4-4h26l8 9h54a4 4 0 0 1 4 4v50a4 4 0 0 1-4 4H34a4 4 0 0 1-4-4z\" fill=\"color-mix(in oklab, var(--a-main) 80%, var(--a-ink))\"/><g transform=\"rotate(-5 74 50)\"><rect x=\"48\" y=\"24\" width=\"48\" height=\"60\" rx=\"3\" fill=\"var(--a-paper)\" stroke='var(--a-line)' stroke-width='1.5'/><rect x=\"56\" y=\"33\" width=\"24\" height=\"4\" rx=\"2\" fill=\"var(--a-warm)\"/><rect x=\"56\" y=\"42\" width=\"32\" height=\"3\" rx=\"1.5\" fill=\"var(--a-line)\"/><rect x=\"56\" y=\"49\" width=\"28\" height=\"3\" rx=\"1.5\" fill=\"var(--a-line)\"/></g><path d=\"M26 60a4 4 0 0 1 4-4h100a4 4 0 0 1 4 4.5l-5 39a4 4 0 0 1-4 3.5H35a4 4 0 0 1-4-3.5z\" fill=\"var(--a-main)\"/>",
    "calendar": '<ellipse cx="80" cy="106" rx="58" ry="5" fill="var(--a-shade)"/><rect x="34" y="24" width="92" height="78" rx="6" fill="var(--a-paper)" stroke="var(--a-line)" stroke-width="1.5"/><path d="M34 30a6 6 0 0 1 6-6h80a6 6 0 0 1 6 6v14H34z" fill="var(--a-main)"/><path d="M56 18v12M104 18v12" fill="none" stroke="var(--a-ink)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="44" y="54" width="10" height="9" rx="2" fill="var(--a-shade)"/><rect x="59" y="54" width="10" height="9" rx="2" fill="var(--a-shade)"/><rect x="74" y="54" width="10" height="9" rx="2" fill="var(--a-soft)"/><rect x="89" y="54" width="10" height="9" rx="2" fill="var(--a-shade)"/><rect x="104" y="54" width="10" height="9" rx="2" fill="var(--a-shade)"/><rect x="44" y="68" width="10" height="9" rx="2" fill="var(--a-shade)"/><rect x="59" y="68" width="10" height="9" rx="2" fill="var(--a-warm)"/><rect x="74" y="68" width="10" height="9" rx="2" fill="var(--a-shade)"/><rect x="89" y="68" width="10" height="9" rx="2" fill="var(--a-shade)"/><rect x="104" y="68" width="10" height="9" rx="2" fill="var(--a-soft)"/><rect x="44" y="82" width="10" height="9" rx="2" fill="var(--a-shade)"/><rect x="59" y="82" width="10" height="9" rx="2" fill="var(--a-shade)"/><rect x="74" y="82" width="10" height="9" rx="2" fill="var(--a-shade)"/><rect x="89" y="82" width="10" height="9" rx="2" fill="var(--a-shade)"/><rect x="104" y="82" width="10" height="9" rx="2" fill="var(--a-shade)"/>',
    "people": '<ellipse cx="80" cy="106" rx="58" ry="5" fill="var(--a-shade)"/><circle cx="80" cy="40" r="15" fill="var(--a-sun)"/><path d="M52 104V88a28 24 0 0 1 56 0v16z" fill="var(--a-main)"/><circle cx="44" cy="56" r="11" fill="var(--a-warm)"/><path d="M24 104V94a20 18 0 0 1 32-14c-3 6-4 9-4 14v10z" fill="var(--a-soft)"/><circle cx="116" cy="56" r="11" fill="var(--a-leaf)"/><path d="M136 104V94a20 18 0 0 0-32-14c3 6 4 9 4 14v10z" fill="var(--a-soft)"/>',
    "offline": '<ellipse cx="80" cy="106" rx="58" ry="5" fill="var(--a-shade)"/><path d="M12 74h34" fill="none" stroke="var(--a-ink)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 60h16a14 14 0 0 1 0 28H46z" fill="var(--a-main)"/><path d="M76 67h9M76 81h9" fill="none" stroke="var(--a-ink)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M116 60h-16a14 14 0 0 0 0 28h16z" fill="var(--a-warm)"/><path d="M116 74h32" fill="none" stroke="var(--a-ink)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M88 46l-4-10M96 45l3-11M104 49l8-8" fill="none" stroke="var(--a-sun)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
    "money": '<ellipse cx="80" cy="106" rx="58" ry="5" fill="var(--a-shade)"/><path d="M44 18h58v78l-7-5-7.5 5-7-5-7.5 5-7-5-7.5 5-7-5-7.5 5z" fill="var(--a-paper)"/><path d="M44 18h58v78l-7-5-7.5 5-7-5-7.5 5-7-5-7.5 5-7-5-7 5z" fill="none" stroke="var(--a-line)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="54" y="30" width="24" height="5" rx="2" fill="var(--a-main)"/><rect x="54" y="43" width="38" height="3" rx="1.5" fill="var(--a-line)"/><rect x="54" y="51" width="32" height="3" rx="1.5" fill="var(--a-line)"/><rect x="54" y="65" width="14" height="4" rx="2" fill="var(--a-ink)"/><rect x="78" y="65" width="14" height="4" rx="2" fill="var(--a-ink)"/><ellipse cx="116" cy="101" rx="17" ry="6" fill="var(--a-sun)" stroke="var(--a-paper)" stroke-width="1.5"/><ellipse cx="116" cy="95" rx="17" ry="6" fill="var(--a-sun)" stroke="var(--a-paper)" stroke-width="1.5"/><ellipse cx="116" cy="89" rx="17" ry="6" fill="var(--a-sun)" stroke="var(--a-paper)" stroke-width="1.5"/><ellipse cx="116" cy="83" rx="17" ry="6" fill="var(--a-sun)" stroke="var(--a-paper)" stroke-width="1.5"/>',
    "chat": '<ellipse cx="80" cy="106" rx="58" ry="5" fill="var(--a-shade)"/><path d="M28 32a6 6 0 0 1 6-6h62a6 6 0 0 1 6 6v32a6 6 0 0 1-6 6H52L38 82V70h-4a6 6 0 0 1-6-6z" fill="var(--a-main)"/><rect x="40" y="38" width="46" height="4" rx="2" fill="var(--a-paper)"/><rect x="40" y="47" width="32" height="4" rx="2" fill="var(--a-paper)"/><path d="M72 62a6 6 0 0 1 6-6h48a6 6 0 0 1 6 6v26a6 6 0 0 1-6 6h-2v11l-13-11H78a6 6 0 0 1-6-6z" fill="var(--a-soft)"/><circle cx="90" cy="75" r="3" fill="var(--a-ink)"/><circle cx="102" cy="75" r="3" fill="var(--a-ink)"/><circle cx="114" cy="75" r="3" fill="var(--a-ink)"/>',
    "shelf": '<rect x="0" y="0" width="640" height="720" fill="var(--a-shade)"/><rect x="0" y="176" width="640" height="14" fill="color-mix(in oklab, var(--a-sun) 46%, var(--a-paper))"/><rect x="0" y="190" width="640" height="8" fill="rgb(0 0 0 / .10)"/><rect x="0" y="346" width="640" height="14" fill="color-mix(in oklab, var(--a-sun) 46%, var(--a-paper))"/><rect x="0" y="360" width="640" height="8" fill="rgb(0 0 0 / .10)"/><rect x="0" y="516" width="640" height="14" fill="color-mix(in oklab, var(--a-sun) 46%, var(--a-paper))"/><rect x="0" y="530" width="640" height="8" fill="rgb(0 0 0 / .10)"/><rect x="36" y="92" width="104" height="84" rx="3" fill="var(--a-main)"/><rect x="79.68" y="92" width="16.64" height="84" fill="rgb(255 255 255 / .22)"/><rect x="44.32" y="140.72" width="27.04" height="21.84" rx="2" fill="var(--a-paper)"/><rect x="48" y="46" width="80" height="46" rx="3" fill="var(--a-soft)"/><rect x="81.6" y="46" width="12.8" height="46" fill="rgb(255 255 255 / .22)"/><rect x="54.4" y="72.68" width="20.8" height="11.96" rx="2" fill="var(--a-paper)"/><rect x="183" y="93" width="34" height="11" rx="3" fill="var(--a-ink)"/><rect x="176" y="102" width="48" height="74" rx="9" fill="var(--a-soft)"/><rect x="176" y="122.72" width="48" height="53.28" rx="9" fill="var(--a-warm)"/><rect x="184" y="139" width="32" height="20" rx="2" fill="var(--a-paper)"/><rect x="243" y="107" width="34" height="11" rx="3" fill="var(--a-ink)"/><rect x="236" y="116" width="48" height="60" rx="9" fill="var(--a-soft)"/><rect x="236" y="132.8" width="48" height="43.199999999999996" rx="9" fill="var(--a-sun)"/><rect x="244" y="146" width="32" height="20" rx="2" fill="var(--a-paper)"/><rect x="320" y="84" width="16" height="92" rx="2" fill="var(--a-main)"/><rect x="324" y="96" width="8" height="4" rx="1" fill="var(--a-paper)"/><rect x="338" y="96" width="22" height="80" rx="2" fill="var(--a-warm)"/><rect x="342" y="108" width="14" height="4" rx="1" fill="var(--a-paper)"/><rect x="362" y="78" width="14" height="98" rx="2" fill="var(--a-soft)"/><rect x="366" y="90" width="6" height="4" rx="1" fill="var(--a-paper)"/><rect x="378" y="90" width="18" height="86" rx="2" fill="var(--a-leaf)"/><rect x="382" y="102" width="10" height="4" rx="1" fill="var(--a-paper)"/><rect x="398" y="102" width="24" height="74" rx="2" fill="var(--a-sun)"/><rect x="402" y="114" width="16" height="4" rx="1" fill="var(--a-paper)"/><path d="M478 136h52l-6 36a5 5 0 0 1-5 4H489a5 5 0 0 1-5-4z" fill="var(--a-warm)"/><path d="M504 136c-26-10-34-34-30-54 20 6 32 26 30 54zM504 136c-2-30 6-52 24-66 10 22 0 50-24 66zM504 136c10-20 26-28 46-28-6 18-22 28-46 28z" fill="var(--a-leaf)"/><path d="M44 306h40v24a16 16 0 0 1-16 16h-8a16 16 0 0 1-16-16z" fill="var(--a-warm)"/><path d="M84 312h5a8 8 0 0 1 0 16h-6" fill="none" stroke="var(--a-warm)" stroke-width="5"/><path d="M110 306h40v24a16 16 0 0 1-16 16h-8a16 16 0 0 1-16-16z" fill="var(--a-main)"/><path d="M150 312h5a8 8 0 0 1 0 16h-6" fill="none" stroke="var(--a-main)" stroke-width="5"/><path d="M176 306h40v24a16 16 0 0 1-16 16h-8a16 16 0 0 1-16-16z" fill="var(--a-sun)"/><path d="M216 312h5a8 8 0 0 1 0 16h-6" fill="none" stroke="var(--a-sun)" stroke-width="5"/><rect x="260" y="276" width="140" height="70" rx="3" fill="var(--a-warm)"/><rect x="318.8" y="276" width="22.400000000000002" height="70" fill="rgb(255 255 255 / .22)"/><rect x="271.2" y="316.6" width="36.4" height="18.2" rx="2" fill="var(--a-paper)"/><rect x="284" y="224" width="92" height="52" rx="3" fill="var(--a-sun)"/><rect x="322.64" y="224" width="14.72" height="52" fill="rgb(255 255 255 / .22)"/><rect x="291.36" y="254.16" width="23.92" height="13.52" rx="2" fill="var(--a-paper)"/><rect x="441" y="253" width="34" height="11" rx="3" fill="var(--a-ink)"/><rect x="434" y="262" width="48" height="84" rx="9" fill="var(--a-soft)"/><rect x="434" y="285.52" width="48" height="60.48" rx="9" fill="var(--a-leaf)"/><rect x="442" y="304" width="32" height="20" rx="2" fill="var(--a-paper)"/><rect x="501" y="269" width="34" height="11" rx="3" fill="var(--a-ink)"/><rect x="494" y="278" width="48" height="68" rx="9" fill="var(--a-soft)"/><rect x="494" y="297.04" width="48" height="48.96" rx="9" fill="var(--a-main)"/><rect x="502" y="312" width="32" height="20" rx="2" fill="var(--a-paper)"/><rect x="566" y="286" width="60" height="60" rx="3" fill="var(--a-paper)"/><rect x="574" y="294" width="44" height="30" fill="var(--a-soft)"/><circle cx="608" cy="303" r="5" fill="var(--a-sun)"/><path d="M60 476h52l-6 36a5 5 0 0 1-5 4H71a5 5 0 0 1-5-4z" fill="var(--a-warm)"/><path d="M86 476c-26-10-34-34-30-54 20 6 32 26 30 54zM86 476c-2-30 6-52 24-66 10 22 0 50-24 66zM86 476c10-20 26-28 46-28-6 18-22 28-46 28z" fill="var(--a-leaf)"/><rect x="176" y="420" width="118" height="96" rx="3" fill="var(--a-soft)"/><rect x="225.56" y="420" width="18.88" height="96" fill="rgb(255 255 255 / .22)"/><rect x="185.44" y="475.68" width="30.68" height="24.96" rx="2" fill="var(--a-paper)"/><rect x="326" y="424" width="16" height="92" rx="2" fill="var(--a-leaf)"/><rect x="330" y="436" width="8" height="4" rx="1" fill="var(--a-paper)"/><rect x="344" y="436" width="22" height="80" rx="2" fill="var(--a-main)"/><rect x="348" y="448" width="14" height="4" rx="1" fill="var(--a-paper)"/><rect x="368" y="418" width="14" height="98" rx="2" fill="var(--a-sun)"/><rect x="372" y="430" width="6" height="4" rx="1" fill="var(--a-paper)"/><rect x="384" y="430" width="18" height="86" rx="2" fill="var(--a-warm)"/><rect x="388" y="442" width="10" height="4" rx="1" fill="var(--a-paper)"/><rect x="404" y="442" width="24" height="74" rx="2" fill="var(--a-soft)"/><rect x="408" y="454" width="16" height="4" rx="1" fill="var(--a-paper)"/><rect x="462" y="452" width="140" height="64" rx="3" fill="var(--a-main)"/><rect x="520.8" y="452" width="22.400000000000002" height="64" fill="rgb(255 255 255 / .22)"/><rect x="473.2" y="489.12" width="36.4" height="16.64" rx="2" fill="var(--a-paper)"/><rect x="480" y="408" width="96" height="44" rx="3" fill="var(--a-warm)"/><rect x="520.32" y="408" width="15.36" height="44" fill="rgb(255 255 255 / .22)"/><rect x="487.68" y="433.52" width="24.96" height="11.440000000000001" rx="2" fill="var(--a-paper)"/><rect x="0" y="632" width="640" height="88" fill="color-mix(in oklab, var(--a-sun) 46%, var(--a-paper))"/><rect x="0" y="632" width="640" height="6" fill="rgb(255 255 255 / .25)"/><rect x="70" y="560" width="150" height="72" rx="3" fill="var(--a-paper)"/><rect x="84" y="576" width="64" height="8" rx="3" fill="var(--a-main)"/><rect x="84" y="594" width="110" height="5" rx="2" fill="var(--a-line)"/><rect x="84" y="606" width="84" height="5" rx="2" fill="var(--a-line)"/><rect x="262" y="584" width="190" height="48" rx="4" fill="var(--a-soft)"/><rect x="262" y="584" width="190" height="10" rx="4" fill="var(--a-main)"/><rect x="280" y="604" width="60" height="14" rx="2" fill="var(--a-paper)"/><path d="M498 592h40v24a16 16 0 0 1-16 16h-8a16 16 0 0 1-16-16z" fill="var(--a-warm)"/><path d="M538 598h5a8 8 0 0 1 0 16h-6" fill="none" stroke="var(--a-warm)" stroke-width="5"/>'
  };
  /* sync:end */

  /* ---- helpers ---- */
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const byId = (id) => document.getElementById(id);
  const html = document.documentElement, params = new URLSearchParams(location.search);
  const mac = /Mac|iP/.test(navigator.platform);
  const on = (type, sel, fn, opt) => document.addEventListener(type, (e) => { const t = e.target.closest?.(sel); if (t) fn(e, t); }, opt);
  const emit = (el, type, detail) => el.dispatchEvent(new CustomEvent(type, { bubbles: true, cancelable: true, detail }));
  const say = (text) => window.hf?.announce(text);
  const escape = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  let ids = 0; const idOf = (el, name = 'ui') => (el.id ||= `${name}-${++ids}`);
  const FOCUSABLE = 'a[href], button:not(:disabled), input:not(:disabled, [type=hidden]), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';

  const icon = (name, size = '') => {
    if (!ICONS[name]) console.error(`ui.js: no icon "${name}"`);
    return `<svg class="ui-icon${size ? ` ui-icon--${size}` : ''}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  };
  const art = (name) => `<svg class="ui-art" aria-hidden="true"><use href="#art-${name}"/></svg>`;
  const words = (s) => s.toLowerCase().split(/\s+/).filter(Boolean);
  const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); // "munoz" finds Muñoz
  const matches = (text, query) => { const t = plain(text.toLowerCase()); return words(plain(query)).every((w) => t.includes(w)); };
  /** The text as safe HTML, with the parts that match in <mark>. */
  const mark = (text, query) => {
    const list = words(query).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    if (!list.length) return escape(text);
    return text.split(new RegExp(`(${list.join('|')})`, 'ig')).map((s, i) => (i % 2 ? `<mark>${escape(s)}</mark>` : escape(s))).join('');
  };
  const KEYS = mac ? { mod: '⌘', alt: '⌥', shift: '⇧', enter: '↵', backspace: '⌫', escape: 'Esc', up: '↑', down: '↓', left: '←', right: '→' }
    : { mod: 'Ctrl', alt: 'Alt', shift: 'Shift', enter: 'Enter', backspace: 'Backspace', escape: 'Esc', up: '↑', down: '↓', left: '←', right: '→' };
  /** 'mod+k' as this computer writes it: ⌘K or Ctrl K. */
  const keyText = (combo) => combo.split('+').map((k) => KEYS[k] ?? (k.length === 1 ? k.toUpperCase() : k)).join(mac ? '' : ' ');
  const isKey = (e, combo) => {
    const parts = combo.toLowerCase().split('+'), key = parts.pop();
    return e.key.toLowerCase() === (KEYS_LONG[key] ?? key) && parts.includes('mod') === (mac ? e.metaKey : e.ctrlKey) && parts.includes('alt') === e.altKey && (parts.includes('shift') === e.shiftKey || !/^[a-z]$/.test(key));
  };
  const KEYS_LONG = { up: 'arrowup', down: 'arrowdown', left: 'arrowleft', right: 'arrowright' };

  /* ---- a value written back while someone types: Ctrl+Z still brings back what they typed ---- */
  /* A script that sets input.value empties the browser's own undo. So the texts of a field are kept here from its first key on, and take
     over once write() has been used on it. A run of typing or deleting is one step, as in the browser. */
  const past = new WeakMap(); // input -> { list: [{ text, kind, before, after: where the cursor was }], at: the one it shows, on: write() was used, stale: put back and not read yet,
  //                              live: its last key is still being handled, cut: the next key starts a new step, deep: input events inside each other }
  const paintField = (i) => { if (i.matches('.ui-control > input')) paintClear(i); };
  const cursor = (i) => { try { return i.selectionStart === null ? null : [i.selectionStart, i.selectionEnd]; } catch { return null; } };
  const kept = (i) => past.get(i) ?? past.set(i, { list: [{ text: i.value }], at: 0, deep: 0 }).get(i);
  const add = (h, step) => { h.list.length = h.at + 1; h.list.push(step); if (h.list.length > 60) h.list.shift(); h.at = h.list.length - 1; };
  const restart = (h, text) => { h.list = [{ text }]; h.at = 0; };
  /** Sets a field to a tidier form of what was typed: when it is left, or at every key. */
  function write(input, text) {
    text = String(text ?? ''); const was = input.value; if (was === text) return;
    const h = kept(input); if (h.list[h.at].text !== was) restart(h, was); h.on = true;
    if (h.live) { // part of the key just pressed, no step of its own
      h.list[h.at].text = text; if (h.at && h.at === h.list.length - 1 && !h.going && h.list[h.at - 1].text === text) { h.list.pop(); h.at--; h.cut = true; }
    } else { add(h, { text }); h.stale = false; h.cut = true; }
    input.value = text; paintField(input);
  }
  /** The page has put something else there: nothing from before comes back. */
  const fresh = (input) => { const h = kept(input); restart(h, input.value); h.stale = false; h.cut = true; };
  /** One step back (-1) or forward (1), with the cursor where it was. */
  function travel(i, h, way) {
    const start = i.value, forth = way > 0; let to = h.at + way; if (!(to in h.list)) return;
    for (; to in h.list; to = h.at + way) {
      const spot = (forth ? h.list[to].after : h.list[h.at].before) ?? [1e6, 1e6], text = h.list[to].text, put = () => { try { i.setSelectionRange(...spot); } catch { /* a type without a cursor to set */ } };
      h.at = to; h.stale = h.cut = h.going = true; i.value = text; paintField(i); put();
      i.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: forth ? 'historyRedo' : 'historyUndo' })); h.going = false;
      if (i.value === text && document.activeElement === i) put();
      if (i.value !== start) return; // the page tidied it back to what it was: one more
    }
  }
  const typable = (i) => i.matches?.('input, textarea');
  addEventListener('beforeinput', (e) => {
    const i = e.target; if (!typable(i)) return; const h = kept(i); if (h.deep) return;
    h.live = false; if (h.list[h.at].text !== i.value) restart(h, i.value); h.before = cursor(i);
    if (h.on && e.cancelable && /^history/.test(e.inputType)) { e.preventDefault(); travel(i, h, e.inputType === 'historyRedo' ? 1 : -1); } // from the Edit menu
  }, true);
  addEventListener('input', (e) => {
    const i = e.target; if (!typable(i)) return; const h = kept(i), text = i.value, top = h.list[h.at]; h.live = true;
    if (++h.deep === 1) setTimeout(() => { h.deep = 0; }); else { top.text = text; return; } // the page's own execCommand, inside the key
    if (h.going || top.text === text) return; if (!e.isTrusted) return restart(h, text);
    const kind = /^insert(Text|CompositionText)$/.test(e.inputType) && (e.data?.length ?? 1) < 2 ? 'type' : /^deleteContent/.test(e.inputType) ? 'del' : '', one = !h.before || h.before[0] === h.before[1];
    if (kind && kind === top.kind && !h.cut && one && h.at === h.list.length - 1) top.text = text; else add(h, { text, kind, before: h.before });
    h.cut = false; h.before = null;
  }, true);
  addEventListener('input', (e) => { const h = past.get(e.target); if (h?.deep) h.deep--; });
  const settle = (i, cut) => { const h = past.get(i); if (!h) return; if (!h.cut && h.list[h.at].text === i.value) h.list[h.at].after = cursor(i); h.live = false; h.deep = 0; if (cut) h.cut = true; };
  addEventListener('keydown', (e) => settle(e.target, /^(Arrow|Home|End|Page|Enter|Tab)/.test(e.key)), true);
  addEventListener('pointerdown', () => settle(document.activeElement, true), true);
  for (const type of ['change', 'blur']) addEventListener(type, (e) => settle(e.target, true), true);
  document.addEventListener('keydown', (e) => {
    const i = e.target, h = past.get(i); if (!h || e.isComposing) return;
    if (e.key === 'Enter' && h.stale) { h.stale = false; i.dispatchEvent(new Event('change', { bubbles: true })); return; }
    if (e.altKey || !(mac ? e.metaKey : e.ctrlKey) || !/^[zy]$/i.test(e.key) || i.readOnly || i.disabled) return;
    if (!h.on || h.list[h.at].text !== i.value) return; // never tidied: the browser's own undo is right
    e.preventDefault(); e.stopPropagation(); travel(i, h, e.shiftKey || e.key.toLowerCase() === 'y' ? 1 : -1);
  }, true);
  document.addEventListener('change', (e) => { const h = past.get(e.target); if (h) h.stale = false; }, true);
  // The browser sends no change for a text that a script put there, but it has to be read.
  document.addEventListener('blur', (e) => { const h = past.get(e.target); if (h?.stale) { h.stale = false; e.target.dispatchEvent(new Event('change', { bubbles: true })); } }, true);

  /* ---- focus after a redraw: the button that opened something is often drawn again while it is open ---- */
  const canFocus = (el) => !!el?.isConnected && el.getClientRects().length > 0 && !el.disabled && !el.closest('[inert]') && !behindModal(el);
  const lost = () => !document.activeElement || document.activeElement === document.body;
  /** What an element was and where it stood, so that its new copy, or else its neighbour, can be found later. */
  function remember(el) {
    if (!el?.tagName || el === document.body || el === html) return null;
    const data = [...el.attributes].filter((a) => a.name.startsWith('data-')), sort = el.tagName.toLowerCase() + data.map((a) => `[${a.name}]`).join('');
    const same = (x) => data.every((a) => x.getAttribute(a.name) === a.value) && x.textContent === text && x.getAttribute('aria-label') === label;
    const text = el.textContent, label = el.getAttribute('aria-label'), path = [];
    for (let p = el.parentElement; p && p !== html; p = p.parentElement) path.push([p, $$(sort, p).indexOf(el)]);
    return { el, id: el.id, sort, same, path };
  }
  function findAgain(r) {
    if (!r) return null; if (canFocus(r.el)) return r.el;
    const named = r.id && byId(r.id); if (canFocus(named)) return named;
    const twins = $$(r.sort).filter((x) => canFocus(x) && r.same(x)); if (twins.length === 1) return twins[0];
    const [box, at] = r.path.find(([p]) => p.isConnected) ?? []; if (!box || box === document.body) return twins[0] ?? null;
    const kin = $$(r.sort, box).filter(canFocus); return kin[Math.min(at, kin.length - 1)] ?? $$(FOCUSABLE, box).find(canFocus) ?? null;
  }
  /** Puts lost focus back. It waits a moment, so a page that places the focus itself always wins. */
  const refocus = (r) => { if (r) setTimeout(() => { if (lost()) findAgain(r)?.focus({ preventScroll: true }); }, 80); };

  /* ---- overlays: put a floating element beside its button, above it when there is no room below ---- */
  const shown = new Map(); // open floating element -> { by, o }
  const sizeOf = (el) => `${el.offsetWidth} ${el.offsetHeight}`;
  function place(el, by, o = {}, keep = false) {
    const b = o.at ? { left: o.at.x, right: o.at.x, top: o.at.y, bottom: o.at.y, width: 0 } : (o.from ?? by).getBoundingClientRect();
    if (o.width) el.style.minWidth = `${b.width}px`;
    const gap = 4, s = shown.get(el), under = innerHeight - b.bottom - gap - 8, over = b.top - gap - 8, was = el.scrollTop;
    if (el.uiMax) { el.style.maxHeight = ''; el.uiMax = false; }
    // Held in place by the page's own CSS, as a sheet on a phone: its height is not ours to change.
    const ease = el.style.transition; el.style.transition = 'none'; el.style.top = '-9999px'; const held = getComputedStyle(el).top !== '-9999px'; el.style.transition = ease;
    // When it fits on neither side, a list that scrolls gets shorter instead of covering its own button.
    if (!held && !o.at && !o.side && el.offsetHeight > Math.max(under, over) && Math.max(under, over) > 120 && !el.style.maxHeight && /auto|scroll/.test(getComputedStyle(el).overflowY)) { el.style.maxHeight = `${Math.floor(Math.max(under, over))}px`; el.uiMax = true; }
    if (el.scrollTop !== was) el.scrollTop = was;
    const w = el.offsetWidth, h = el.offsetHeight;
    let x = o.align === 'end' ? b.right - w : b.left, y = b.bottom + gap;
    if (o.side) { x = b.right - 2; y = b.top - 4; if (x + w > innerWidth - 8) x = b.left - w + 2; }
    else if ((h > under && b.top > innerHeight - b.bottom) || (keep && s?.up && h <= over)) { y = b.top - gap - h; if (s) s.up = true; }
    else if (s) s.up = false;
    el.style.left = `${clamp(x, 8, Math.max(8, innerWidth - w - 8))}px`;
    el.style.top = `${clamp(y, 8, Math.max(8, innerHeight - h - 8))}px`;
    if (s) { s.size = sizeOf(el); s.spot = el.style.left + el.style.top; }
  }
  // Its content changed while it was open: put it beside its button again, unless the page has placed it itself.
  const grown = new ResizeObserver((list) => requestAnimationFrame(() => list.forEach(({ target: el }) => {
    const s = shown.get(el); if (s && isOpen(el) && !s.o.at && s.by.isConnected !== false && s.size !== sizeOf(el) && s.spot === el.style.left + el.style.top) place(el, s.by, s.o, true);
  })));
  const isOpen = (el) => !!el && (el.matches('dialog') ? el.open : el.matches('[popover]:popover-open'));
  function show(el, by, o = {}) {
    if (isOpen(el)) return;
    // What floats must live in the same dialog or menu as its button, or it could not be reached.
    const cage = (n) => n?.closest('[popover], dialog') ?? null;
    if (cage(el.parentElement) !== cage(by)) (cage(by) ?? document.body).append(el);
    if (!el.hasAttribute('popover')) el.setAttribute('popover', o.manual ? 'manual' : 'auto');
    enhance(el); // icons and pickers written a moment ago change its size
    shown.set(el, { by, o });
    // With its button as the source, Tab goes from the button into the panel and back out after it.
    if (el.popover === 'auto' && by instanceof HTMLElement && by !== document.body && !by.contains(el)) el.showPopover({ source: by }); else el.showPopover();
    place(el, by, o); grown.observe(el);
  }
  const hide = (el) => isOpen(el) && (el.matches('dialog') ? el.close() : el.hidePopover());
  document.addEventListener('toggle', (e) => {
    const s = shown.get(e.target); if (!s) return;
    const open = e.newState === 'open';
    if (!open) grown.unobserve(e.target);
    if (s.by?.matches?.('[data-ui-menu], [data-ui-popover], [role=combobox], [aria-haspopup]')) s.by.setAttribute('aria-expanded', open);
    // Safari does not focus a button that is clicked, so the browser cannot give the focus back: do it here.
    if (!open && s.by?.matches?.('[data-ui-menu], [data-ui-popover], [aria-haspopup]') && (document.activeElement === document.body || e.target.contains(document.activeElement))) s.by.focus({ preventScroll: true });
    if (!open && !isOpen(e.target)) { shown.delete(e.target); $$('[aria-expanded="true"]', e.target).forEach((x) => x.dataset.uiMenu && x.setAttribute('aria-expanded', false)); }
  }, true);
  const replace = () => shown.forEach((s, el) => isOpen(el) && !s.o.at && place(el, s.by, s.o));
  addEventListener('resize', replace); addEventListener('scroll', (e) => { if (![...shown.keys()].some((el) => el.contains(e.target))) replace(); }, true);
  // A press outside closes an open menu before the click arrives: remember it, so the same button does not open it again.
  let pressed = new Map(), mouseDown = false; // open element -> its button
  for (const t of ['pointerdown', 'pointerup', 'pointercancel']) document.addEventListener(t, (e) => { mouseDown = t === 'pointerdown' && e.pointerType === 'mouse'; }, true);
  document.addEventListener('pointerdown', () => { pressed = new Map([...shown].filter(([el]) => isOpen(el)).map(([el, s]) => [el, s.by])); }, true);
  const toggleBy = (el, by, e, open) => {
    const up = isOpen(el), was = up ? shown.get(el)?.by : e.detail ? pressed.get(el) : null;
    // Several buttons may share one menu or panel: a press on another one moves it there.
    const other = was && was !== by && was.isConnected && [was.dataset?.uiMenu, was.dataset?.uiPopover].includes(el.id);
    if ((up || (e.detail && pressed.has(el))) && !other) hide(el); else { if (up) hide(el); if (other) was.setAttribute('aria-expanded', false); open(); }
    pressed = new Map();
  };

  const SET = '[role=radiogroup], [role=listbox], [role=menu], [role=tablist], [role=group], fieldset, ul, ol, nav, .ui-list';
  /** The first control, or, when that is one of a set, the chosen one of that set. */
  function firstOf(el) {
    const f = $$(FOCUSABLE, el).find((x) => x.offsetParent); if (!f) return null;
    if (f.matches('input[type="radio"]')) return $$('input[type="radio"]:checked', el).find((x) => x.name === f.name && x.form === f.form && canFocus(x)) ?? f;
    const set = f.closest(SET), box = set && el.contains(set) ? set : f.parentElement;
    return $$(':is([role=radio], [role=menuitemradio])[aria-checked=true], [role=option][aria-selected=true], :is(a, button)[aria-current]:not([aria-current=false])', box).find((x) => x.tagName === f.tagName && canFocus(x) && x.matches('a[href], button, [tabindex]')) ?? f;
  }
  function focusFirst(el) {
    const f = el.hasAttribute('autofocus') ? null : $('[autofocus]', el) ?? firstOf(el);
    if (f) f.focus({ focusVisible: false }); else { el.tabIndex = -1; el.focus({ focusVisible: false }); }
  }
  on('click', '[data-ui-popover]', (e, by) => {
    const el = byId(by.dataset.uiPopover); if (!el) return;
    toggleBy(el, by, e, () => { show(el, by, { align: by.dataset.uiAlign, from: byId(by.dataset.uiAnchor) }); focusFirst(el); });
  });

  /* ---- menus ---- */
  const items = (m) => $$('.ui-menu__item', m).filter((x) => !x.disabled && x.getClientRects().length && x.closest('.ui-menu') === m);
  function openMenu(by, { last, at } = {}) {
    const m = byId(by.dataset.uiMenu || by.dataset.uiContext); if (!m) return;
    const sub = by.matches('.ui-menu__item');
    if (sub) closeSubs(by.closest('.ui-menu'), m);
    show(m, by, { align: by.dataset.uiAlign, side: sub, at, from: byId(by.dataset.uiAnchor) });
    const search = $('.ui-menu__search input', m); m.uiHover = false;
    if (search) { search.value = ''; filterMenu(m, ''); search.focus(); return; }
    const list = items(m); (last ? list.at(-1) : list.find((x) => x.matches('[aria-checked="true"][role="menuitemradio"]')) ?? list[0])?.focus({ focusVisible: false });
  }
  const closeSubs = (menu, except) => $$('.ui-menu[popover]:popover-open', menu).forEach((s) => s !== except && !s.contains(except) && s.hidePopover());
  const closeMenus = (el) => { let top = null; for (let m = el.closest('.ui-menu[popover]'); m; m = m.parentElement?.closest('.ui-menu[popover]')) top = m; if (top) hide(top); };
  function filterMenu(m, query) {
    if (!m) return;
    let n = 0; $$('.ui-menu__item', m).forEach((x) => { x.hidden = !matches(`${x.textContent} ${x.dataset.words ?? ''}`, query); n += !x.hidden; });
    $$('.ui-menu__label, .ui-menu__sep', m).forEach((x) => { x.hidden = !!query; });
    const none = $('.ui-menu__none', m); if (none) none.hidden = n > 0;
  }
  on('click', '[data-ui-menu]', (e, by) => {
    const m = byId(by.dataset.uiMenu); if (!m) return;
    if (m.uiHover && e.detail && (isOpen(m) || pressed.has(m))) { m.uiHover = false; pressed = new Map(); if (!isOpen(m)) openMenu(by); return; } // the pointer has just opened it: this press must not close it
    toggleBy(m, by, e, () => openMenu(by));
  });
  on('contextmenu', '[data-ui-context]', (e, by) => { 
    e.preventDefault(); const r = by.getBoundingClientRect(), at = e.clientX || e.clientY ? { x: e.clientX, y: e.clientY } : { x: r.left + 16, y: r.top + 16 };
    const go = () => { hide(byId(by.dataset.uiContext)); openMenu(by, { at }); };
    // On a Mac this arrives while the button is still down, and letting go would close the menu again.
    if (e.buttons & 2 || mouseDown) addEventListener('pointerup', () => setTimeout(go), { once: true }); else go();
  });
  on('click', '.ui-menu[popover] .ui-menu__item', (e, it) => {
    const role = it.getAttribute('role');
    if (it.dataset.uiMenu || it.getAttribute('aria-disabled') === 'true') return;
    if (role === 'menuitemcheckbox') { it.setAttribute('aria-checked', it.getAttribute('aria-checked') !== 'true'); return; }
    if (role === 'menuitemradio') {
      $$('[role="menuitemradio"]', it.closest('[role="group"], .ui-menu')).forEach((x) => x.setAttribute('aria-checked', x === it));
      const by = shown.get(it.closest('.ui-menu'))?.by, label = by && $('[data-ui-label]', by); if (label) label.textContent = ($('.ui-two > :first-child', it) ?? $('span', it) ?? it).textContent;
    }
    closeMenus(it);
  });
  on('input', '.ui-menu__search input', (e, i) => filterMenu(i.closest('.ui-menu'), i.value));
  let hover;
  on('pointerover', '.ui-menu[popover] .ui-menu__item', (e, it) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(hover); hover = setTimeout(() => { if (!it.isConnected) return; if (it.dataset.uiMenu) { const m = byId(it.dataset.uiMenu); if (m && !isOpen(m)) { openMenu(it); m.uiHover = true; } } else closeSubs(it.closest('.ui-menu')); }, 140);
  });
  document.addEventListener('keydown', (e) => {
    const by = e.target.closest?.('[data-ui-menu]:not(.ui-menu__item)');
    if (by && /^Arrow(Down|Up)$/.test(e.key)) { e.preventDefault(); return openMenu(by, { last: e.key === 'ArrowUp' }); }
    const m = e.target.closest?.('.ui-menu'); if (!m) return;
    const list = items(m), at = list.indexOf(document.activeElement), typing = e.target.matches('input');
    const to = { ArrowDown: at + 1, ArrowUp: at < 0 ? list.length - 1 : at - 1, Home: typing ? undefined : 0, End: typing ? undefined : list.length - 1 }[e.key];
    if (to !== undefined) { e.preventDefault(); list[(to + list.length) % list.length]?.focus(); }
    else if (typing) { if (e.key === 'Enter') { e.preventDefault(); list[0]?.click(); } }
    else if (e.key === 'ArrowRight' && e.target.dataset.uiMenu) { e.preventDefault(); openMenu(e.target); }
    else if (e.key === 'ArrowLeft' && m.parentElement?.closest('.ui-menu')) { e.preventDefault(); const back = shown.get(m)?.by; hide(m); back?.focus(); }
    else if (e.key === 'Tab') closeMenus(m);
    else if (e.key.length === 1 && /\S/.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const search = $('.ui-menu__search input', m); if (search) return search.focus();
      const from = [...list.slice(at + 1), ...list.slice(0, at + 1)]; from.find((x) => x.textContent.trim().toLowerCase().startsWith(e.key.toLowerCase()))?.focus();
    }
  });

  /* ---- dialogs, drawers, sheets ---- */
  function open(el, by) {
    el = typeof el === 'string' ? byId(el) : el; if (!el || isOpen(el)) return;
    if (!el.matches('dialog')) { show(el, by ?? document.body); return focusFirst(el); }
    const t = $('.ui-dialog__title', el); if (t && !el.getAttribute('aria-label')) el.setAttribute('aria-labelledby', idOf(t, 'title'));
    let back = by; for (let m = by?.closest('[popover]'); m; m = back?.closest?.('[popover]')) back = shown.get(m)?.by; el.uiBack = back; // from a menu item, focus goes back to the menu's button
    el.uiWas = remember(back ?? document.activeElement); el.uiSince = performance.now();
    el.style.translate = ''; el.returnValue = ''; el.showModal();
    if (!$('[autofocus]', el)) for (const x of [el, ...$$('.ui-dialog__body', el)]) x.scrollTop = 0; // not where it was left the last time
    const f = document.activeElement; if (f?.matches('.ui-sheet__grip') && !f.hasAttribute('autofocus')) $$(FOCUSABLE, el).find((x) => x !== f && x.offsetParent && !x.matches('.ui-sheet__grip'))?.focus({ focusVisible: f.matches(':focus-visible') }); // the handle is not what the sheet is about
    emit(el, 'ui:open');
  }
  const close = (el, value) => { el = typeof el === 'string' ? byId(el) : el; if (el?.matches('dialog')) el.open && el.close(value ?? ''); else hide(el); };
  on('click', '[data-ui-dialog]', (e, by) => open(by.dataset.uiDialog, by));
  on('click', '[data-ui-close]', (e, by) => { const el = by.closest('dialog, [popover]'); if (el) close(el, by.value || by.dataset.uiClose); });
  /** A press outside or on the handle. A page with typed work can stop it: e.preventDefault() on ui:dismiss. */
  const dismiss = (d, by) => emit(d, 'ui:dismiss', { by }) && (close(d), true);
  let downOutside = null;
  const outside = (d, e) => { const r = d.getBoundingClientRect(); return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom; };
  document.addEventListener('pointerdown', (e) => { downOutside = e.target.matches?.('dialog.ui-dialog:not([data-ui-strict])') && outside(e.target, e) ? e.target : null; });
  document.addEventListener('click', (e) => {
    if (!downOutside || e.target !== downOutside || !outside(downOutside, e)) return;
    if (e.detail > 1 && performance.now() - (downOutside.uiSince ?? 0) < 600) return; // the second half of a double-click on the button that opened it
    dismiss(downOutside, 'outside');
  });
  // A press beside a strict dialog must not take the focus out of the field in it.
  document.addEventListener('mousedown', (e) => { if (e.target.matches?.('dialog.ui-dialog[data-ui-strict]') && outside(e.target, e)) e.preventDefault(); });
  document.addEventListener('close', (e) => { if (e.target.uiBack?.isConnected && (document.activeElement === document.body || e.target.contains(document.activeElement))) e.target.uiBack.focus({ preventScroll: true });
    if (e.target.uiWas) { refocus(e.target.uiWas); e.target.uiWas = null; }
    const t = e.target.matches?.('dialog') && $('.ui-toasts', e.target); if (t) { document.body.append(t); if (t.children.length) { t.showPopover?.(); lift(t); } } }, true);
  // Pull a sheet down by its handle. A short pull springs back, a tap on the handle closes it.
  on('pointerdown', '.ui-sheet__grip', (e, grip) => {
    const d = grip.closest('dialog, [popover]'), y0 = e.clientY, t0 = e.timeStamp; let dy = 0; if (!d) return; // a sheet that is part of the page moves itself
    grip.setPointerCapture(e.pointerId); d.style.transition = 'none';
    const move = (m) => { dy = Math.max(0, m.clientY - y0); d.style.translate = `0 ${dy}px`; };
    const end = (m) => {
      grip.removeEventListener('pointermove', move); d.style.transition = '';
      const flick = dy > 30 && dy / (m.timeStamp - t0) > 0.5;
      if (m.type === 'pointerup' && (dy > d.offsetHeight / 3 || flick) && emit(d, 'ui:dismiss', { by: 'handle' })) { d.style.translate = '0 100%'; setTimeout(() => { close(d); d.style.translate = ''; }, 160); } else d.style.translate = '';
      if (dy > 4) grip.addEventListener('click', (c) => { c.stopPropagation(); }, { once: true, capture: true });
    };
    grip.addEventListener('pointermove', move); grip.addEventListener('pointerup', end, { once: true }); grip.addEventListener('pointercancel', end, { once: true });
  });
  on('click', '.ui-sheet__grip', (e, g) => { const d = g.closest('dialog, [popover]'); if (d) dismiss(d, 'handle'); });

  /* ---- tabs, segments, small switches ---- */
  /** One tab chosen, its panel shown. Several tabs may share one panel. */
  function paintTabs(list, tab) {
    const mine = byId(tab?.getAttribute('aria-controls'));
    $$('[role="tab"]', list).forEach((t) => {
      const is = t === tab, p = byId(t.getAttribute('aria-controls')); t.setAttribute('aria-selected', is); t.tabIndex = is ? 0 : -1;
      if (p && p !== mine) p.hidden = true;
    });
    if (mine) { mine.hidden = false; mine.setAttribute('role', 'tabpanel'); mine.setAttribute('aria-labelledby', idOf(tab, 'tab')); }
  }
  /** A row that scrolls sideways fades at the side where there is more, and shows the chosen one. */
  function edges(l) {
    const paint = () => {
      const max = l.scrollWidth - l.clientWidth, x = Math.abs(l.scrollLeft), more = max < 8 || getComputedStyle(l).overflowX === 'visible' ? '' : [x > 2 && 'start', x < max - 2 && 'end'].filter(Boolean).join(' ');
      if (more !== (l.dataset.uiMore ?? '')) { if (more) l.dataset.uiMore = more; else l.removeAttribute('data-ui-more'); }
    };
    l.uiEdges = (tab) => { const t = tab ?? $('[aria-selected="true"], [aria-current]:not([aria-current="false"])', l); if (t && l.scrollWidth - l.clientWidth >= 4) { const a = t.getBoundingClientRect(), b = l.getBoundingClientRect(); if (a.left < b.left + 40) l.scrollLeft += a.left - b.left - 40; else if (a.right > b.right - 40) l.scrollLeft += Math.min(a.right - b.right + 40, a.left - b.left - 40); } paint(); };
    let first = true; l.addEventListener('scroll', paint, { passive: true });
    new ResizeObserver(() => { if (first && l.clientWidth) { first = false; l.uiEdges(); } else paint(); }).observe(l);
    new MutationObserver(paint).observe(l, { childList: true });
  }
  function pickTab(tab) {
    const list = tab.closest('[role="tablist"]'); if (!list) return; // drawn again by the page's own click handler
    paintTabs(list, tab); if (list.uiEdges) list.uiEdges(tab);
    emit(tab, 'ui:change', { value: tab.dataset.value ?? tab.id });
  }
  on('click', '[role="tab"]', (e, t) => t.disabled || pickTab(t));
  on('keydown', '[role="tab"]', (e, t) => {
    const list = t.closest('[role="tablist"]'), l = $$('[role="tab"]:not(:disabled)', list).filter((x) => x === t || x.getClientRects().length), i = l.indexOf(t);
    // Up and Down belong to a column of tabs. Beside each other they are left to the page, to scroll with.
    const [a, b] = l.map((x) => x.getBoundingClientRect()), down = (list?.getAttribute('aria-orientation') ?? (a && b && b.top >= a.bottom - 1 ? 'vertical' : '')) === 'vertical';
    const to = { ArrowRight: i + 1, ArrowDown: down ? i + 1 : undefined, ArrowLeft: i - 1, ArrowUp: down ? i - 1 : undefined, Home: 0, End: l.length - 1 }[e.key];
    if (to === undefined) return; e.preventDefault(); const n = l[(to + l.length) % l.length]; n.focus(); pickTab(n);
  });
  on('click', '.ui-segment > button[aria-pressed]', (e, b) => {
    if (b.getAttribute('aria-pressed') === 'true') return;
    $$('button', b.parentElement).forEach((x) => x.setAttribute('aria-pressed', x === b)); emit(b, 'ui:change', { value: b.value || b.dataset.value || b.textContent.trim() });
  });
  // A busy button takes no second press, from the mouse or from the keyboard, and does not let it fall on what is behind it.
  document.addEventListener('click', (e) => { if (e.target.closest?.('.ui-btn[aria-busy="true"]')) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  on('click', '[data-ui-toggle]', (e, b) => { const el = byId(b.dataset.uiToggle), open = el.hidden; el.hidden = !open; b.setAttribute('aria-expanded', open); });
  on('click', '[data-ui-press]', (e, b) => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); });
  on('click', '[data-ui-rail]', (e, b) => b.setAttribute('aria-pressed', $('.ui-app').classList.toggle('ui-app--rail')));
  on('click', '[data-ui-dismiss]', (e, b) => { const el = b.closest('.ui-toast, .ui-alert, .ui-banner, .ui-chip, .ui-token'); if (el?.uiOff) return el.uiOff(); if (!el) return; const near = el.contains(document.activeElement) && $$(FOCUSABLE).filter((x) => canFocus(x) && !el.contains(x)), next = near && (near.find((x) => el.compareDocumentPosition(x) & 4) ?? near.at(-1)); el.remove(); if (next) setTimeout(() => { if (lost() && canFocus(next)) next.focus({ preventScroll: true }); }, 80); });
  on('click', '[data-ui-reveal]', (e, b) => { const i = byId(b.dataset.uiReveal), is = i.type === 'password'; i.type = is ? 'text' : 'password'; b.setAttribute('aria-pressed', is); $('use', b)?.setAttribute('href', is ? '#i-eye-off' : '#i-eye'); });
  on('click', '[data-ui-copy]', async (e, b) => {
    const v = b.dataset.uiCopy, from = v.startsWith('#') ? $(v) : null, text = from ? from.value ?? from.textContent : v;
    try { await navigator.clipboard.writeText(text); } catch { /* a demo opened from disk may not reach the clipboard */ }
    if (b.uiCopied) return; const before = b.innerHTML; b.uiCopied = true;
    if (b.matches('.ui-btn--icon')) b.innerHTML = icon('check'); else b.innerHTML = `${icon('check', 'sm')}Copied`;
    say('Copied'); setTimeout(() => { b.innerHTML = before; b.uiCopied = false; }, 1600);
  });
  document.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.isComposing) return;
    const typing = e.target.matches?.('input:not([type=checkbox], [type=radio], [type=range]), textarea, select, [contenteditable]');
    let spare = null; const list = $$('[data-ui-key]');
    for (let n = 0; n <= list.length; n++) {
      const el = list[n] ?? spare; if (!el) return; const k = el.dataset.uiKey; if ((typing && !/mod|alt/.test(k)) || !isKey(e, k) || el.disabled || (behindModal(el))) continue;
      if (el !== spare && !el.getClientRects().length && !el.closest('[popover], dialog, details')) { spare ??= foldedAway(el) ? el : null; continue; } // hidden here, for instance on a phone; an item of a closed menu still counts
      e.preventDefault(); if (el.matches('input, textarea, select')) { el.focus(); el.select?.(); } else el.click(); return;
    }
  });
  /** A button that is only gone because the kit puts the whole sidebar or navbar away in a narrow window: its shortcut still works when nothing in view has it. */
  const foldedAway = (el) => {
    const bar = el.closest('.ui-sidebar, .ui-navbar'); if (!bar || el.matches('input, textarea, select, [data-ui-menu], [data-ui-popover], [aria-haspopup="menu"]') || getComputedStyle(bar).display !== 'none' || el.closest('[hidden], [inert]')) return false;
    for (let p = el; p !== bar; p = p.parentElement) if (getComputedStyle(p).display === 'none') return false; return true;
  };
  const behindModal = (el) => { const m = $$('dialog:modal').at(-1); return !!m && !m.contains(el); };

  /* ---- tooltip: data-ui-tip="Text" ---- */
  /* It can be pointed at, stays away from the button that was just pressed until the pointer has left it, and follows at once
     to the next button. data-ui-tip-side="right" (left, bottom) for buttons that stand above each other. */
  let tip, tipTimer, tipEnd, tipBy = null, tipSeen = -1e4, tipMute = null; // tipMute: where the button stood that was pressed; it may be drawn again
  const showTip = (t) => {
    if (!t.isConnected || (t.getAttribute('aria-expanded') === 'true' && (t.matches('[aria-haspopup], [data-ui-menu], [data-ui-popover]') || $('.ui-menu:popover-open, .ui-popover:popover-open')))) return;
    tip ??= Object.assign(document.createElement('div'), { className: 'ui-tooltip', role: 'tooltip' }); tip.setAttribute('popover', 'manual');
    const host = t.closest('dialog, [popover]') ?? document.body; if (tip.parentNode !== host) host.append(tip);
    const key = t.dataset.uiKey ?? t.dataset.uiTipKey; tip.innerHTML = escape(t.dataset.uiTip) + (key ? `<kbd>${escape(keyText(key))}</kbd>` : '');
    tip.showPopover(); tipBy = t; const b = t.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight, top = b.top - h - 6;
    let side = t.dataset.uiTipSide ?? (t.closest('.ui-app--rail .ui-sidebar') ? 'right' : ''); const fits = { right: b.right + 6 + w <= innerWidth - 8, left: b.left - 6 - w >= 8 };
    if (side in fits && !fits[side]) side = fits[side === 'right' ? 'left' : 'right'] ? (side === 'right' ? 'left' : 'right') : '';
    const across = side in fits; tip.style.left = `${across ? (side === 'right' ? b.right + 6 : b.left - 6 - w) : clamp(b.left + b.width / 2 - w / 2, 8, innerWidth - w - 8)}px`;
    tip.style.top = `${across ? clamp(b.top + b.height / 2 - h / 2, 8, innerHeight - h - 8) : top < 8 || (side === 'bottom' && b.bottom + 6 + h <= innerHeight - 8) ? b.bottom + 6 : top}px`;
  };
  const tipUp = () => !!tip?.isConnected && tip.matches(':popover-open');
  const hideTip = () => { clearTimeout(tipTimer); clearTimeout(tipEnd); tipBy = null; if (tipUp()) { tip.hidePopover(); tipSeen = performance.now(); } };
  document.addEventListener('pointerover', (e) => {
    if (e.pointerType === 'touch') return; const t = e.target.closest('[data-ui-tip]'), over = (r) => e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    // On the tooltip itself it stays, unless it covers another control: then the pointer is on its way to that one.
    if (tipUp() && tip.contains(e.target)) { const under = document.elementsFromPoint(e.clientX, e.clientY).find((x) => !tip.contains(x))?.closest(`${FOCUSABLE}, [data-ui-tip]`); if (!under || under === tipBy || under.contains(tipBy)) return clearTimeout(tipEnd); return hideTip(); }
    if (tipMute) { if (over(tipMute)) return; tipMute = null; }
    if (t && t === tipBy && tipUp()) return clearTimeout(tipEnd);
    clearTimeout(tipTimer); if (!t) { clearTimeout(tipEnd); if (tipUp()) tipEnd = setTimeout(hideTip, 120); return; }
    const soon = tipUp() || performance.now() - tipSeen < 300; hideTip(); tipTimer = setTimeout(showTip, soon ? 30 : 350, t);
  });
  document.addEventListener('focusin', (e) => {
    if (!e.target.matches('[data-ui-tip]:focus-visible')) return; const from = e.relatedTarget?.closest?.('[popover], dialog');
    if ((from && !from.contains(e.target) && !isOpen(from)) || e.target === givenBack) return; // something closed and gave the focus back
    clearTimeout(tipTimer); tipTimer = setTimeout((t) => t === document.activeElement && showTip(t), 0, e.target); // not at once: a popover may be opening or closing right now
  });
  // Where the focus was when a popover opened is where the browser puts it back, also for one that the page opens itself.
  const cameFrom = new WeakMap(); let givenBack = null;
  document.addEventListener('beforetoggle', (e) => {
    if (e.target === tip || !e.target.matches?.('[popover]')) return; if (e.newState === 'open') return cameFrom.set(e.target, document.activeElement);
    givenBack = cameFrom.get(e.target) ?? null; setTimeout(() => { givenBack = null; });
  }, true);
  document.addEventListener('pointerdown', (e) => { const t = e.target.closest?.('[data-ui-tip]'); tipMute = t ? t.getBoundingClientRect() : null; }, true);
  for (const type of ['focusout', 'pointerdown', 'keydown']) document.addEventListener(type, hideTip);

  /* ---- option list: a text box that moves through options without losing focus ----
     Used by comboboxes, launchers, mention and slash menus. Returns { set, refresh, active }. */
  function listbox(input, list, { pick, first = true, follow = false } = {}) {
    let cur = null;
    if (list !== input && !list.hasAttribute('tabindex')) list.tabIndex = -1; // a list that scrolls is otherwise a Tab stop of its own
    const all = () => $$('[role="option"]', list).filter((o) => !o.hidden && !o.closest('[hidden]') && o.getAttribute('aria-disabled') !== 'true');
    const set = (o, reveal = true) => {
      if (cur) { cur.classList.remove('is-active'); if (follow) cur.setAttribute('aria-selected', false); }
      cur = o ?? null;
      if (cur) { cur.classList.add('is-active'); if (follow) cur.setAttribute('aria-selected', true); input.setAttribute('aria-activedescendant', idOf(cur, 'opt')); if (reveal) cur.scrollIntoView({ block: 'nearest' }); }
      else input.removeAttribute('aria-activedescendant');
      emit(list, 'ui:active', { option: cur });
    };
    input.addEventListener('keydown', (e) => {
      if (e.defaultPrevented || e.isComposing || !isShown()) return;
      const l = all(), i = l.indexOf(cur), n = l.length;
      const to = { ArrowDown: i + 1, ArrowUp: i < 0 ? n - 1 : i - 1, PageDown: Math.min(n - 1, i + 6), PageUp: Math.max(0, i - 6) }[e.key];
      if (to !== undefined && !e.altKey && !e.metaKey) { e.preventDefault(); if (n) set(e.repeat ? l[clamp(to, 0, n - 1)] : l[(to + n) % n]); }
      else if (e.key === 'Enter' && cur) { e.preventDefault(); pick?.(cur, e); }
    });
    const isShown = () => { const box = list.closest('[popover]'); return !box || isOpen(box); }; // a closed list leaves the keys to the text box
    list.addEventListener('pointerdown', (e) => { if (e.button === 0 && !e.target.closest('input')) e.preventDefault(); }); // keep focus, and the phone keyboard, where they are
    list.addEventListener('pointermove', (e) => { const o = e.target.closest('[role="option"]'); if (o && o !== cur && (e.movementX || e.movementY) && all().includes(o)) set(o, false); });
    list.addEventListener('click', (e) => { const o = e.target.closest('[role="option"]'); if (o && all().includes(o)) { set(o, false); pick?.(o, e); } });
    const refresh = () => { list.scrollTop = 0; set(first ? all()[0] : null, false); };
    return { set, refresh, all, get active() { return cur; } };
  }

  /* ---- combobox: data-ui-combo, data-ui-multi, data-ui-create, data-ui-remote ---- */
  function combo(el) {
    const input = $('.ui-control > input', el), box = $('.ui-control', el), list = $('[role="listbox"]', el), multi = 'uiMulti' in el.dataset, remote = 'uiRemote' in el.dataset;
    const label = (o) => o.dataset.label ?? ($('.ui-two > :first-child', o) ?? $('.ui-option__text', o) ?? o).textContent.trim();
    const value = (o) => o.dataset.value ?? label(o);
    const opts = () => $$('[role="option"]:not([data-create])', list);
    let chosen = [], typed = false;
    list.setAttribute('popover', 'manual'); if (multi) { el.classList.add('ui-combo--multi'); list.setAttribute('aria-multiselectable', true); }
    for (const [k, v] of Object.entries({ role: 'combobox', autocomplete: 'off', 'aria-autocomplete': 'list', 'aria-expanded': false, 'aria-controls': idOf(list, 'list') })) input.setAttribute(k, v);
    let none = $('.ui-listbox__none', list); if (!none) { none = document.createElement('p'); none.className = 'ui-listbox__none'; none.textContent = 'No matches'; list.append(none); }
    const noneText = none.textContent;
    const nav = listbox(input, list, { pick });
    const filter = () => {
      const q = typed ? input.value.trim() : ''; let n = 0, exact = false;
      for (const o of opts()) { if (!remote) o.hidden = !matches(o.textContent, q); n += !o.hidden; exact ||= label(o).toLowerCase() === q.toLowerCase(); o.setAttribute('aria-selected', chosen.some((c) => c.value === value(o))); }
      $$('.ui-listbox__label', list).forEach((h) => { let s = h.nextElementSibling, any = false; while (s && !s.matches('.ui-listbox__label')) { any ||= s.matches('[role="option"]') && !s.hidden; s = s.nextElementSibling; } h.hidden = !any; });
      $('[data-create]', list)?.remove();
      if (el.dataset.uiCreate !== undefined && q && !exact) { const c = document.createElement('div'); c.className = 'ui-option'; c.setAttribute('role', 'option'); c.dataset.create = q; c.dataset.label = q; c.innerHTML = `${icon('plus')}<span>${escape((el.dataset.uiCreate || 'Add “{}”').replace('{}', q))}</span>`; list.append(c); n++; }
      const as = !n && q ? el.uiReads?.(q) : null; none.textContent = as ? `${as} is fine too` : noneText; none.hidden = n > 0;
    };
    const openList = () => { if (input.disabled || input.readOnly) return; filter(); show(list, box, { width: true, manual: true }); input.setAttribute('aria-expanded', true); place(list, box, { width: true }); nav.set(opts().find((o) => !o.hidden && chosen.some((c) => c.value === value(o)) && !multi) ?? nav.all()[0]); };
    const shut = () => { hide(list); input.setAttribute('aria-expanded', false); nav.set(null); };
    const draw = () => {
      if (!multi) { write(input, chosen[0]?.label ?? ''); return; }
      $$('.ui-token', box).forEach((t) => t.remove()); input.value = '';
      for (const c of chosen) { const t = document.createElement('span'); t.className = 'ui-token'; t.innerHTML = `${escape(c.label)}<button type="button" aria-label="Remove ${escape(c.label)}">${icon('x', 'sm')}</button>`; $('button', t).onclick = (e) => { e.stopPropagation(); commit(chosen.filter((x) => x !== c)); input.focus(); }; input.before(t); }
    };
    const commit = (next, quiet) => { chosen = next; typed = false; el.uiUnread?.(false); draw(); el.uiValue = multi ? chosen.map((c) => c.value) : chosen[0]?.value ?? null; if (isOpen(list)) { filter(); place(list, box, { width: true }); } if (!quiet) emit(el, 'ui:change', { value: el.uiValue, chosen }); };
    function pick(o) {
      const c = { value: value(o), label: label(o), created: 'create' in o.dataset };
      if (!multi) { commit([c]); shut(); return; }
      const had = chosen.some((x) => x.value === c.value); commit(had ? chosen.filter((x) => x.value !== c.value) : [...chosen, c]); say(`${c.label} ${had ? 'removed' : 'added'}`); nav.set(o.isConnected ? o : nav.all()[0], false);
    }
    input.addEventListener('input', () => { typed = true; if (remote) emit(el, 'ui:query', { text: input.value }); openList(); filter(); place(list, box, { width: true }); nav.refresh(); });
    input.addEventListener('keydown', (e) => {
      if (!isOpen(list) && /^Arrow(Down|Up)$/.test(e.key)) { e.preventDefault(); openList(); }
      else if (e.key === 'Escape' && isOpen(list)) { e.preventDefault(); e.stopPropagation(); shut(); }
      else if (e.key === 'Backspace' && multi && !input.value && chosen.length) commit(chosen.slice(0, -1));
    }, true);
    box.addEventListener('click', (e) => { if (e.target.closest('.ui-token, [data-ui-clear]')) return; const was = isOpen(list); input.focus(); if (was && e.target !== input) shut(); else openList(); if (!multi) input.select(); });
    input.addEventListener('blur', () => {
      const lone = !multi && typed && el.uiUnread && input.value.trim() && !opts().some((x) => label(x).toLowerCase() === input.value.trim().toLowerCase());
      if (lone) { chosen = []; el.uiValue = null; el.uiUnread(true); emit(el, 'ui:change', { value: null, chosen, bad: true, text: input.value }); } // a time that cannot be read
      else if (!multi && typed) { const q = input.value.trim().toLowerCase(), o = opts().find((x) => label(x).toLowerCase() === q); commit(!q ? [] : o ? [{ value: value(o), label: label(o) }] : chosen, !!q && !o); }
      if (multi) input.value = ''; typed = false; shut();
    });
    el.uiSet = (values) => commit([].concat(values ?? []).map((v) => { const o = opts().find((x) => value(x) === v); return { value: v, label: o ? label(o) : v }; }), true) ?? fresh(input);
    el.uiRefresh = () => { filter(); if (isOpen(list)) { place(list, box, { width: true }); nav.refresh(); } };
    const start = opts().filter((o) => o.getAttribute('aria-selected') === 'true').map(value); if (start.length) el.uiSet(multi ? start : start[0]);
  }

  /* ---- dates ---- */
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const day = (y, m, d) => new Date(y, m, d, 12);
  const addDays = (d, n) => day(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const addMonths = (d, n) => { const last = day(d.getFullYear(), d.getMonth() + n + 1, 0).getDate(); return day(d.getFullYear(), d.getMonth() + n, Math.min(last, d.getDate())); };
  const iso = (d) => (d ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` : '');
  const fromIso = (s) => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s ?? ''); return m ? day(+m[1], m[2] - 1, +m[3]) : null; };
  /** Today, or <html data-today="2026-12-28"> so that a demo always shows the same day. */
  const today = () => fromIso(html.dataset.today) ?? (() => { const n = new Date(); return day(n.getFullYear(), n.getMonth(), n.getDate()); })();
  const dateText = (d, year = true) => (d ? `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}${year ? ` ${d.getFullYear()}` : ''}` : '');
  const MONTH = /^([a-z]{3,9})\.?(?:\s+(\d{4}))?$/, monthOf = (m) => (m ? MONTHS.findIndex((x) => x.toLowerCase().startsWith(m[1] === 'sept' ? 'sep' : m[1])) : -1);
  /** '28 Dec', '28/12/26', '2026-12-28', 'wed 23 june', 'today', 'tomorrow', 'fri', '+7', 'in 3 weeks'. Day first. null when it makes no sense.
      'march 2025' is its first day (or `from`, when that is later in the same month).
      from: '2026-12-28', the first day allowed. A date without a year is then the first one from that day on. */
  function parseDate(text, from) {
    const s = text.trim().toLowerCase().replace(/(\d)(st|nd|rd|th)\b/, '$1').replace(/,/g, ' '), now = today(); let m;
    if (!s) return null; if (fromIso(s)) return fromIso(s);
    if ((m = /^(sun(?:day)?|mon(?:day)?|tue(?:s(?:day)?)?|wed(?:s|nesday)?|thu(?:rs?(?:day)?)?|fri(?:day)?|sat(?:urday)?)\.?\s+(?=\d)/.exec(s))) { // 'wed 23 june': without a year the next one that is a Wednesday; a weekday that does not fit is not a date
      const rest = s.slice(m[0].length), d = parseDate(rest, from), fits = (x) => DAYS[x.getDay()].toLowerCase().startsWith(m[1].slice(0, 3)); if (!d || fits(d)) return d;
      const later = day(d.getFullYear() + 1, d.getMonth(), d.getDate()); return /^\d+[\s/.-]+\d+$|[a-z]$/.test(rest) && later.getDate() === d.getDate() && fits(later) ? later : null;
    }
    if (s in { today: 1, tomorrow: 1, yesterday: 1 }) return addDays(now, { today: 0, tomorrow: 1, yesterday: -1 }[s]);
    if ((m = /^(?:\+|in )\s*(\d+)\s*(d|days?|w|weeks?|m|months?)?$/.exec(s))) return m[2]?.[0] === 'm' ? addMonths(now, +m[1]) : addDays(now, m[1] * (m[2]?.[0] === 'w' ? 7 : 1));
    const w = DAYS.findIndex((d) => s.length > 2 && d.toLowerCase().startsWith(s.replace(/^next /, ''))); if (w >= 0) return addDays(now, (w - now.getDay() + 7) % 7 || 7);
    if ((m = MONTH.exec(s))?.[2] && monthOf(m) >= 0) { const a = day(+m[2], monthOf(m), 1), f = typeof from === 'string' && fromIso(from); return f && iso(a).slice(0, 7) === from.slice(0, 7) ? f : a; }
    let d, mo, y;
    if ((m = /^(\d{1,2})[\s/.-]+(\d{1,2})(?:[\s/.-]+(\d{2}|\d{4}))?$/.exec(s))) [d, mo, y] = [+m[1], m[2] - 1, m[3]];
    else if ((m = /^(\d{1,2})\s*([a-z]{3,})\s*(\d{2}|\d{4})?$/.exec(s))) [d, mo, y] = [+m[1], MONTHS.findIndex((x) => x.toLowerCase().startsWith(m[2])), m[3]];
    else return null;
    const real = (year) => { const out = day(year, mo, d); return mo >= 0 && out.getMonth() === mo && out.getDate() === d ? out : null; };
    if (y) return real(+y + (y.length === 2 ? 2000 : 0));
    const soon = real(now.getFullYear()), next = real(now.getFullYear() + 1);
    return typeof from === 'string' && fromIso(from) && next && (!soon || iso(soon) < from) ? next : soon;
  }

  /** Two days from '1 jun - 31 aug 2026', 'march', 'march 2025', 'march to may' or '2025'. One day is a stretch of one day. null when it makes no sense. */
  function parseSpan(text, from) {
    const p = text.trim().split(/\s+(?:to|–|-)\s+|\s*–\s*/); if (p.length > 2 || p.some((x) => !x.trim())) return null;
    const year = /\d{4}/.exec(p.at(-1))?.[0], one = (t, last) => {
      const s = t.trim().toLowerCase(), m = MONTH.exec(s), mo = monthOf(m); if (/^(19|20)\d{2}$/.test(s)) return last ? day(+s, 11, 31) : day(+s, 0, 1);
      if (mo < 0) { const d = parseDate(t, from); return d && year && !last && !/\d{4}/.test(t) ? day(+year, d.getMonth(), d.getDate()) : d; }
      let y = +(m[2] ?? year ?? today().getFullYear()); if (!m[2] && !year && typeof from === 'string' && iso(day(y, mo + 1, 0)) < from) y++;
      return last ? day(y, mo + 1, 0) : day(y, mo, 1);
    };
    const a = one(p[0], false), b = one(p.at(-1), true); if (!a || !b) return null; return a <= b ? [a, b] : [one(p[1] ?? p[0], false), one(p[0], true)];
  }

  /* Calendar: <div class="ui-cal" data-ui-calendar data-value="2026-12-28" data-min data-max data-months="2" data-mode="range"> */
  function calendar(el) {
    const range = el.dataset.mode === 'range', months = +(el.dataset.months ?? 1);
    const read = () => (el.dataset.value ?? '').split('/').filter(Boolean).map(fromIso);
    let [from, to] = read(), at = from ?? today(), view = day(at.getFullYear(), at.getMonth(), 1), half = null;
    const blocked = (d) => iso(d) < (el.dataset.min ?? '') || iso(d) > (el.dataset.max || '9999') || (el.dataset.disabled ?? '').split(' ').includes(iso(d));
    if (!from) { const d = iso(at), near = el.dataset.min && d < el.dataset.min ? el.dataset.min : el.dataset.max && d > el.dataset.max ? el.dataset.max : null; if (fromIso(near)) { at = fromIso(near); view = day(at.getFullYear(), at.getMonth(), 1); } }
    const draw = (focus) => {
      const a = from && iso(from), b = range ? to && iso(to) : a, now = iso(today());
      el.innerHTML = Array.from({ length: months }, (_, n) => {
        const first = addMonths(view, n), lead = (first.getDay() + 6) % 7, days = addMonths(first, 1), count = Math.round((days - first) / 864e5), name = `${MONTHS[first.getMonth()]} ${first.getFullYear()}`; let rows = '';
        for (let i = -lead; i < count; i += 7) rows += `<tr>${Array.from({ length: 7 }, (_, k) => { const d = addDays(first, i + k), v = iso(d); if (i + k < 0 || i + k >= count) return '<td></td>';
          const inside = range && a && b && a !== b && v >= a && v <= b, picked = v === a || v === b;
          return `<td role="gridcell" aria-selected="${!!(inside || picked)}" class="${inside ? 'is-in' : ''}${v === a ? ' is-from' : ''}${v === b ? ' is-to' : ''}"><button type="button" class="ui-cal__day${picked ? ' is-picked' : ''}" data-day="${v}" tabindex="${v === iso(at) ? 0 : -1}" aria-label="${DAYS[d.getDay()]} ${dateText(d)}"${v === now ? ' aria-current="date"' : ''}${blocked(d) ? ' disabled' : ''}>${d.getDate()}</button></td>`; }).join('')}</tr>`;
        return `<div class="ui-cal__month"><div class="ui-cal__head">${n === 0 ? `<button type="button" class="ui-btn ui-btn--ghost ui-btn--icon" data-go="-1" aria-label="Month before">${icon('chevron-left')}</button>` : '<span></span>'}<span class="ui-cal__title" aria-live="polite">${name}</span>${n === months - 1 ? `<button type="button" class="ui-btn ui-btn--ghost ui-btn--icon" data-go="1" aria-label="Next month">${icon('chevron-right')}</button>` : '<span></span>'}</div><table role="grid" aria-label="${name}"><thead><tr>${[1, 2, 3, 4, 5, 6, 0].map((k) => `<th scope="col" aria-label="${DAYS[k]}">${DAYS[k].slice(0, 2)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`;
      }).join('');
      let stop = $('.ui-cal__day[tabindex="0"]', el);
      if (!stop || stop.disabled) { // the way in must be a day that can be chosen
        stop?.setAttribute('tabindex', -1); const free = $$('.ui-cal__day:not(:disabled)', el);
        stop = (stop && (free.find((b) => b.dataset.day > iso(at)) ?? free.at(-1))) ?? free[0]; stop?.setAttribute('tabindex', 0);
      }
      if (focus) stop?.focus();
    };
    const go = (d) => { at = d; const n = (d.getFullYear() - view.getFullYear()) * 12 + d.getMonth() - view.getMonth(); if (n < 0) view = addMonths(view, n); if (n >= months) view = addMonths(view, n - months + 1); };
    const pick = (d) => {
      at = d; let done = true;
      if (!range) from = d; else if (!half) { half = from = to = d; done = false; } else { [from, to] = d < half ? [d, half] : [half, d]; half = null; }
      el.dataset.value = range ? `${iso(from)}/${iso(to)}` : iso(from); draw(true); emit(el, 'ui:change', { value: el.dataset.value, from: iso(from), to: iso(range ? to : from), done });
    };
    el.addEventListener('click', (e) => { const g = e.target.closest('[data-go]'), b = e.target.closest('[data-day]'); if (g) { const back = g.dataset.go; view = addMonths(view, +back); draw(); $(`[data-go="${back}"]`, el).focus(); } else if (b) { e.stopPropagation(); pick(fromIso(b.dataset.day)); } });
    el.addEventListener('pointerover', (e) => { const b = e.target.closest('[data-day]:not(:disabled)'); if (!half || !b) return; const d = fromIso(b.dataset.day); [from, to] = d < half ? [d, half] : [half, d]; if (iso(d) !== iso(at)) { at = d; draw(true); } });
    el.addEventListener('keydown', (e) => {
      if (!e.target.matches('[data-day]')) return; at = fromIso(e.target.dataset.day); const m = e.shiftKey ? 12 : 1, wd = (at.getDay() + 6) % 7;
      let d = { ArrowLeft: () => addDays(at, -1), ArrowRight: () => addDays(at, 1), ArrowUp: () => addDays(at, -7), ArrowDown: () => addDays(at, 7), PageUp: () => addMonths(at, -m), PageDown: () => addMonths(at, m), Home: () => addDays(at, -wd), End: () => addDays(at, 6 - wd) }[e.key]?.();
      if (!d) return; e.preventDefault(); const wish = d, way = d < at ? -1 : 1; // over the days that cannot be chosen, or back to the last one that can
      for (let n = 0; blocked(d) && n < 62; n++) d = addDays(d, way); if (blocked(d)) for (d = wish; blocked(d) && iso(d) !== iso(at);) d = addDays(d, -way);
      go(d); if (half) [from, to] = d < half ? [d, half] : [half, d]; draw(true);
    });
    el.uiSet = (v) => { el.dataset.value = v ?? ''; [from, to] = read(); half = null; go(from ?? today()); draw(); };
    draw();
  }

  /** Shows or hides "Write it like ..." under a field whose text cannot be read. */
  function complainer(el, input, like, reads) {
    const field = el.closest('.ui-field'); let error;
    // Without a field to put the words in, as in a toolbar, they hang under the box. A page that says it itself is left alone.
    const said = () => $$('.ui-error, [role="alert"], .ui-toast').filter((x) => x !== error && x.getClientRects().length && x.textContent.trim()).map((x) => x.textContent).join('|');
    const hang = () => { const was = said(); setTimeout(() => {
      const own = (input.getAttribute('aria-errormessage') ?? '').split(' ').some((id) => byId(id)?.textContent.trim()); if (!input.uiBad || !input.isConnected || own || said() !== was) return;
      if (!error) { error = document.createElement('p'); error.className = 'ui-error ui-error--hang'; error.innerHTML = `${icon('alert', 'sm')}<span>Write it like ${like}</span>`; el.append(error); input.setAttribute('aria-describedby', [input.getAttribute('aria-describedby'), idOf(error, 'err')].filter(Boolean).join(' ')); }
      error.hidden = false; error.classList.remove('is-end', 'is-up'); if (error.getBoundingClientRect().right > innerWidth - 8) error.classList.add('is-end');
      const r = error.getBoundingClientRect(); if (r.top < innerHeight && !error.contains(document.elementFromPoint(r.left + r.width / 2, Math.min(r.bottom - 6, innerHeight - 1)))) error.classList.add('is-up'); // cut off at the end of a panel
    }); };
    // It goes as soon as the text can be read: if it went on leaving the field, the button being pressed would jump away.
    input.addEventListener('input', () => { if (input.uiBad && (!input.value.trim() || reads(input.value))) show(false); });
    const show = (bad) => {
      if (bad) input.setAttribute('aria-invalid', true); else if (error || input.uiBad) input.removeAttribute('aria-invalid');
      input.uiBad = bad ? input.value : '';
      if (bad && !error && field) { error = document.createElement('p'); error.className = 'ui-error'; error.innerHTML = `${icon('alert', 'sm')}<span>Write it like ${like}</span>`; field.append(error); input.setAttribute('aria-describedby', [input.getAttribute('aria-describedby'), idOf(error, 'err')].filter(Boolean).join(' ')); }
      if (error) error.hidden = !bad; else if (bad) hang();
    };
    return show;
  }
  // No form goes off while a date or time on the screen could not be read, whatever the page would fall back to.
  addEventListener('submit', (e) => {
    if (e.submitter?.matches('[formnovalidate], [data-ui-close]')) return;
    const i = $$('[data-ui-date] input, [data-ui-time] input', e.target).find((x) => x.uiBad && x.uiBad === x.value && x.getClientRects().length); if (!i) return;
    e.preventDefault(); e.stopImmediatePropagation(); i.setAttribute('aria-invalid', true); i.focus();
  }, true);

  /* Date box: <div class="ui-control" data-ui-date> with an input and a button. "range" takes two days. */
  function dateField(el) {
    const input = $('input', el), btn = $('button', el), range = el.dataset.uiDate === 'range', pop = document.createElement('div');
    pop.className = 'ui-popover'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Choose a date'); btn.setAttribute('aria-haspopup', 'dialog'); btn.setAttribute('aria-expanded', false);
    const text = (v) => { const [a, b] = v.split('/').map(fromIso); return !a ? '' : !b || iso(a) === iso(b) ? dateText(a) : `${dateText(a, a.getFullYear() !== b.getFullYear())} – ${dateText(b)}`; };
    const days = (t) => (range ? parseSpan(t, input.dataset.min) : [parseDate(t, input.dataset.min)].filter(Boolean)) ?? [];
    const mark = complainer(el, input, range ? `${dateText(today())} to ${dateText(addDays(today(), 13))}` : dateText(today()), (t) => days(t).length > 0), complain = (bad) => { mark(bad); if (!bad) input.removeAttribute('aria-invalid'); };
    const set = (v, quiet) => { el.uiValue = v; if (quiet) { input.value = text(v); fresh(input); } else write(input, text(v)); complain(false); if (!quiet) emit(el, 'ui:change', { value: v }); };
    // The text stays, but the day chosen before does not: a form must never save a day that is not on the screen.
    const unread = () => { el.uiValue = ''; complain(true); emit(el, 'ui:change', { value: '', bad: true, text: input.value }); };
    btn.addEventListener('click', (e) => toggleBy(pop, btn, e, () => {
      if (!pop.firstChild) { document.body.append(pop); const c = document.createElement('div'); c.className = 'ui-cal'; Object.assign(c.dataset, { uiCalendar: '', value: el.uiValue ?? '', mode: range ? 'range' : 'day', months: range && innerWidth > 640 ? 2 : 1 }); for (const k of ['min', 'max', 'disabled']) if (input.dataset[k]) c.dataset[k] = input.dataset[k]; pop.append(c); enhance(c); c.addEventListener('ui:change', (x) => { x.stopPropagation(); if (x.detail.done) { set(range ? x.detail.value : x.detail.from); hide(pop); btn.focus(); } }); }
      else pop.firstChild.uiSet(el.uiValue);
      show(pop, btn, { align: 'end' }); btn.setAttribute('aria-expanded', true); $('.ui-cal__day[tabindex="0"]', pop)?.focus({ focusVisible: false });
    }));
    pop.addEventListener('toggle', (e) => e.newState === 'closed' && btn.setAttribute('aria-expanded', false));
    input.addEventListener('change', () => {
      if (!input.value.trim()) return set(''); const d = days(input.value); if (!d.length) return unread(); set(d.map(iso).join('/'));
    });
    el.uiSet = (v) => set(v, true); set(input.dataset.value ?? '', true);
  }

  /* Time box: a combobox filled with times, that also takes 9, 9:30, 930pm. data-ui-time is the step in minutes. */
  const timeText = (m) => { const h = Math.floor(m / 60) % 24; return `${h % 12 || 12}:${String(m % 60).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`; };
  function parseTime(text) { const m = /^(\d{1,2})(?:[:. ]?(\d{2}))?\s*(a|p)?m?$/i.exec(text.trim()); if (!m) return null; let h = +m[1]; const p = m[3]?.toLowerCase(); if (h > 23 || (m[2] ?? 0) > 59) return null; if (p === 'p' && h < 12) h += 12; if (p === 'a' && h === 12) h = 0; if (!p && h > 0 && h < 7) h += 12; return h * 60 + +(m[2] ?? 0); }
  function timeField(el) {
    const input = $('input', el), list = $('[role="listbox"]', el), step = +el.dataset.uiTime || 30, [a, b] = [el.dataset.min, el.dataset.max].map((x) => (x ? parseTime(x) : null));
    list.innerHTML = ''; for (let m = a ?? 0; m <= (b ?? 1439); m += step) list.insertAdjacentHTML('beforeend', `<div class="ui-option" role="option">${timeText(m)}</div>`);
    el.uiUnread = complainer(el, input, timeText(a ?? 570), (t) => parseTime(t) !== null);
    for (const type of ['change', 'blur']) input.addEventListener(type, () => { const m = parseTime(input.value); if (m !== null && (timeText(m) !== input.value || type === 'blur')) { write(input, timeText(m)); if (![...list.children].some((o) => o.textContent === input.value)) list.insertAdjacentHTML('beforeend', `<div class="ui-option" role="option" data-value="${input.value}">${input.value}</div>`); } });
    el.uiReads = (t) => { const m = parseTime(t); return m === null ? null : timeText(m); };
    combo(el); if (input.dataset.value) el.uiSet(input.dataset.value);
  }

  /* ---- number stepper, slider, files, search box, unsaved changes ---- */
  // The first press in a figure or date marks it, so typing replaces the old one instead of adding to it. A second press puts the cursor.
  const FIGURE = '.ui-input--num, input.ui-cell--num, .ui-stepper input, [data-ui-date] input'; let entered = null;
  document.addEventListener('pointerdown', (e) => { const i = e.target.closest?.(FIGURE); entered = i && i !== document.activeElement && !i.readOnly && !i.disabled ? i : null; }, true);
  document.addEventListener('click', (e) => { const i = entered; entered = null; if (i && i === e.target && i === document.activeElement && i.value && (i.selectionStart === null || i.selectionStart === i.selectionEnd)) i.select(); }, true);
  on('click', '[data-ui-step]', (e, b) => { const i = $('input', b.closest('.ui-stepper')), before = i.value; if (+b.dataset.uiStep > 0) i.stepUp(); else i.stepDown(); if (i.value !== before) { i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); } stepEnds(b.closest('.ui-stepper')); });
  const stepEnds = (s) => { const i = $('input', s); $$('[data-ui-step]', s).forEach((b) => { const lim = +b.dataset.uiStep > 0 ? i.max : i.min; b.setAttribute('aria-disabled', lim !== '' && (+b.dataset.uiStep > 0 ? +i.value >= +lim : +i.value <= +lim)); }); };
  on('input', '.ui-stepper input', (e, i) => stepEnds(i.closest('.ui-stepper')));
  const part = (r) => `${((r.value - (r.min || 0)) / ((r.max || 100) - (r.min || 0))) * 100}%`;
  /** Setting input.value in a script sends no event: draw the fill of a slider and the clear button again all the same. */
  function watchValue(i, paint) {
    const own = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
    Object.defineProperty(i, 'value', { configurable: true, enumerable: true, get() { return own.get.call(this); }, set(v) { own.set.call(this, v); paint(this, true); } });
  }
  on('reset', 'form', (e, f) => setTimeout(() => { $$('.ui-range', f).forEach((r) => paintRange(r, true)); $$('.ui-control > input', f).forEach(paintClear); }));
  function paintRange(r, quiet) {
    const two = r.closest('[data-ui-range2]'), out = r.id && $(`output[for~="${r.id}"]`);
    if (two) { const [a, b] = $$('input', two); if (!quiet && +a.value > +b.value) { if (r === a) a.value = b.value; else b.value = a.value; } two.style.setProperty('--a', part(a)); two.style.setProperty('--b', part(b)); a.style.zIndex = +a.value > (+a.max + +a.min) / 2 ? 1 : 0; }
    else r.style.setProperty('--v', part(r));
    if (out) out.textContent = (out.dataset.text ?? '{}').replace('{}', Number(r.value).toLocaleString('en-AU'));
  }
  on('input', '.ui-range', (e, r) => paintRange(r));
  const drag = (is) => (e, d) => { e.preventDefault(); d.classList.toggle('is-over', is); };
  on('dragover', '.ui-drop', drag(true)); on('dragleave', '.ui-drop', drag(false));
  on('drop', '.ui-drop', (e, d) => { drag(false)(e, d); if (e.dataTransfer.files.length) emit(d, 'ui:files', { files: [...e.dataTransfer.files] }); });
  on('change', '.ui-drop input[type="file"]', (e, i) => { emit(i.closest('.ui-drop'), 'ui:files', { files: [...i.files] }); i.value = ''; });
  on('click', '[data-ui-clear]', (e, b) => { const i = b.closest('.ui-control').querySelector('input'); write(i, ''); i.dispatchEvent(new Event('input', { bubbles: true })); i.focus(); });
  const paintClear = (i) => { const b = i.closest('.ui-control')?.querySelector('[data-ui-clear]'); if (b) b.hidden = !i.value; };
  on('input', '.ui-control input', (e, i) => paintClear(i));
  const dirty = (f, is) => { const bar = byId(f.dataset.uiDirty); if (bar) bar.hidden = !is; };
  on('input', 'form[data-ui-dirty]', (e, f) => dirty(f, true)); on('ui:change', 'form[data-ui-dirty]', (e, f) => dirty(f, true)); on('reset', 'form[data-ui-dirty]', (e, f) => dirty(f, false)); on('submit', 'form[data-ui-dirty]', (e, f) => dirty(f, false));

  /* ---- tables: data-ui-select, data-ui-sort ---- */
  const rowsOf = (t) => $$('tbody tr', t).filter((r) => !r.matches('.ui-table__group, .ui-table__expand'));
  const boxOf = (r) => $('.ui-check', r);
  function syncSelect(t) {
    const rows = rowsOf(t).filter(boxOf), picked = rows.filter((r) => boxOf(r).checked), bar = byId(t.dataset.uiSelect);
    rows.forEach((r) => r.setAttribute('aria-selected', boxOf(r).checked));
    $$('[data-ui-all]', document).filter((a) => t.contains(a) || bar?.contains(a)).forEach((a) => { a.checked = !!rows.length && picked.length === rows.length; a.indeterminate = picked.length > 0 && picked.length < rows.length; });
    if (bar) { bar.hidden = !picked.length; const n = $('[data-ui-count]', bar); if (n) n.textContent = `${picked.length} selected`; if (bar.parentElement.contains(t) && 'uiCover' in bar.dataset) $('thead', t).style.visibility = picked.length ? 'hidden' : ''; }
    emit(t, 'ui:select', { rows: picked });
  }
  on('change', '[data-ui-all]', (e, a) => { const t = a.closest('table') ?? $(`[data-ui-select="${a.closest('.ui-bulk').id}"]`); rowsOf(t).forEach((r) => { if (boxOf(r) && !r.hidden) boxOf(r).checked = a.checked; }); syncSelect(t); });
  let lastRow = null;
  on('click', '[data-ui-select] tbody .ui-check', (e, c) => { const t = c.closest('table'), rows = rowsOf(t), r = c.closest('tr'), i = rows.indexOf(r), j = rows.indexOf(lastRow); if (e.shiftKey && j >= 0) rows.slice(Math.min(i, j), Math.max(i, j) + 1).forEach((x) => { boxOf(x).checked = c.checked; }); lastRow = r; syncSelect(t); });
  on('click', '[data-ui-sort] .ui-sort', (e, b) => {
    const th = b.closest('th'), t = b.closest('table'), body = $('tbody', t), n = [...th.parentElement.children].indexOf(th), was = th.getAttribute('aria-sort'), groups = $$('.ui-table__group', body);
    t.uiOrder ??= [...body.children]; const dir = was === 'ascending' ? 'descending' : was === 'descending' && groups.length ? 'none' : 'ascending';
    $$('th[aria-sort]', t).forEach((x) => x.setAttribute('aria-sort', 'none')); th.setAttribute('aria-sort', dir);
    if (dir === 'none') { groups.forEach((g) => { g.hidden = false; }); body.append(...t.uiOrder); return; }
    const key = (r) => { const c = r.children[n], v = c.dataset.value ?? c.textContent.trim(), x = +v.replace(/[$,%\s]/g, '').replace('−', '-'); return v !== '' && !isNaN(x) ? x : v.toLowerCase(); };
    groups.forEach((g) => { g.hidden = true; });
    body.append(...rowsOf(t).map((r) => [key(r), r]).sort(([a], [b]) => (typeof a === 'number' && typeof b === 'number' ? a - b : String(a).localeCompare(String(b))) * (dir === 'ascending' ? 1 : -1)).map(([, r]) => r));
    say(`Sorted by ${b.textContent.trim()}, ${dir}`);
  });

  /* ---- tree: ul[role=tree] > li[role=treeitem][aria-expanded] > .ui-tree__row + ul[role=group] ---- */
  const nodes = (t) => $$('[role="treeitem"]', t).filter((n) => !n.parentElement.closest('[aria-expanded="false"]'));
  function pickNode(n, focus = true) { const t = n.closest('[role="tree"]'); $$('[role="treeitem"]', t).forEach((x) => { x.tabIndex = x === n ? 0 : -1; x.setAttribute('aria-selected', x === n); }); if (focus) n.focus({ focusVisible: false }); emit(n, 'ui:change', { value: n.dataset.value ?? n.id }); }
  const fold = (n, is) => n.hasAttribute('aria-expanded') && n.setAttribute('aria-expanded', is ?? n.getAttribute('aria-expanded') !== 'true');
  on('click', '.ui-tree__row', (e, r) => { if (e.target.closest('button, a, input')) return; const n = r.parentElement; fold(n); pickNode(n); });
  on('keydown', '[role="treeitem"]', (e, n) => {
    if (e.target !== n) return; const l = nodes(n.closest('[role="tree"]')), i = l.indexOf(n), isShut = n.getAttribute('aria-expanded') === 'false', go = (x) => { if (x) { x.tabIndex = 0; n.tabIndex = -1; x.focus(); } };
    const act = { ArrowDown: () => go(l[i + 1]), ArrowUp: () => go(l[i - 1]), Home: () => go(l[0]), End: () => go(l.at(-1)), ArrowRight: () => (isShut ? fold(n, true) : go($('[role="treeitem"]', n))), ArrowLeft: () => (n.getAttribute('aria-expanded') === 'true' ? fold(n, false) : go(n.parentElement.closest('[role="treeitem"]'))), Enter: () => { fold(n); pickNode(n); }, ' ': () => { fold(n); pickNode(n); } }[e.key];
    if (act) { e.preventDefault(); act(); }
  });

  /* ---- chart: <figure class="ui-chart" data-ui-chart='{"type":"bar","labels":[],"series":[{"name":"","values":[]}]}'> ----
     type bar, line or area. Also: stacked, format (money, percent, number), height, zero:false, ahead (last n points are a forecast). */
  const FORMAT = { money: (n) => `${n < 0 ? '−' : ''}$${Math.abs(n).toLocaleString('en-AU', { maximumFractionDigits: Math.abs(n) < 100 && n % 1 ? 2 : 0 })}`, percent: (n) => `${n}%`, number: (n) => n.toLocaleString('en-AU') };
  const short = (n, f) => { const a = Math.abs(n), k = a >= 1e6 ? [1e6, 'm'] : a >= 1e4 ? [1e3, 'k'] : null; return k ? f(+(n / k[0]).toFixed(1)) + k[1] : f(n); };
  function chart(el, spec) {
    const { type = 'bar', labels, series, stacked, height = 220, ahead = 0 } = spec, f = FORMAT[spec.format] ?? FORMAT.number, cls = (s, i) => `ui-s${s.colour ?? i + 1}`;
    $$('.ui-legend, svg, .ui-chart__table, .ui-chart__tip', el).forEach((x) => x.remove());
    if (series.length > 1) el.insertAdjacentHTML('beforeend', `<ul class="ui-legend">${series.map((s, i) => `<li class="${cls(s, i)}">${escape(s.name)}</li>`).join('')}</ul>`);
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); el.append(svg); svg.setAttribute('aria-hidden', true);
    el.insertAdjacentHTML('beforeend', `<div class="ui-sr ui-chart__table"><table><caption>${escape(spec.title ?? $('figcaption', el)?.textContent ?? 'Figures')}</caption><tr><td></td>${series.map((s) => `<th scope="col">${escape(s.name)}</th>`).join('')}</tr>${labels.map((l, i) => `<tr><th scope="row">${escape(l)}</th>${series.map((s) => `<td>${f(s.values[i])}</td>`).join('')}</tr>`).join('')}</table></div><div class="ui-chart__tip" hidden></div>`);
    const tipEl = $('.ui-chart__tip', el), totals = labels.map((_, i) => (stacked ? [series.reduce((t, s) => t + s.values[i], 0)] : series.map((s) => s.values[i]))).flat();
    let hi = Math.max(...totals, spec.zero === false ? -Infinity : 0), lo = Math.min(...totals, spec.zero === false ? Infinity : 0);
    const raw = (hi - lo || 1) / 4, mag = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 2.5, 5, 10].find((m) => m * mag >= raw) * mag;
    hi = Math.ceil(hi / step) * step; lo = Math.floor(lo / step) * step;
    const draw = () => {
      const W = el.clientWidth; if (!W) return; const ticks = []; for (let v = lo; v <= hi + step / 2; v += step) ticks.push(+v.toFixed(6));
      const L = Math.max(...ticks.map((t) => short(t, f).length)) * 7 + 10, R = 6, T = 8, B = 24, w = W - L - R, h = height - T - B, slot = w / labels.length;
      const y = (v) => T + h - ((v - lo) / (hi - lo)) * h, x = (i) => L + slot * (i + 0.5), every = Math.ceil(labels.reduce((m, l) => Math.max(m, l.length), 0) * 7.5 / slot);
      let s = ticks.map((t) => `<line class="${t === 0 ? 'ui-chart__base' : 'ui-chart__grid'}" x1="${L}" x2="${W - R}" y1="${y(t)}" y2="${y(t)}"/><text class="ui-chart__tick" x="${L - 8}" y="${y(t) + 4}" text-anchor="end">${short(t, f)}</text>`).join('');
      s += labels.map((l, i) => ((labels.length - 1 - i) % every ? '' : `<text class="ui-chart__tick" x="${x(i)}" y="${height - 5}" text-anchor="middle">${escape(l)}</text>`)).join('');
      s += labels.map((_, i) => `<rect class="ui-chart__hit" data-i="${i}" x="${L + slot * i}" y="${T}" width="${slot}" height="${h}"/>`).join('');
      if (type === 'bar') {
        const n = stacked ? 1 : series.length, bw = Math.min(28, (slot * 0.68 - (n - 1) * 2) / n), group = bw * n + (n - 1) * 2;
        labels.forEach((_, i) => { let up = 0; series.forEach((d, k) => { const v = d.values[i]; if (!v) return; const a = stacked ? up : 0, top = y(Math.max(a, a + v)), bh = Math.max(1, Math.abs(y(a) - y(a + v)) - (stacked && k ? 2 : 0)), bx = x(i) - group / 2 + (stacked ? 0 : k * (bw + 2)), r = !stacked || k === series.length - 1 ? Math.min(3, bw / 2, bh) : 0; up += v; s += v > 0 ? `<path class="ui-chart__bar ${cls(d, k)}" pointer-events="none" d="M${bx} ${top + bh}v${-(bh - r)}q0 ${-r} ${r} ${-r}h${bw - 2 * r}q${r} 0 ${r} ${r}v${bh - r}z"/>` : `<path class="ui-chart__bar ${cls(d, k)}" pointer-events="none" d="M${bx} ${top}v${bh - r}q0 ${r} ${r} ${r}h${bw - 2 * r}q${r} 0 ${r} ${-r}v${-(bh - r)}z"/>`; }); });
      } else series.forEach((d, k) => {
        const p = d.values.map((v, i) => [x(i), y(v)]), line = (q) => `M${q.map((c) => c.join(' ')).join('L')}`, cut = p.length - ahead;
        if (type === 'area') s += `<path class="ui-chart__area ${cls(d, k)}" pointer-events="none" d="${line(p)}L${p.at(-1)[0]} ${y(Math.max(lo, 0))}L${p[0][0]} ${y(Math.max(lo, 0))}z"/>`;
        s += `<path class="ui-chart__line ${cls(d, k)}" pointer-events="none" d="${line(p.slice(0, cut))}"/>`; if (ahead) s += `<path class="ui-chart__line is-ahead ${cls(d, k)}" pointer-events="none" d="${line(p.slice(cut - 1))}"/>`;
        s += `<circle class="ui-chart__dot ${cls(d, k)}" pointer-events="none" cx="${p[cut - 1][0]}" cy="${p[cut - 1][1]}" r="4.5"/>`;
      });
      svg.setAttribute('viewBox', `0 0 ${W} ${height}`); svg.setAttribute('height', height); svg.innerHTML = s;
    };
    const showAt = (i, px) => { tipEl.hidden = i === undefined; if (i === undefined) return; tipEl.innerHTML = `<b>${escape(labels[i])}${ahead && i >= labels.length - ahead ? ', forecast' : ''}</b>${series.map((s, k) => `<div class="${cls(s, k)}">${escape(s.name)}<b>${f(s.values[i])}</b></div>`).join('')}`; tipEl.style.top = `${svg.offsetTop + 4}px`; tipEl.style.left = `${px > el.clientWidth / 2 ? px - tipEl.offsetWidth - 14 : px + 14}px`; };
    svg.onpointermove = (e) => { const r = e.target.closest('[data-i]'); if (r) showAt(+r.dataset.i, e.clientX - el.getBoundingClientRect().left); }; svg.onpointerleave = () => showAt();
    draw(); el.uiWatch?.disconnect(); let was = el.clientWidth; el.uiWatch = new ResizeObserver(() => { if (el.clientWidth !== was) { was = el.clientWidth; draw(); } }); el.uiWatch.observe(el);
  }

  /* ---- toast ----
     Only the newest Undo stays: an older one would bring back a state that is gone. replace: false keeps them side by side,
     replace: true clears every earlier toast, replace: 'name' only the last one with that name. */
  let queue = [], live, liveTimer;
  function speak(text, host) { // the message on its own, in a place a screen reader can hear while a dialog is open
    if (!live) { live = document.createElement('div'); live.className = 'ui-sr'; live.style.cssText = 'position:fixed;left:0;top:0'; live.setAttribute('role', 'status'); live.dataset.uiLive = ''; }
    if (live.parentNode !== host) host.append(live);
    queue.push(text); live.textContent = ''; clearTimeout(liveTimer); liveTimer = setTimeout(() => { live.textContent = queue.join(' '); queue = []; }, 80);
  }
  /** Keeps toasts off what is fixed to the bottom of the window: a save bar, a tab bar, the foot of a sheet, a reply box. */
  const WRITE = 'textarea, [contenteditable=""], [contenteditable="true"]';
  function lift(w) {
    w.style.removeProperty('--toast-lift'); if (!isOpen(w) || !w.children.length || /top/.test(w.dataset.uiAt)) return;
    const r = w.getBoundingClientRect(), H = innerHeight, low = (n) => n.bottom >= H - 40, found = new Set($$('.ui-savebar, .ui-tabbar, .ui-dialog__foot, [data-ui-foot]'));
    for (const x of [r.left + 8, (r.left + r.right) / 2, r.right - 8]) for (const y of [r.top + 8, r.bottom - 8, H - 4]) for (const hit of document.elementsFromPoint(x, y)) {
      if (w.contains(hit)) continue;
      for (let p = hit; p && p !== document.body && p !== html && p.offsetHeight < H * 0.4; p = p.parentElement) {
        if (found.has(p) || !low(p.getBoundingClientRect())) continue; const css = getComputedStyle(p);
        if (/fixed|sticky/.test(css.position) ? css.bottom !== 'auto' : (p.matches(WRITE) || p.querySelector(WRITE)) && !scrolls(p)) found.add(p);
      }
    }
    let up = 0;
    for (const p of found) {
      if (w.contains(p) || !p.getClientRects().length || behindModal(p)) continue;
      const b = p.getBoundingClientRect();
      if (b.bottom > r.top && b.top < H && b.left < r.right && b.right > r.left && (b.top < r.bottom || low(b)) && r.bottom - b.top > -8) up = Math.max(up, r.bottom - b.top + 24);
    }
    if (up > 0 && up < H * 0.5) w.style.setProperty('--toast-lift', `${Math.round(up)}px`);
  }
  const scrolls = (el) => { for (let p = el.parentElement; p; p = p.parentElement) if (p.scrollHeight > p.clientHeight + 1 && (p === html || /auto|scroll/.test(getComputedStyle(p).overflowY))) return true; return false; };
  const relift = () => { const w = $('.ui-toasts'); if (w?.children.length) lift(w); };
  addEventListener('resize', relift);
  for (const type of ['click', 'input', 'focusin']) document.addEventListener(type, () => $('.ui-toast') && setTimeout(relift, 40), true); // a bar may have come or grown

  // A photo that does not load leaves the initials under it.
  document.addEventListener('error', (e) => { if (e.target.matches?.('.ui-avatar > img')) e.target.hidden = true; }, true);

  // What was pressed last: often it is taken away or drawn again before the message about it comes.
  let lastPress = null;
  document.addEventListener('click', (e) => { const b = e.target.closest?.('button, a[href], input, [tabindex]'); if (b && !b.closest('.ui-toasts')) lastPress = { was: remember(b), at: performance.now() }; }, true);

  function toast(text, { kind = 'good', action, onAction, ms = 6000, replace, at, width } = {}) {
    const host = $$('dialog:modal').at(-1) ?? document.body; let w = $('.ui-toasts');
    if (!w) { w = document.createElement('div'); w.className = 'ui-toasts'; w.setAttribute('role', 'region'); w.setAttribute('aria-label', 'Messages'); w.setAttribute('popover', 'manual'); }
    if (w.parentNode !== host) host.append(w);
    let back = remember(document.activeElement) ?? (lastPress && performance.now() - lastPress.at < 5000 ? lastPress.was : null); // for when Undo or the cross goes away with the focus on it
    [...w.children].filter((x) => replace === true || (replace && x.uiName === replace) || (action && x.uiUndo && replace !== false)).forEach((x) => (x.uiOff ? x.uiOff() : x.remove()));
    if (!isOpen(w)) w.showPopover();
    const spot = at ?? html.dataset.uiToasts ?? ''; if (spot) w.dataset.uiAt = spot; else w.removeAttribute('data-ui-at');
    const t = document.createElement('div'); t.className = `ui-toast ui-toast--${kind}`; t.uiUndo = !!action; t.uiName = replace;
    if (width) t.style.setProperty('--toast-width', typeof width === 'number' ? `${width}px` : width);
    t.innerHTML = `${icon({ bad: 'x-circle', warn: 'alert', info: 'info' }[kind] ?? 'check-circle')}<p>${escape(text)}</p>${action ? `<button type="button" class="ui-btn ui-btn--ghost ui-btn--sm">${escape(action)}</button>` : ''}<button type="button" class="ui-btn ui-btn--ghost ui-btn--sm ui-btn--icon" data-ui-dismiss aria-label="Dismiss">${icon('x', 'sm')}</button>`;
    let timer, over = false, inside = false, gone = false;
    const run = () => { clearTimeout(timer); if (ms && !gone && !over && !inside) timer = setTimeout(off, ms); };
    const off = () => { const had = (inside || over) && (t.contains(document.activeElement) || lost()); gone = true; clearTimeout(timer); t.remove(); if (had) refocus(back); if (isOpen(w) && !w.children.length) w.hidePopover(); };
    t.uiOff = off;
    if (action) $('.ui-btn', t).onclick = () => { off(); onAction?.(); };
    w.append(t); while (w.children.length > 3) w.firstChild.remove();
    t.onpointerenter = () => { over = true; clearTimeout(timer); }; t.onpointerleave = () => { over = false; run(); };
    t.addEventListener('focusin', (e) => { inside = true; clearTimeout(timer); if (!back && e.relatedTarget && !w.contains(e.relatedTarget)) back = remember(e.relatedTarget); });
    t.addEventListener('focusout', (e) => { if (!t.contains(e.relatedTarget)) { inside = false; run(); } });
    lift(w); requestAnimationFrame(() => t.isConnected && lift(w)); speak(action ? `${text}${/[.!?…]$/.test(text) ? '' : '.'} Button: ${action}` : String(text), host);
    run(); return t;
  }
  toast.clear = () => $$('.ui-toast').forEach((t) => (t.uiOff ? t.uiOff() : t.remove()));

  /* ---- start: every element that needs setting up, now and when it is added later ---- */
  const done = new WeakMap(); // element -> the parts it already has
  const PARTS = {
    '[data-ui-menu]': (b) => { b.setAttribute('aria-haspopup', 'menu'); b.setAttribute('aria-expanded', false); if (b.matches('.ui-menu__item') && !$('.ui-icon:last-child', b)) b.insertAdjacentHTML('beforeend', icon('chevron-right', 'sm')); },
    '[data-ui-popover]': (b) => { b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-expanded', false); const p = byId(b.dataset.uiPopover); p?.setAttribute('popover', 'auto'); if (p && !p.hasAttribute('role')) p.setAttribute('role', 'dialog'); if (p && !p.getAttribute('aria-label')) p.setAttribute('aria-label', b.getAttribute('aria-label') ?? b.textContent.trim()); },
    '.ui-menu[popover]': (m) => { if (!m.hasAttribute('role')) m.setAttribute('role', $('.ui-menu__search', m) ? 'dialog' : 'menu'); if (!m.getAttribute('aria-label')) { const by = $(`[data-ui-menu="${m.id}"]`); m.setAttribute('aria-label', by?.getAttribute('aria-label') || by?.textContent.trim() || 'Menu'); } },
    '.ui-menu__item:not([role])': (i) => i.setAttribute('role', 'menuitem'),
    '[data-ui-toggle]': (b) => { b.setAttribute('aria-controls', b.dataset.uiToggle); b.setAttribute('aria-expanded', !byId(b.dataset.uiToggle)?.hidden); },
    '[data-ui-tip].ui-btn--icon:not([aria-label])': (b) => b.setAttribute('aria-label', b.dataset.uiTip),
    '[data-ui-key]': (b) => b.setAttribute('aria-keyshortcuts', b.dataset.uiKey.replace('mod', mac ? 'Meta' : 'Control')),
    '[data-ui-kbd]': (k) => { k.textContent = keyText(k.dataset.uiKbd); },
    '.ui-sheet__grip': (g) => { if (!g.getAttribute('aria-label')) g.setAttribute('aria-label', 'Close'); },
    '[role="tablist"]': (l) => { const t = $$('[role="tab"]', l), sel = t.find((x) => x.getAttribute('aria-selected') === 'true') ?? t[0]; t.forEach((x) => { const p = byId(x.getAttribute('aria-controls')); if (p) { p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', idOf(x, 'tab')); } }); paintTabs(l, sel); },
    '.ui-tabs, .ui-figs': edges,
    '[role="tree"]': (t) => $$('[role="treeitem"]', t).forEach((n, i) => { n.tabIndex = i ? -1 : 0; if (!n.hasAttribute('aria-label')) n.setAttribute('aria-label', $('.ui-tree__row', n).textContent.trim()); }),
    '[data-ui-time]': timeField, '[data-ui-combo]:not([data-ui-time])': combo, '[data-ui-calendar]': calendar, '[data-ui-date]': dateField,
    '.ui-stepper': stepEnds, '.ui-range': (r) => { paintRange(r); watchValue(r, paintRange); }, '.ui-control > input': (i) => { paintClear(i); if (i.closest('.ui-control').querySelector('[data-ui-clear]')) watchValue(i, paintClear); }, 'table[data-ui-select]': syncSelect,
    '[data-ui-chart]': (el) => chart(el, JSON.parse(el.dataset.uiChart)),
    '[data-ui-some]': (c) => { c.indeterminate = true; },
    '[data-ui-icon]': (el) => { const [n, size] = el.dataset.uiIcon.split(' '), names = [...el.classList], box = document.createElement('template'); box.innerHTML = icon(n, size); box.content.firstChild.classList.add(...names); el.replaceWith(box.content); },
    '[data-ui-art]': (el) => { el.outerHTML = art(el.dataset.uiArt); },
    'use[href^="#i-"]': (u) => { if (!ICONS[u.getAttribute('href').slice(3)]) console.error(`ui.js: no icon "${u.getAttribute('href')}"`); },
  };
  function enhance(at) {
    if (at.nodeType !== 1 && at.nodeType !== 9) return;
    for (const [sel, fn] of Object.entries(PARTS)) for (const el of [...(at.matches?.(sel) ? [at] : []), ...$$(sel, at)]) {
      const had = done.get(el) ?? new Set(); if (had.has(sel)) continue;
      done.set(el, had.add(sel)); fn(el);
    }
  }
  /** Shows what belongs to a state: <div data-ui-when="default many">. Without ?state= it is "default". */
  function setState(name) { api.state = name; $$('[data-ui-when]').forEach((el) => { el.hidden = !el.dataset.uiWhen.split(' ').includes(name); }); emit(document, 'ui:state', { state: name }); }

  // The second half of a double press must not land on what the first one opened. A part that has just come up takes no press and no Enter for a moment.
  const settling = new Map(); let lateClick = false, lateEnter = false;
  const letSettle = (el, ms = 500) => { if (el) settling.set(el, performance.now() + ms); return el; };
  const isSettling = (target) => { const now = performance.now(); let hit = false; for (const [el, until] of settling) if (now >= until) settling.delete(el); else if (target instanceof Node && el.contains(target)) hit = true; return hit; };
  const swallow = (e) => { e.preventDefault(); e.stopImmediatePropagation(); };
  for (const type of ['pointerdown', 'mousedown', 'click', 'dblclick']) addEventListener(type, (e) => {
    if (!e.isTrusted) return; const early = isSettling(e.target); if (type === 'pointerdown') lateClick = early; // pressed too early, let go later: still not a press
    if (early || (lateClick && type !== 'pointerdown' && e.detail)) swallow(e);
  }, true);
  addEventListener('keydown', (e) => { if (e.key !== 'Enter' || !e.isTrusted) return; if (isSettling(e.target)) lateEnter = true; else if (!e.repeat) lateEnter = false; if (lateEnter) swallow(e); }, true); // a held Enter counts as one press
  addEventListener('keyup', (e) => { if (e.key === 'Enter') lateEnter = false; }, true);

  const api = window.ui = { icon, art, icons: Object.keys(ICONS), escape, mark, matches, keyText, isKey, open, close, show, hide, place, listbox, chart, toast, emit, say, enhance, setState, state: params.get('state') || 'default',
    write, settle: letSettle, date: { today, parse: parseDate, parseSpan, text: dateText, iso, fromIso, addDays, addMonths, MONTHS, DAYS }, money: (n, sign = '$') => `${n < 0 ? '−' : ''}${sign}${Math.abs(n).toLocaleString('en-AU', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` };

  function start() {
    const box = document.createElement('div'); box.hidden = true;
    box.innerHTML = `<svg>${Object.entries(ICONS).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 20 20">${v}</symbol>`).join('')}${Object.entries(ART).map(([k, v]) => `<symbol id="art-${k}" ${k === 'shelf' ? 'viewBox="0 0 640 720" preserveAspectRatio="xMidYMid slice"' : 'viewBox="0 0 160 120"'}>${v}</symbol>`).join('')}</svg>`;
    document.body.append(box); setState(api.state); enhance(document);
    new MutationObserver((list) => list.forEach((m) => m.addedNodes.forEach(enhance))).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
