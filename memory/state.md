# State

As of 2026-12-28. Everything that was half finished is finished: built, tested and passing `check.mjs`. 1531 options in 235 types, 301 components. What nobody has started is in [next.md](next.md), sections 1 to 5.

## Live, but not tested yet

The check does not report a type without any `review.json`. These 26 have none: agent-work, ai-screen, alert-watch, analytics-screen, automation-runs, banking-screen, budgets-forecasts, campaigns, code-blocks, connect-and-verify, content-screen, education-screen, form-builders, funnel-retention-charts, gantt, health-screen, hiring, hr-screen, page-builders, pay-runs, product-tours, quizzes, rosters, sync-presence, team-schedulers, tree-tables. Use `prompts/web-test.md`.

Five components have no `review.json` either: planisphere-star-wheel, spinning-loop-reels, manual-docking-hud, stalked-radar-disc, edible-exit-confirm. Use `prompts/test-and-fix.md`, then `prompts/final-test.md`.

Everyday components without a blind first-use result cannot get the verdict `ship`, so `ship-with-caveats` on those often means "not blind-tested", not "has a fault". `openIssues` tells which.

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
- **Dialogs** do not close with the browser's Back button.

## Faults in the test tools

- `drive.mjs`: a drag with only `path` starts at the middle of the screen; give `x` and `y`. `announced` also lists alerts that are hidden. No step for holding at the end of a drag, or two touches beside a pen.
- `measure.mjs`: sees only the first screen without `--after`; `keyboardOnly` is false for anything moved with arrow keys or in a terminal, and true for a focus ring that is hidden under the element. Correct it by hand and say so.
- `check.mjs`: warns about 16 px checkboxes that sit in a 44 px label.
