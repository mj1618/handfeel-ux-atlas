# State

As of 2026-12-31. 1065 web types with 9,057 options and 396 device components are built. Many waves were built that day: 34 types with 54 options from pieces rated 40 to 49, 255 types from pieces rated 28 to 39, 124 types from pieces rated 24 to 27, 68 types from pieces rated 22 and 23, 88 types from pieces rated 19 to 21, 90 types from pieces rated 17 and 18 (more are being built, see `backlog.json`), 2022 options that are new ways of common pieces, found in rounds 6 to 8 of the map, and 95 device components for watch, TV, car, kiosk, terminal, smart home and phone. None of it is reviewed. Before anybody relies on them, an expert has to check the medical wording (`vaccinations-allergies`, `patient-lists`, `clinic-websites`, `health-topic-pages`, `habit-and-fitness-trackers`, `medicines-and-interactions`, `vital-signs`, `diagnosis-lists`, `medical-billing`, `medical-calculators`, `medical-notes`, `hospital-boards`, `clinical-exams`, `live-health-monitors` (invented alarm limits), `urgent-results-and-consults`, `patient-and-business-referrals`, `admission-and-discharge`, `home-health-readings`, `baby-trackers` (WHO growth curves), `time-since-counters` (fasting stages), `workout-plans`), above all `prescriptions`: its medicines, limits, warnings, weeks and risk figures are invented for teaching (each page says "Example data, not medical advice"); and the safety steps in `trades-websites`, gas above all. The requirement numbers in `risk-and-compliance/controls-to-standards` (ISO 27001, PCI DSS, SOC 2, Privacy Act) were written from memory: look them up. The same goes for the score tables in `ingredients-and-nutrition` the safety advice in `emergency-and-public-works-pages`, the emergency numbers in `buttons/emergency-button`, the help lines, their hours and the safety steps in `crisis-help` (real numbers of five countries, read on 2026-12-31: check them again before every use), the tax dates and amounts in `payroll-tax` (US, from IRS pages), the allergens in `dish-costs-and-allergens` (UK list), `pet-records`, the withdrawal rules in `withdraw-after-sending`, the pest signs and first steps in `trades-websites/what-did-you-see`, `baby-trackers/time-between-contractions` (when to ring: NHS), `medical-calculators/drip-rate` (formula from a nursing textbook, own limits), `emergency` and bank numbers in `claims-and-incidents`, `driving-hours-left` in `fleet-vehicles` (EU), papers in `candidate-pages/right-to-work-check` (Australia), **the steps in `crisis-help/first-aid-step-by-step` and `crisis-help/allergic-reaction-steps` (a clinician must read them)**, **the doses in `medicines-and-interactions/dose-reference-for-staff` and `health-diaries/fever-and-next-dose` (a clinician must read them)**, the tax rates in `checkers-calculators/which-kind-of-company` (Australia 2026-27), the travel rules in `pet-records/papers-before-the-trip` (EU), the risk sentence in `start-investing/share-of-people-who-lose`, the drink units (UK), the keeping times in `ingredients-and-nutrition/how-long-it-keeps` (one brochure), the Japanese and Chinese readings in `text-styles/reading-aid-above-characters` (a native reader must read them), the privacy questions in `risk-and-compliance/before-data-is-used-in-a-new-way` (EU), the food advice in `baby-trackers/first-foods`, the waiting times in `ways-to-give/give-blood-again` (Australia), the risk advice in `weather-forecasts/avalanche-by-height-and-direction`, the health advice in `hazard-and-crime-maps/illness-near-you` (US pages), the drug amounts in `anaesthesia-and-dialysis-records`, the visit windows in `clinical-trials`, the pay rules in `work-injury-and-return-to-work`, the scales and zones in `medical-charts`, the 85% rule in `harvest-and-yield` (Australia, 2012 text), the answer times in `write-to-public-officials`, the count steps in `surgical-counts-and-implants` (one Welsh health board), the ranges in `body-scan-results`, the lease sums in `commercial-leases/lease-liability-schedule`, the tax rules in `invoice-editors/what-the-law-asks` (Portugal), the credit rules in `loans-and-credit-scores/when-you-cannot-pay` (Australia), the counting rules in `controlled-drugs` (Scotland, Victoria, US), the lending figures in `mortgages`, the danger signs in `chemicals-and-safety-sheets`, the days in `scheduled-payments/move-from-my-old-bank` (UK), the UK rule in `medical-certificates/agree-changes-at-work`, the dial codes in `call-forwarding-and-blocking`, the plant illnesses in `garden-watering-and-plant-health`, the UK codes and days in `switching-providers`, the ages in `health-checks-and-home-tests` (Australia, read 2026-12-31), the Polish, Arabic and other texts in `app-and-website-translation` (no native speaker has read them), the keeping periods in `data-protection-rules` (UK), the crawler names in `ai-training-opt-out` (invented), the dose facts in `medicines-and-interactions/weekly-injection` (US label), the allergen words in `ingredients-and-nutrition/check-for-what-you-avoid`, the lens limits in `product-personalisers/glasses-with-your-measures`, the care signs in `small-marks/care-symbols` (own drawings, but the signs are said to be protected marks: ask before promoting), `baby-trackers/skills-by-age`, the duty rates in `customs-declarations` (UK tariff), the bands in `official-ratings` (UK and EU), the US limits in `medical-billing`, the baggage rules in `checkers-calculators/look-up-an-item`, the entry rules in `checkers-calculators/what-i-need-to-enter`, the tax days in `household-and-work-questions/where-you-pay-tax`, the scam signs in `support-and-safety-pages/is-this-a-scam`, the citation styles in `article-parts/cite-this-page`, the blood pressure limits in `number-fields/two-part-reading`, the phone check in `working-with-suppliers/supplier-approval` (it says to call the number from the supplier's website, not the one on file), the legal limits and tax dates in `adviser-websites`, the deposit limit in `trades-websites/how-a-project-runs` and the texts in other languages in `translations/all-that-exists-in-your-language` and `translators`.

**Where the work stands**
- **Mapping** is done as far as it pays (`map/README.md`). **Building** covers every piece rated 50 or more, bar three on purpose, and nearly all pieces rated 40 to 49. **Reviewing** has to be done again: see the next point.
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

Met in the waves of 2026-12-31, each reported by a builder and not fixed:

- **Two-line cells** (`ui-two`) keep a fixed height when a table turns into cards: `height: auto !important`.
- **Text written on a button** in a field's change or blur handler loses the press on that button. Write it only when it differs.
- **Right-to-left:** `kit/ui.css` uses left and right in many places, so `dir="rtl"` needs local overrides.
- **`<output for>` of a slider** is overwritten by the kit with the raw number; use a `span` for a computed text.
- **`data-ui-press`** changes `aria-pressed` after the button's own click listener ran; read it in a `setTimeout`.
- **Date box** takes a typed date past `data-max` without `detail.bad`; a weekday or a date without a year always means the next one. **Time box:** Enter sends the form before `uiValue` is set.
- **`ui-bulk`** has a fixed height, so wrapped buttons fall out of the bar on a phone. **`ui-table--reflow`** leaves `tfoot` rows wide.
- **Multi combobox:** its list stays open after a pick and covers the button below it on a phone.
- **Trees and tabs** redrawn in a demo's own key handler make the kit throw.
- **`ui-segment`** with an empty `data-value` sends its words instead of an empty string: use `data-value="all"`.
- **Tabs** take `hidden` off the panel they name, and hide the other panels even where the tab row is hidden by CSS.
- **A resize event** can come before the first `ui:state` on a phone: guard the redraw.
- **Page heads on a phone:** with a badge or two buttons the title does not move to its own line and gets covered: `.ui-pagehead__title { flex-basis: 100% }`.
- **Negative figures** in `ui-figs` break after the minus sign on a phone.
- **Combobox** also empties the field when the typed text fits nothing. For free text with suggestions use a plain input with `ui.listbox`.
- **`<output for>` beside a `ui-range`** is overwritten with the bare number: use a span.
- **`autofocus`** in a dialog filled at `ui:open` is ignored: call `focus()` yourself.
- **Reflowing tables:** use each `data-m` value once per row, or two cells lie on top of each other on a phone.
- **Tabs redrawn on an arrow key** by the page make the kit throw: the key handler in `kit/ui.js` lacks the check that `pickTab` has.
- **A menu opened by a long press** with `ui.show()` closes at once, because the click follows the finger. Open it 60 ms after `pointerup`.
- **`ui.escape`** writes numeric entities (`&#60;`), so code that looks for `&lt;` finds nothing.
- **`.ui-list__row[aria-current]`** also matches `aria-current="false"`: remove the attribute instead.
- **`ui-choices--list`** has no ground of its own and looks grey beside white cards. **`ui-mono` with `ui-input--xl`** falls back to a small size. **`ui-paper`** keeps light tokens, but not `--accent` and `--warn`.
- **`ui-cal` with `data-months="2"`** does not go down to one month on a phone, and the number is read once only.
- **`ui-table--reflow`** also hides cells of a table nested in an open row, and the open row itself unless its cell has a `data-m`.
- **An error line that comes or goes on blur** moves the page during a press, so the button below loses its click.
- **`[role=tree]`** throws when an item has neither an `aria-label` nor a `.ui-tree__row`. **`ui.chart`** knows no gaps in a line. **`ui-spinner`** collapses inside a line of text.
- **Enter in a date box** also sends the form, so a dialog can open before the total was seen. **A dialog** puts the focus on its close button, not on the first field.
- **`ui-segment`** in a page with `overflow-wrap: anywhere` breaks its words letter by letter on a phone. **`ui-menu__item`** stretches every direct `span`, also an icon tile.
- **`--strong`** hardly shows in `plain-dark`; for a truly inverted control use `--text` with `--surface`. **`ui.icon('off')`** is in `kit/ui.md` but does not exist. Plane and car icons are missing.
- **`queueMicrotask` straight from a page script** runs before `el.uiSet()` and `el.uiValue` exist, so the start value is lost. Use the first `ui:state`, or `DOMContentLoaded`.
- **After `ui.settle()`** presses are dropped for about half a second: in tests wait 700 ms after a change of view.
- **Calendar:** always opens on today's month when empty, and lets a range run across disabled days without a hint.
- **`const top`** at the start of a demo script stops the whole script, since `window.top` is reserved.
- **`ui-status`** never wraps and pushes the button beside it out of reach on a phone. **An inline width** on `ui-popover--sheet` keeps the phone sheet narrow.
- **`data-ui-menu`** opens on the down arrow, so a grid of menu buttons has to catch that key first. In script the size of an icon is a second argument: `ui.icon('name', 'sm')`.
- **A toast shown right after a bottom sheet closes** (phone) is lifted above the sheet that is still sliding away, then drops while Undo is being pressed, so Undo does nothing. The kit should leave closing dialogs out in `lift()` and never move a toast while a pointer is down. `scheduled-payments/subscriptions-found` works around it.
- **`ui.chart`** gives no positions of its points and writes no values on bars, so notes on a chart and printed charts draw their own.
- **`ui-table--reflow`** hides the tick-all box with the table head: give phones their own button. **`ui-dialog--command`** is 460 px high even for a short list: `height: fit-content`. **`ui-stepper`** stretches in a one-column field.
- **`aka`** belongs to the type only; an option with `aka` fails the check. The web kit spec does not say so.
- **`ui.write()` inside a change listener** does not reach the page's own input listener. **`ui.show(menu, by)`** sets `aria-expanded` on `by`, which can set off your own CSS.
- **`shots.mjs`** leaves `inert` and `aria-hidden` parts out when it crops a small or container preview, so columns go missing without a warning.
- **`uiValue` of a `.ui-cal`** added by script is null after a range was picked: read `detail` of `ui:change`. **`ui.date.DAYS`** starts on Sunday. **`ui-figs` as a tablist** always picks its first figure.
- **`data-ui-date`** without its calendar button throws. **`ui-segment`** ignores buttons without `aria-pressed`. **`ui-stepper`** keeps a dead minus after a script sets the value: send a bubbling `input` event. **`ui-bubble--note` with `--me`** has white text on a pale ground. **`ui-crumbs`** do not wrap. **A calendar in a popover** puts the first focus on the arrow, not on the day. No `ui-select--xl`.
- **`data-ui-menu` buttons** open their menu on the arrow keys, also with Alt held and inside a grid where arrows should move: catch the key first on `window`. **`ui-tablewrap--scroll`** needs `position: relative` when a cell holds `ui-sr` text. **`ui.date.today()`** is noon, not midnight: compare days through `iso`.
- **`data-ui-press`** changes `aria-pressed` after your own click listener: read it in a `setTimeout`. **`ui.open`** puts the focus on the close button unless a field has `autofocus`. **Enter on `keydown`** that closes a dialog also presses the button that gets the focus: `preventDefault`. **`ui-pagehead`** with a long title and two buttons overlaps on a phone.
- **`ui-sr` inside a strip that scrolls sideways** needs `position: relative` on the strip. **`ui.write()`** sends no `input` event. **Ids that begin with `i-`** belong to the icons. **Toasts** cover main buttons at the bottom right: `data-ui-toasts="left"` on `html`. **`glance.mjs`** does not blur open dialogs.
- **Trees:** the script acts on every `role=tree`, not only on `ui-tree`; a tree with its own rows throws at load and the rest of the set-up stops (icons stay missing).
- **No shared map:** every map demo carries its own copy of the invented city with pan and zoom (about 65 KB each). A kit part for it would save much.
- **An open toast** covers a `ui-savebar` that appears afterwards on a phone.
- **A dark part in a light page** (camera, video) has to set about 20 tokens by hand, because the dark theme works only on `html`. **`ui-range`** has no form with its zero in the middle. **Accent text on `ui-paper`** is too pale in dark themes.
- **`check.mjs`** warns of `oklch(from var(--token) ...)` and of a constant named TEAL, both without cause.
- **A popover** loses the focus when the button that opened it is drawn again.
- **`ui-table--reflow`:** a `ui-two` in a cell with `data-m="meta"` is squeezed into one line on a phone. **`ui-link` on `ui-paper`** is too pale in dark themes. **`ui-drop`:** listen to `ui:files`, not `change`. **`data-ui-press`** changes `aria-pressed` only after the click listeners.
- **`data-ui-date`** accepts a typed day outside `data-min`, `data-max` or `data-disabled`. **`ui.chart`** uses `data-i` on its own parts, so a demo's `[data-i]` finds the chart first. **Ids that start with `i-`** collide with the icon sprite. **`drive.mjs`** takes an unknown `--theme` without an error.
- **`requestAnimationFrame`** can pass a time before `performance.now()`: never let a first step be negative.
- **`ui-label`** spreads its children apart: wrap the words in one `span`. **`ui.show` with `side`** puts the element beside the button, whatever the value: leave it out for below or above. **`ui-popover--sheet`:** a width for the desktop also wins on a phone. **`ui-paper`** does not set `--surface-float`.
- **To compare and perhaps join:** `checkers-calculators/your-carbon-footprint` with the type `carbon-footprint-calculators`; `send-money/send-to-a-crypto-address` with `bank-overview-pages/crypto-wallet`.
- **`ui-paper`** keeps the dark values of `--good`, `--warn` and `--bad` in dark themes. **No theme has a yellow.** **One menu for many rows** opens before a click listener on `document` runs: remember the row in a capture listener. **`ui.show` from `pointerup`** closes at once: wait with `setTimeout` 0.
- **Time box** (`data-ui-time`): Enter shows the new time but sends no `ui:change` until the box is left. **`ui-pagehead`** with two worded buttons loses its title at 390 px. **`ui-label`** pushes an icon away from its text. **A toast on a phone** can cover the last button of a page.
- **`ui-range`** has no right-to-left form. **`ui.settle`** on a whole form swallows clicks into its fields: settle only the buttons. **A dialog form** with its buttons in the foot does not send on Enter: put `form="id"` on the main button. **`ui-popover--sheet`** with an own width stops short on a phone. **No camera icon** in the kit. **`drive.mjs`** cannot choose in a native select.
- **`ui.settle`** called while a page loads swallows the first press. **`ui-table--reflow`** leaves a `tfoot` row as it is, too wide at 360 px. **Toasts** bottom right cover the foot of a right-hand panel: `data-ui-toasts="left"` on `html`. **`drive.mjs`** clicking a toast's Undo after it has gone reports ok. **To compare:** `data-notebooks/code-cells-with-results` with `code-editors/notebook-with-cells`.
- **`ui-bulk`** does not wrap at 390 px, and a disabled button in it looks like the main one. **`ui.icon()`** in a sentence breaks the line. **`ui.show()`** does not move the focus into the popover. **`data-ui-press`** changes `aria-pressed` after the page's own click listeners.
- **`--wash-accent`** is see-through: never use it as the ground of text on a dark parent. A single wide button in **`ui-dialog__foot`** stays indented on a desktop.
- **Missing:** tokens for a surface that stays dark, or always light (codes, slides), in every theme; `[hidden]` that wins over a local `display`.

## Faults in the test tools

- `glance.mjs` does not blur open dialogs, menus and popovers, so the blurred picture misleads for them.
- `drive.mjs` gives only the number of console errors, not their text. `check.mjs` warns about colours in codes, slides and drawn photos that must not change with the theme.

- `drive.mjs`: a drag with only `path` starts at the middle of the screen; give `x` and `y`. `announced` also lists alerts that are hidden. No step for holding at the end of a drag, or two touches beside a pen.
- `drive.mjs --theme dark` is accepted and shows the light theme. The key is `plain-dark`; web demos open in `paper` unless `--theme plain` is given.
- `measure.mjs`: sees only the first screen without `--after`; `keyboardOnly` is false for anything moved with arrow keys or in a terminal, and true for a focus ring that is hidden under the element. Correct it by hand and say so.
- `check.mjs`: warns about 16 px checkboxes that sit in a 44 px label.
