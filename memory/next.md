# What to build next

Most useful first. The rule for the order is in [decisions.md](decisions.md). Before building anything, search for it: `node scripts/find.mjs <words>`.

**The lists are in [backlog.json](../backlog.json)**, and `node scripts/status.mjs --build` prints what is still open, most useful first. A piece drops out by itself once its folder exists. This page only keeps what the lists cannot say.

- **The whole list is now the map** (`map/`). Since 2026-12-29 every piece rated 50 or more is built, except three left out on purpose because there is nothing to choose between (`backdrop`, `hidden-text-for-screen-readers`, `field-autofill`).
- **In `backlog.json` now:** 57 types and 97 options grouped from about 330 pieces rated 40 to 49, plus a few missing ways. They are built in waves, most useful first.
- **Next**, in this order unless the owner says otherwise: missing ways of pieces rated 50 or more (about 1,800 of 4,650 open; many are small variations, so filter hard), then pieces rated 40 to 49 (about 500 open), grouped into types before building. Below 40 trade by trade.
- **The map levels off at about 92.5 %** of what unseen sources show (rounds 3 to 5, verdicts checked by a second agent). In those rounds nothing missing was rated 40 or more. Each new product brings a few rare pieces of its own, so 98 % is not reachable by more rounds at a sensible price. Building goes first now; widen the map in passing, or with a round of one kind of source when a trade is needed.
- **Order of work, set by the owner on 2026-12-28:** build as many types, layouts and pages as possible first, review them later. Building and testing are tracked separately (`node scripts/status.mjs --review`). Use `.claude/workflows/build-web.js` with `review: false`.
- **Token limit:** the owner's weekly limit for this work is 90 % (raised from 80 % on 2026-12-29). Stop at 87 %. One percent was about 2 to 4 million sub-agent tokens; a type with five options takes about 200,000 to 400,000 to build.
- **Looks count on pages people choose by look.** The owner found our marketing pages all alike. Types whose id ends in `-designs` offer visual directions (spec 4.2). `landing-page-designs` is the model for their quality: art direction, original drawings, no template look.
- **Where the ideas came from:** 93 categories of Tailwind Plus and the public component lists of Cloudscape, Nuxt UI, Relume, Syncfusion, NHS, Semi, eBay Playbook and Magic UI, by name only, plus about 40 kits in `research/webkit-*.json`. Tailwind Plus is licensed: take the need, never the design. Not readable at the time: Elastic EUI, Flowbite blocks, Twilio Paste, Orbit, Blueprint, shadcnblocks.
- [waiting.json](waiting.json) has two ready ideas (for `help-centres` and `comparisons`) under `ideas`, and under `pairs` the lines that tell look-alike options apart, written but not yet added to their types.
