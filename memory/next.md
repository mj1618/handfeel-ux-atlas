# What to build next

Most useful first. The rule for the order is in [decisions.md](decisions.md). Before building anything, search for it: `node scripts/find.mjs <words>`.

**The lists are in [backlog.json](../backlog.json)**, and `node scripts/status.mjs --build` prints what is still open, most useful first. A piece drops out by itself once its folder exists. This page only keeps what the lists cannot say.

- **Building and research go first, reviews later** (the owner, 2026-12-31). Do not start reviews until the owner says so. When it is time: start with about five of the most used types judged as a person would, look at the result yourself, correct the method if needed, then go on by `node scripts/status.mjs --again` and `--review`. Workflow `build-web.js` with `built: true` in each batch only reviews.
- **The whole list is now the map** (`map/`). Since 2026-12-29 every piece rated 50 or more is built, except three left out on purpose because there is nothing to choose between (`backdrop`, `hidden-text-for-screen-readers`, `field-autofill`).
- **`backlog.json` only holds the last wave.** Nearly every piece rated 22 or more is built, devices included.
- **Next**, in this order unless the owner says otherwise:
  1. Finish the 31 device drafts named in [state.md](state.md), then the 104 open pieces rated 22 or more (a few of them are left out on purpose, such as pure decoration).
  2. The kit faults in [state.md](state.md), as one change with the full check after it, once nobody is building.
  3. Links to options that do not exist (warnings of `check.mjs --static`), one sweep.
  4. Pieces rated 17 to 21 for devices, then the web pieces below 17, trade by trade. 4,468 of 12,035 pieces are open, nearly all of them below 17.
  5. Another research round, and reviews when the owner says so.
- **Before every push** run what GitHub tests first: `map.mjs --check`, `build-index.mjs --check`, `check-themes.mjs`, `check.mjs --static`, then the full `check.mjs`. Links in the map to types that are still being built make it fail.
- **The map levels off at about 92.5 %** of what unseen sources show (rounds 3 to 5, verdicts checked by a second agent). In those rounds nothing missing was rated 40 or more. Each new product brings a few rare pieces of its own, so 98 % is not reachable by more rounds at a sensible price. Building goes first now; widen the map in passing, or with a round of one kind of source when a trade is needed.
- **Order of work, set by the owner on 2026-12-28:** build as many types, layouts and pages as possible first, review them later. Building and testing are tracked separately (`node scripts/status.mjs --review`). Since 2026-12-30 the old reviews are to be redone, see above. To build from the map: write a wave file, `scripts/plan-wave.mjs`, workflow `build-from-map.js`, `scripts/link-pieces.mjs`, `scripts/sheet.mjs` to look it over.
- **Token limit:** the owner's weekly limit for this work is 90 % (raised from 80 % on 2026-12-29). On 2026-12-31 the owner asked for larger swarms and allowed work right up to 90 %. Start nothing new from 86 %, stop at 89 %. It starts anew on 2027-01-07, 06:00 UTC. Before a large run, set up a timer that looks at the usage every ten minutes. One percent was about 2 to 3 million sub-agent tokens. A wave of 29 types and 50 options took 7.4 million; let the builders return where each piece ended up, then linking to the map needs no agent.
- **Looks count on pages people choose by look.** The owner found our marketing pages all alike. Types whose id ends in `-designs` offer visual directions (spec 4.2). `landing-page-designs` is the model for their quality: art direction, original drawings, no template look.
- **Where the ideas came from:** 93 categories of Tailwind Plus and the public component lists of Cloudscape, Nuxt UI, Relume, Syncfusion, NHS, Semi, eBay Playbook and Magic UI, by name only, plus about 40 kits in `research/webkit-*.json`. Tailwind Plus is licensed: take the need, never the design. Not readable at the time: Elastic EUI, Flowbite blocks, Twilio Paste, Orbit, Blueprint, shadcnblocks.
- [waiting.json](waiting.json) has two ready ideas (for `help-centres` and `comparisons`) under `ideas`, and under `pairs` the lines that tell look-alike options apart, written but not yet added to their types.
