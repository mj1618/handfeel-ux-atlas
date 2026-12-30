# Decisions by the owner

All from 2026-12-28, the first day. The reason settles the cases nobody thought of.

- **Agents choose, people only look.** The site is there for a person to see whether they want their agents to use this atlas. No text or button that asks people to try, compare, copy or choose. No code exports or framework versions either: agents write their own from the behaviour.
- **The home page is the light gallery with every component on it**, light for everybody unless they pick dark. An approved design is never replaced without showing the new one first. It happened once, and the owner had to ask for the old one back.
- **Nothing is deleted for being fancy or niche.** Deleting 76 such pieces was considered and rejected. Score them low, so that they sink.
- **Most valuable next thing first.** A missing, useful type beats an 11th option for a covered one, but extra options still get a turn. When the obvious things are done the order is a matter of judgement: decide, do not ask.
- **Research and invent, always both.** Look at real products, and add our own idea where they all still do it badly.
- **What is built for desktop also gets versions for other devices**, those that make sense.
- **The owner should not have to correct the course.** Hours once went into research and specialist pieces while not one normal component existed. Judge by what is live, not by the plan.
- **Many sub-agents at once are welcome**, no need to ask. Push to `main` as you go.
- **The skill asks its questions once** and saves the answers in the user's own `AGENTS.md` and `CLAUDE.md`. Effort fits the task; in doubt, what the user asks for.
- **The yardstick is Tailwind Plus:** the owner used it, liked it and found it far too small. It may be read for missing ideas. Its designs, code, pictures and texts are licensed and never go in here.
- **The name is handfeel-ux-atlas**, never plain "Handfeel" in new text. It was handfeel-ui-library until 2026-12-30 and then handfeel-ux-library for a few hours. The owner chose "atlas" because a library sounds like components to install; this maps every piece of UX and compares the ways to do it. The owner had shared the first web address, so it has to keep working: the small repo `mj1618/handfeel-ui-library` only forwards it. Never delete or rename that repo. The address with `ux-library` may go. The markers `handfeel:component:*` in the demos and the temporary names in `scripts/lib/live.mjs` still have the old name. Rename them in one go, when no agent is building.

## Pieces, mapping and statuses (owner, 2026-12-28)

- **Review as a person, not as a bot** (the owner, 2026-12-30): the reviewing agents did a bad job, because they are happy with a lot of information. People need it very simple, with the eye drawn to the right place. The method and the research are in `skills/handfeel-ux-atlas/references/people.md`. The 209 type reviews from before that have no `glance`; do them again, most useful first (`status.mjs --again`), when the owner's token limit allows it.
- The word for any UI thing is **piece**. Three statuses: mapped, built, reviewed. They live in the repo so that others can take part.
- **Map everything first**, then set priorities: only who knows the whole list can say what is left. Obscure and niche pieces belong in it just as much. Pieces mainly for show are mapped and marked `showy`, and built later.
- Nobody can prove that a map is complete. We measure it: agents take sources nobody used for the map and count how many of the pieces there it already has. The number stands in `map/README.md`.
- References are links and our own words. No screenshots of other people's products in the repo.
