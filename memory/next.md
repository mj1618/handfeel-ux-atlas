# What to build next

Most useful first. The rule for the order is in [decisions.md](decisions.md). Before building anything, search for it: `node scripts/find.mjs <words>`.

**The lists are in [backlog.json](../backlog.json)**, and `node scripts/status.mjs --build` prints what is still open, most useful first. A piece drops out by itself once its folder exists. This page only keeps what the lists cannot say.

- **The whole list is now the map** (`map/`, 2026-12-29). Next in line are its unbuilt pieces with a usefulness of 50 or more: 269 after the second mapping, small ones above all (labels, links, single fields, count badges, legends, export menus). Many belong together in one type, so group them before building. `backlog.json` only keeps briefs that are ready.
- **The map levels off at about 92.5 %** of what unseen sources show (rounds 3 to 5, verdicts checked by a second agent). In those rounds nothing missing was rated 40 or more. Each new product brings a few rare pieces of its own, so 98 % is not reachable by more rounds at a sensible price. Building goes first now; widen the map in passing, or with a round of one kind of source when a trade is needed.
- **Order of work, set by the owner on 2026-12-28:** build as many types, layouts and pages as possible first, review them later. Building and testing are tracked separately (`node scripts/status.mjs --review`). Use `.claude/workflows/build-web.js` with `review: false`.
- **Token limit:** the owner's weekly limit for this work is 80 %. Stop at 77 %. One percent was about 2 to 4 million sub-agent tokens; a type with five options takes about 200,000 to 400,000 to build.
- **Looks count on pages people choose by look.** The owner found our marketing pages all alike. Types whose id ends in `-designs` offer visual directions (spec 4.2). `landing-page-designs` is the model for their quality: art direction, original drawings, no template look.
- **Where the ideas came from:** 93 categories of Tailwind Plus and the public component lists of Cloudscape, Nuxt UI, Relume, Syncfusion, NHS, Semi, eBay Playbook and Magic UI, by name only, plus about 40 kits in `research/webkit-*.json`. Tailwind Plus is licensed: take the need, never the design. Not readable at the time: Elastic EUI, Flowbite blocks, Twilio Paste, Orbit, Blueprint, shadcnblocks.
- [waiting.json](waiting.json) has two ready ideas (for `help-centres` and `comparisons`) under `ideas`, and under `pairs` the lines that tell look-alike options apart, written but not yet added to their types.
