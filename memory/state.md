# State

As of 2026-12-31. **A building wave is running** (started 2026-12-31): the 34 types and 56 options in `backlog.json`, in runs of at most 9 agents, and beside it round 6 of widening the map. What is still open of it: `node scripts/status.mjs --build`. Unfinished folders in `web/` belong to it. 406 web types with 2,822 options and 301 device components are built.

**Where the work stands**
- **Mapping** is done as far as it pays (`map/README.md`). **Building** covers every piece rated 50 or more, bar three on purpose. **Reviewing** has to be done again: see the next point.
- **The review method changed on 2026-12-30.** Judge as a person, not as a bot: `skills/handfeel-ux-atlas/references/people.md`, `docs/REVIEWING.md`, `scripts/glance.mjs`. No type has been reviewed that way yet, so the first few are also a test of the method: look at what comes back before you start many. 209 types have an older review (`node scripts/status.mjs --again`), 197 none.
- **What comes next** is in [next.md](next.md).

**Starting in a fresh copy or worktree:** `npm install && npx playwright install chromium`, then `node scripts/status.mjs`. Work in small commits and push to `main`; generated files only with `npm run index`. The owner's own checkout has a commit hook that stops private words. A fresh clone has not: read your diff for names, emails and paths before you commit.

**Only on the owner's computer:** `.parked/`, about 38 unfinished drafts of device components that were set aside on purpose. Nothing depends on them.

**The old web address** is served by the repo `mj1618/handfeel-ui-library` (`build.mjs` and a workflow, copied text files are refreshed on Mondays). It checks out this repo by name, so after another rename change it there too.

What is planned, built and tested is read from the files: [index/status.md](../index/status.md) or `node scripts/status.mjs`. Do not keep such lists here.

Everyday components without a first-use test cannot get the verdict `ship`, so `ship-with-caveats` on those often means "no first-use test", not "has a fault". `openIssues` tells which. The faults fixed on 2026-12-28 in 18 components were only checked by the agent that fixed them.

## Faults in the kit, seen by several testers

Nobody has fixed these, because every demo depends on `kit/`. Do it as its own change and run the full check after it.

- **Toasts on a phone** cover buttons near the bottom for 6 to 10 seconds, also above a bottom bar unless the page sets `--bar-bottom`. By far the most reported. Demos work around it with `data-ui-toasts="top left"` or by scrolling.
- **Toasts stack**, so an old Undo stays beside a new one unless `replace: true` is passed; with it, two quick deletions lose the first Undo.
- **Combobox with `data-ui-create`** drops the typed name when the field is left after Escape or by pressing a separate submit button.
- **Date field:** Enter also submits the form; `data-min` changed later is ignored; a typed range past `data-max` is accepted; "29 mar" without a year becomes a past date unless `data-min` is set.
- **Stepper:** a typed number outside min and max stays visible.
- **`ui.show()`** with any `side` places the element to the right. A menu opened with an arrow key fires no click on its button.
- **Sticky bottom bars** get no scroll padding, so Tab moves focus behind them.
- **No fixed content colours:** `--c1` to `--c8` change hue between themes, so water turns brown and "Navy" is not navy.
- **Date field without a calendar button** throws and leaves the later pickers on the page dead.
- **`ui-pagehead`** with three buttons covers its title at 390 px; no check sees it.
- **Reported by several builders in the last waves, not fixed:** two cells with `data-m="meta"` in one `ui-table--reflow` row are drawn on top of each other on a phone; `ui.show()` from script leaves the focus where it was and its `side` only knows "beside"; `ui.icon()` is a block, so it breaks a line of text; a toast can cover a save bar or the last button of a page; `ui-sr` text in a sideways scrolling row widens the page unless the row has `position: relative`; the kit throws when a demo redraws its own tabs or tree inside its key handler.
- **GitHub's browser starts with a pointer event at 0, 0**, a Mac does not. A demo that opens something on hover in the top left corner passes here and fails there ("looks the same as the default"). Ignore pointer events at 0, 0.
- **Icons missing in the kit**, drawn inline each time: camera, fingerprint, sound on and off, plain play and pause, skip 10 seconds, captions, hang up, raised hand, unlock, bell off, swap, leave full screen, places (Wi-Fi, parking, lift).
- **`check.mjs` warns without reason** about fixed colours for skin, drawn photos and scan codes (they must not turn in dark themes), and about `fetch(` and addresses in code that is only shown as text.
- **Dialogs** do not close with the browser's Back button.

Met while building wave 2 (2026-12-29), each by two or more builders:

- **Icons are `display: block`**, so an icon inside a sentence or link drops to its own line. An inline form is missing.
- **`ui-table--reflow`:** two cells with the same `data-m` are drawn on top of each other on a phone, and `check.mjs` does not see it. Without a tick cell the cards sit 14 px too far right.
- **A theme cannot be set on a part of a page** (paper, export preview, dark ground), because tokens hang on `html[data-theme]`.
- **`ui-tabs`** has a negative side margin: sideways scroll in an edge-to-edge panel. Every `role=tablist` with `aria-controls` hides its other panels.
- **A width on `ui-menu--sheet` or `ui-popover--sheet`** also applies to the phone sheet. Put it in a media query.
- **`mark`** is bold and underlined without a ground; there is no highlighter colour.
- **`ui.show()` from a button:** pressing the button again closes and reopens the popover; during a long press it closes when the finger lifts.
- **`<i data-ui-icon>` becomes an `<svg>` after the page script ran**, so its id, style and `hidden` are lost.
- **Missing icons and parts:** camera, play, plain pause, speaker, filled star, heart and bookmark, fingerprint, locate, palette; a count on the corner of an icon; a colour swatch; caution text under a field; field joined to a button.

## Faults in the test tools

- `drive.mjs`: a drag with only `path` starts at the middle of the screen; give `x` and `y`. `announced` also lists alerts that are hidden. No step for holding at the end of a drag, or two touches beside a pen.
- `drive.mjs --theme dark` is accepted and shows the light theme. The key is `plain-dark`; web demos open in `paper` unless `--theme plain` is given.
- `measure.mjs`: sees only the first screen without `--after`; `keyboardOnly` is false for anything moved with arrow keys or in a terminal, and true for a focus ring that is hidden under the element. Correct it by hand and say so.
- `check.mjs`: warns about 16 px checkboxes that sit in a 44 px label.
