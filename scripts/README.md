# Scripts

Node 20+, no dependencies except Playwright for the scripts that open a browser (`npm install && npx playwright install chromium`).
Every browser script starts its own server on a free port and its own browser, so any number can run at the same time.
`HF_JOBS=2` limits how many pages one process opens at once (default 4).

| Command | What it does |
|---|---|
| `node scripts/serve.mjs [port]` | Static server for the gallery and demos (4173) |
| `node scripts/find.mjs words... [--form watch]` | Search the library. `--help` lists the filters |
| `node scripts/check.mjs [id...] [--static] [--quiet]` | Validate against the spec. One line per problem, exit 1 on any `FAIL` |
| `node scripts/check-themes.mjs [--table]` | Prove the contrast of every colour scheme |
| `node scripts/shots.mjs [id...] [--missing] [--wait ms]` | Write `preview.jpg` |
| `node scripts/build-index.mjs [--check]` | Generate `index/`, `llms.txt`, `llms-full.txt` |
| `node scripts/drive.mjs <id> <steps> --out <dir>` | Use a demo with real input and record it |
| `node scripts/measure.mjs <id>` | Numbers for `review.json` |

A builder runs `check`, then `shots`. A tester runs `drive` and `measure`. Whoever merges runs `build-index`.

## drive.mjs: using a demo like a person

```
node scripts/drive.mjs crown-value-scrubber steps.json --out /tmp/try1 --touch --theme forest
node scripts/drive.mjs crown-value-scrubber '[{"do":"wheel","dy":-40,"repeat":3,"gap":200}]' --out /tmp/try2
```

Steps come from a file, an inline JSON array, or `-` for stdin. Write to a scratch directory, not the repo.

Options: `--theme key`, `--touch` (real touch events), `--engine webkit` (or `firefox`, if installed), `--preview` (the gallery card state),
`--reduced-motion`, `--size 390x844`, `--settle 400` (how long to watch after each step, ms).

### Steps

Each step is an object with `do` and usually a target. The target is one of:

- `"selector": "#save"` (any Playwright selector)
- `"role": "button", "name": "Save"`
- `"text": "Save"`
- `"x": 100, "y": 60` in CSS pixels. Together with a selector they are an offset from its top left corner
- nothing: the middle of the screen

Add `"nth": 2` to take the third match.

| do | Extra fields | Notes |
|---|---|---|
| `tap`, `click`, `dblclick` | `button` (click) | `"button": "right"` for a context menu |
| `longpress` | `ms` (700) | |
| `drag` | `by: [dx, dy]`, or `to: "#bin"` / `[x, y]`, or `path: [[x, y], ...]`; `duration` (500), `hold` (30) | `hold` waits before moving, for press-then-drag lists |
| `swipe` | `dir`, `distance`, `duration` (160) | Fast enough to count as a flick |
| `pinch` | `scale`, `rotate` (degrees), `duration` | Two fingers with `--touch`, otherwise ctrl+wheel |
| `wheel` | `dy`, `dx`, `repeat`, `gap` | Negative `dy` is up, the way a crown increases a value |
| `key` | `key`, `repeat`, `gap`, `hold` (ms) | `"Control+z"`, `"Shift+Tab"`. `hold` auto-repeats like a real key |
| `type` | `text`, `gap` | Into the target, or whatever has focus |
| `hover` | | Gaze, for spatial demos |
| `voice` | `text` | What the microphone "heard" |
| `input` | `control`, `value`, `phase`, `repeat`, `gap` | A gallery hardware button, see below |
| `eval` | `js` | The value is logged as `result` |
| `wait`, `shot` | `ms` | |

Any step also takes `note` (copied to the log), `settle`, and `burst`.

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

Screenshots are numbered by step (`03-drag.png`, burst frames `03-drag-b1.jpg`), and `log.json` is also printed. For each step:

- `firstChangeMs`: input to the first frame that looks different. Under 100 feels instant. `null` means nothing visible happened.
  Expect 10 to 50 ms of measuring overhead, and compare steps rather than trusting single values. For a `drag` it includes `hold` and any drag threshold.
- `lastChangeMs`: when the screen stopped moving, within the time watched. Raise `settle` if it is close to the limit.
- `alreadyMoving`: something was animating before the step, so the two numbers above mean little.
- `focus`: the focused element and its value. `announced`: live region text, when it changed.
- `coveredBy`: another element was on top of the target point, so it got the event.
- `errors`: console errors caused by this step. `ok: false` with `error`: the step could not be done. The run continues, exit code stays 0.

Known limits: the browser is headless, so nothing here says how a real crown, remote or finger feels. Touch drags in WebKit are sent as a mouse.

## measure.mjs

`measured` can be pasted into `review.json` under `final.measured`. Still finish the tasks without a pointer yourself before you keep
`keyboardOnly: true`: the script only knows that focus can get everywhere. `minContrast` is the worst text in any theme, with large text scaled so
that 4.5 is always the pass mark. Text over images, gradients or canvas is counted in `overImageOrGradient` and not judged: look at those.

## check.mjs

`FAIL` breaks the contract. `warn` is worth a look: small targets, low contrast, small text, a page taller than its screen, unverified sources.
Contrast is checked in `paper`, `blueprint` and `phosphor` (light, mid-tone, near-black); `measure.mjs` covers every theme.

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
