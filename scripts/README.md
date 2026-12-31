# Scripts

Node 20+, no dependencies except Playwright for the scripts that open a browser (`npm install && npx playwright install chromium`).
Every browser script starts its own server on a free port and its own browser, so any number can run at the same time.

**Addresses.** `check`, `shots`, `drive` and `measure` take a component id (`crown-value-scrubber`), a type id (`launchers`, all its options) or
`<type>/<option>` (`launchers/action-panel`). `drive` opens the first option when it gets a type. Paths to the folders and files work too.

| Command | What it does |
|---|---|
| `node scripts/serve.mjs [port]` | Static server for the gallery and demos (4173) |
| `node scripts/find.mjs words... [--section tables] [--app crm]` | What are my options for X? The web kit first, then components. `--help` lists the filters |
| `node scripts/check.mjs [address...]` | Validate against the specs. One line per problem, exit 1 on any `FAIL` |
| `node scripts/check-themes.mjs [--table]` | Prove the contrast of every colour scheme |
| `node scripts/shots.mjs [address...] [--missing] [--wait ms]` | Write `preview.jpg`, or `previews/<option>.jpg` and `<option>-phone.jpg` |
| `node scripts/build-index.mjs [--check] [--strict]` | Generate `index/` with a page per type and per option in `index/types/`, `llms.txt`, `llms-full.txt` |
| `node scripts/glance.mjs <address...> --out <dir> [--state key]` | The first look of a review: the first screen blurred and sharp, with a count of words and things to press |
| `node scripts/drive.mjs <address> <steps> --out <dir>` | Use a demo with real input and record it |
| `node scripts/sheet.mjs <type...> --out <prefix>` | Contact sheets, 30 pictures each, to look over a wave |
| `node scripts/plan-wave.mjs <wave.json> --out <plan.json>` | Before a building wave: briefs into `backlog.json`, pieces of the map into a plan. Then run the workflow `build-from-map` (let workflow `plan-waves` group the open pieces first; `--add` plans a wave beside a running one; pieces for watch, TV, car and other devices: `build-devices-from-map`, no plan needed) |
| `node scripts/link-pieces.mjs <result.json>` | After it: write into the map where each piece was built |
| `node scripts/add-pieces.mjs <joined.json>` | After the workflow `widen-map`: add the pieces and ways it found to the map |
| `node scripts/measure.mjs <address>` | Numbers for `review.json` |

A builder runs `check`, then `shots`. A tester runs `drive` and `measure`. Whoever merges runs `build-index`.

### Order

Everything is listed most useful first, by `usefulness` (0-100, `docs/webkit-spec.md` section 0.1); what has none comes last. That goes for types within their
section, options within their type, and components, in every generated file. `catalog.jsonl` is one list of both. Without scores, components fall back to tier,
form factor and id. `find` sorts by match, in steps of a tenth of the best match, and by usefulness within a step. Without words it sorts by usefulness alone.
`check` fails on a value outside 0-100, and warns when it is missing or when options of one type tie.

### Speed

`check` and `shots` keep many pages open at once in a few shared browsers: two per CPU core, 4 to 24, half of that on an overloaded machine.
`--jobs 8` (or `HF_JOBS=8`) sets the number. `--shard 2/6` does the second of six parts; the parts never overlap, and CI runs them side by side.
Output comes in the same order whatever the number. A page that crashed or ran out of time is opened once more at the end, with twice the time.
A finding is never retried away: what a demo does wrong is reported from the first run.

## drive.mjs: using a demo like a person

```
node scripts/drive.mjs crown-value-scrubber steps.json --out /tmp/try1 --touch --theme forest
node scripts/drive.mjs crown-value-scrubber '[{"do":"wheel","dy":-40,"repeat":3,"gap":200}]' --out /tmp/try2
node scripts/drive.mjs launchers/action-panel steps.json --out /tmp/try3 --size 390x844 --touch --state empty
```

Steps come from a file, inline JSON (an array or one step), or `-` for stdin. Write to a scratch directory, not the repo.

Options: `--theme key`, `--touch` (real touch events), `--engine webkit` (or `firefox`, if installed), `--preview` (the gallery card state),
`--reduced-motion`, `--size 390x844`, `--settle 400` (how long to watch after each step, ms), `--state error` (a state of a web option),
`--strict` (exit code 1 when a step could not be done).

### Steps

Each step is an object with `do` and usually a target. The target is one of:

- `"selector": "#save"` (any Playwright selector)
- `"role": "button", "name": "Save"`
- `"text": "Save"`
- `"x": 100, "y": 60` in CSS pixels. Together with a selector they are an offset from its top left corner
- nothing: the middle of the screen

A name or text that matches completely wins over one that only contains the words: "Drive" is not "Drive-through lane". When nothing matches completely,
a part is accepted and `matched` in the log says what was used. `"exact": true` accepts only the complete name (and is case-sensitive),
`"exact": false` accepts parts from the start. If several visible elements match, the first is used and the step gets a `warning` that names the others.

Add `"nth": 2` to take the third match. It counts partial matches too, unless `"exact": true`.

| do | Extra fields | Notes |
|---|---|---|
| `tap`, `click`, `dblclick` | `button` (click) | `"button": "right"` for a context menu |
| `longpress` | `ms` (700), `cancel` | |
| `drag` | `by: [dx, dy]`, or `to: "#bin"` / `[x, y]`, or `path: [[x, y], ...]`; `duration` (500), `hold` (30), `cancel` | `hold` waits before moving, for press-then-drag lists |
| `swipe` | `dir`, `distance`, `duration` (160), `cancel` | Fast enough to count as a flick |
| `touch` | `fingers` (1-5) or `points: [[x, y], ...]`; `spacing` (56), `stagger` (25), `hold`, `by`, `spread`, `rotate`, `duration` (500), `lift`, `cancel` | Several real fingers, needs `--touch`. See below |
| `pinch` | `scale`, `rotate` (degrees), `duration` | Two fingers with `--touch`, otherwise ctrl+wheel |
| `wheel` | `dy`, `dx`, `repeat`, `gap` | Negative `dy` is up, the way a crown increases a value |
| `key` | `key`, `repeat`, `gap`, `hold` (ms) | `"Control+z"`, `"Shift+Tab"`, `"mod+k"` (Command on a Mac, else Control). Names in any case; a letter is itself, so `"mod+Shift+z"` and `"mod+shift+z"` are the same. `hold` auto-repeats like a real key, chords too |
| `keydown`, `keyup` | `key`, `hold` (keydown) | The key stays down during the steps in between. `keyup` without `key` lets go of everything |
| `type` | `text`, `gap` | Into the target, or whatever has focus |
| `hover` | | Gaze, for spatial demos |
| `paste` | `text`, `html` | Into the target, or whatever has focus, as a paste event. The computer's clipboard is not used |
| `voice` | `text` | What the microphone "heard" |
| `input` | `control`, `value`, `phase`, `repeat`, `gap` | A gallery hardware button, see below |
| `eval` | `js` | The value of the last expression is logged as `result`. `await` works at the top level |
| `wait`, `shot` | `ms` | |

Any step also takes `note` (copied to the log), `settle`, and `burst`.

**Several fingers.** They land one after the other, `stagger` ms apart, side by side around the target. Then they wait `hold` ms and move together:
`by` slides them, `spread: 2` moves them twice as far apart (`0.5` half as far), `rotate` turns them, in any combination. `lift` is the pause between
fingers when they leave, 0 for all at once.

**Cancel.** `"cancel": true` ends a touch the way the system does when it takes over (a call, a notification, a system gesture): the page gets a real
`pointercancel` and `touchcancel` instead of an up event. It needs `--touch`, because a mouse never sends one.

**Held keys.** `keydown` presses once and leaves the key down, and `keysDown` in the log shows what is held. It does not repeat between steps; use `hold`
for that. Clicks and touches in between carry the modifiers.

```json
[
  { "do": "touch", "fingers": 3, "stagger": 60, "by": [0, -120] },
  { "do": "drag", "selector": "#card", "by": [120, 0], "cancel": true },
  { "do": "keydown", "key": "Space" }, { "do": "key", "key": "ArrowLeft", "repeat": 3 }, { "do": "keyup" }
]
```

### Live: decide step by step

For a random game board, or whenever the next step depends on the last. One page stays open in the background:

```
node scripts/drive.mjs flow-pipe-tile-swap --live --out /tmp/play --session play1
node scripts/drive.mjs --send play1 '{"do":"eval","js":"document.querySelector(\"[role=grid]\").textContent"}'
node scripts/drive.mjs --send play1 '[{"do":"key","key":"ArrowRight"},{"do":"key","key":"Enter","settle":100}]'
node scripts/drive.mjs --stop play1
```

`--live` returns when the page is ready and prints the session name (made up when you give none). `--send` prints one JSON line per step, takes
everything a normal run takes, and accepts the `--out` directory in place of the name. The page keeps running between steps, and `log.json` is always up to date.
A session closes itself, browser included, after 5 minutes without a step. `--idle 15` changes that (up to 60).

`--live -` stays in the foreground instead and reads one JSON step per line from stdin: `tail -f steps.jsonl | node scripts/drive.mjs <id> --live - --out <dir>`.
For a named pipe use `cat pipe | ...`: on a Mac, Node does not notice the end of a pipe that is redirected with `<`.

### Seeing motion

`"burst": 6` saves 6 frames, 60 ms apart, counted from the first input event. `"burst": { "shots": 10, "every": 30 }` changes the pace.
In Chromium these are the frames the compositor produced; elsewhere they are repeated screenshots and coarser.

```json
[
  { "do": "drag", "selector": "[role=slider]", "by": [0, -80], "duration": 300, "burst": { "shots": 8, "every": 50 } },
  { "do": "tap", "role": "button", "name": "Undo", "note": "does it go back in one step?" },
  { "do": "key", "key": "ArrowUp", "hold": 1500 },
  { "do": "eval", "js": "document.querySelector('output').textContent" }
]
```

### Reading the result

Screenshots are numbered by step (`03-drag.png`, burst frames `03-drag-b1.jpg`), and `log.json` is also printed. The last lines, on stderr, say whether every step could be done, list the ones that
could not, and repeat the warnings. `failures` at the top of the log has the same list. For each step:

- `firstChangeMs`: input to the first frame that looks different. Under 100 feels instant. `null` means nothing visible happened.
  Expect 10 to 50 ms of measuring overhead, and compare steps rather than trusting single values. For a `drag` it includes `hold` and any drag threshold.
- `lastChangeMs`: when the screen stopped moving, within the time watched. Raise `settle` if it is close to the limit.
- `alreadyMoving`: something was animating before the step, so the two numbers above mean little.
- `focus`: the focused element and its value. `announced`: live region text, when it changed.
- `coveredBy`: another element was on top of the target point, so it got the event.
- `errors`: console errors caused by this step. `ok: false` with `error`: the step could not be done. The run continues, and the exit code stays 0 without `--strict`.
- `warning`: the target was ambiguous. `matched`: only a part of the name matched.

Known limits: the browser is headless, so nothing here says how a real crown, remote or finger feels. Touch drags in WebKit are sent as a mouse.

## measure.mjs

`measured` can be pasted into `review.json` of a component under `final.measured`. Still finish the tasks without a pointer yourself before you keep
`keyboardOnly: true`: the script only knows that focus can get everywhere. `minContrast` is the worst text in any theme, with large text scaled so
that 4.5 is always the pass mark. Text over images, gradients or canvas is counted in `overImageOrGradient` and not judged: look at those.

It waits for arrival animations to end (4 s at most), and text that reads low is looked at again before it counts, so a fade-in is not a finding.
Elements that are kept for screen readers only are not targets: a hidden input is measured by its visible label.

- `--after steps.json` (or inline steps) runs `drive` steps first, to measure a later screen. If a step fails, nothing is measured and the exit code is 1.
- `--size 390x844`, `--state error`, `--touch`. Under 768 px, or with `--touch`, the target minimum for web options is 44 px instead of 24.
- A type id measures all its options at once: `{ "id": ..., "options": [...] }`.

## check.mjs

`FAIL` breaks the contract. `warn` is worth a look. Options: `--static` (no browser), `--quiet` (only `FAIL`), `--jobs`, `--shard`, and
`--strict`: links to something that does not exist are a `FAIL`. CI uses it. Without it they are warnings, because the other end may still be in the making.

A finding that can pass by itself (low contrast, a missing name, a page that is too wide) is looked at twice within the same page before it is reported.

**Components:** three themes, `paper`, `blueprint` and `phosphor` (light, mid-tone, near-black), and the gallery card. `measure.mjs` covers every theme.

**Web kit.** For a type: `type.json` and `review.json` against their schemas, listed options against files, comparison rows against criteria, every link
(`decide`, `compare`, `usedIn`, `goesWith`, `alternatives`, `equivalents`). A link needs only one end: the index shows it at the other end too. For an option:

- kit files loaded with relative paths, no network, no other files, colours that do not come from tokens (warning)
- at 1280 px: names of controls, duplicate ids, targets under 24 px, contrast in `paper`, `ink`, `blueprint` and `phosphor`
- at 360, 768, 1280 and 1600 px: no sideways scrolling, names, ids
- at every width once more with the wider letters of Linux: sideways scrolling is a warning here, and a failure on GitHub
- every state after the first in `states`: opens with `?state=`, differs from the default, and passes the same checks
- console errors, all the way through

## shots.mjs

Web options are taken at 1200 px and at 390 px, never above 60 KB. `"width": "full"` shows the screen at the `height` from `type.json`; `container` and
`small` are cropped to what they paint, with even padding.

## build-index.mjs

Half-written folders are left out with a warning, so one unfinished component never blocks the rest. With `--strict` they are errors and nothing is written.
`--check` writes nothing and exits 1 when the files on disk are stale.

`index/types/<type>.md` is the page to give an agent: decision lines, comparison, a paragraph per option, pitfalls, test results. `index/types/<type>/<option>.md` has the full behaviour of one option.
`index/types/<type>.json` is everything about the type as data, with test results summed up per option in `tested`; the site loads it when a type is opened.
`llms.txt` has one short line per type; `index/by-screen.md`, `index/by-app.md` and `index/specialist.md` are the longer lists it links to.
`index/webkit.json` lists every type and option in short, without the long parts. `index/catalog.jsonl` has a line per option (`"kind": "web"`)
and per component (`"kind": "component"`). A component without `tier` gets one from its `usefulness` (everyday from 55, experimental under 15, otherwise specialist); one without `level` is listed as such.

## Talking to a demo from a host page

The gallery embeds `index.html?theme=forest` (add `&preview=1` for a card) and posts messages from the same origin:

```js
frame.contentWindow.postMessage({ type: 'hf:theme', theme: 'ink' }, location.origin);
frame.contentWindow.postMessage({ type: 'hf:input', control: 'crown', value: -40 }, location.origin);
frame.contentWindow.postMessage({ type: 'hf:pause' }, location.origin);   // card scrolled away; 'hf:resume' to continue
```

| control | value | becomes |
|---|---|---|
| `crown` | a number (wheel `deltaY`), or `up` / `down` (-40 / 40, one detent) | one `wheel` event |
| `dpad` | `up` `down` `left` `right` `enter` (`select`, `ok`, `center`) `back` | arrow keys, Enter, Escape |
| `button` | `a` `b` `x` `y` `l` `r` | Enter, Escape, x, y, q, e |
| `voice` | the recognised text | `hf.on('voice', text => ...)` |

`dpad` and `button` also take `phase: 'down'` or `'up'` for press and hold. Events go to the focused element, or `body`, and bubble.
Clicking a button in the host page takes focus out of the frame; the kit remembers the element and gives focus back on the next `dpad` or `button` press.
Synthetic events have no built-in effect in a browser. Enter does click a focused button or link, but a `wheel` will not scroll a list and an arrow key
will not move a native slider or select: a demo that relies on those must handle the event itself.

## Adding a theme

Add a block to `kit/themes.css` and an entry to `kit/themes.json`, then run `check-themes`. It covers text, muted, accent and status colours on
`bg`, `surface` and `surface-2` at 4.5:1, text on both accents at 4.5:1, and chart colours at 3:1. `tokens.css` repeats the first theme as the default.
Themes may change `--radius`, `--shadow` and `--font-display`, never the body font, so layouts do not reflow.

## Many agents at once

Scripts that open a browser take turns: at most one per CPU core hold one at the same time, the others wait up to a minute. When the machine is overloaded by anything (load over 1.5 per core), half as many start and the wait is longer. `HF_BROWSERS=<number>` changes the limit.
