# The brief

This is what the project was asked to be, restated in our own words so that anyone, person or agent, can pick it up. It is not a transcript. If a decision is not covered by [component-spec.md](component-spec.md), decide in the spirit of this page.

## Where it stands now

The owner's later decisions win over anything below that says otherwise.

- **handfeel-ui-library is a UX index.** Agents write their own code from scratch and nobody takes our source. What they need is a very fast answer to one question: which genuinely different ways are there to do this page, layout or component, and which one fits? [webkit-spec.md](webkit-spec.md) is the contract.
- **Web applications come first**, of every category. The pieces for watches, cars, cockpits and games, and the unproven ideas, live in `components/` and come last.
- **Nothing is cut for being unusual. Everything is ranked** by how useful it is in normal products, and that is the default order everywhere.
- **An option has to be a different UX**, not a different look.

## What was asked for

**A very large, well organised set of working UI examples**, for all kinds of jobs and all kinds of devices, built quickly by many sub-agents working in parallel.

**Two audiences.**
- *People* get a web page where they filter by form factor and category and reach the component they need. Many components should be visible at once, so each shows a short summary first and the rest on demand. They can switch the colour scheme while they look.
- *Agents* get an index made for them, so that finding the right component is a quick lookup and not a crawl through folders.

**Everyday first.** Breadth does not mean fourteen kinds of novelty. It means that somebody building an ordinary product finds what they need: page layouts, navigation, menus, buttons, fields, tables, dialogs, settings, empty states, and the calm patterns that business software is made of. These get the same care as the clever pieces. They should look clean and be obvious to a busy person who is not technical and has never seen them before.

**Every form factor, shown on the web.** A component may be meant for a tablet, phone, watch, car screen or anything else. It is still demonstrated in a browser.

**Real patterns first.** Start by collecting components from the web and from shipping products. Keep the reference: where it was found, which product, how it was used there.

**Room for the specific.** Some components belong to one domain, such as aviation or cooking. Some belong to a style or genre. Both are wanted, and both should be searchable.

**Then original ones.** Once the ordinary ground is covered, go beyond what exists. Think widely and hard about interactions that could work, and build them.

**Every component gets used.** A sub-agent tries each one to find out how it feels. What feels off is fixed. The final working version is then user-tested, and the record says how it feels, what is easy and what is hard. That record is part of the component.

**A process others can extend.** Research and improve the way of working itself, and write it down so that other agents can add to the library.

**Published.** Give the project a name, put it in a public GitHub repository under that name, and share the components on GitHub Pages, with a README, an AGENTS.md and whatever else the repository needs.

**An orchestrator that only orchestrates.** The lead agent plans and delegates. Sub-agents do the work.

## How the process was improved

The brief also asked for a better process than the one it described. These are the changes, and the reason for each.

| Change | Why |
|---|---|
| **A contract before the swarm.** Spec, schemas, kit, scripts and one finished example came before any other component. | Parallel agents cannot agree with each other halfway through. They can all read the same page. |
| **A closed taxonomy.** Form factors, categories, domains, styles and interactions are fixed lists. | Free tagging gives several names for one thing, and filters stop working. |
| **Builder and tester are different agents.** | A builder knows where to press, so its own test finds little. |
| **Testing in two passes.** One agent explores and fixes. A fresh one, who fixed nothing, uses the final version and writes the verdict. | Whoever made the repairs wants them to have worked. The record must also describe the version that shipped. |
| **A blind first-use test.** For everyday pieces, a tester who sees only the screen is told what somebody wants, in words that are not on it. | A tester who has read the metadata already knows what the buttons are called. Real first-time users do not. |
| **Measurements beside opinions.** Target size, contrast, console errors and keyboard reach are measured by script, separately from how it feels. | "Comfortable" and "44 px" are different claims. Readers need both and should be able to tell them apart. |
| **Sources must be opened.** `verified` is true only if the researcher opened the page and it supports what we say. | Plausible links are easy to produce and hard to spot later. |
| **Synonyms on every component.** The `aka` field lists what else people call it. | People and agents search with their own words, not with our names. |
| **On-screen hardware controls.** Crown, D-pad, gamepad and voice inputs are mapped to ordinary web events, and the gallery can send them. | Otherwise nobody at a laptop could try a watch or TV component properly. |
| **Checks in CI.** Schema, structure, themes, a browser run and index freshness are checked on every push. | A library this size decays unless a machine is watching. |
| **Reusable prompts.** Each step has a prompt in [`prompts/`](../prompts/). | The next wave should start from what this one learned. |
| **Honest labels.** Reviews say that an agent did the testing. | Agents find real problems, but they are not people, and a browser is not a wrist. |

## Rank instead of balance

An earlier rule kept half of the library for everyday pieces, because unusual ones are more fun to propose and crowd out the rest. The ranking now does that job: each type, option and component has a `usefulness` score on one shared scale ([webkit-spec.md](webkit-spec.md), section 0.1). New work starts at the top of that scale.

## What this means when you extend it

- Before you propose something clever, check that the plain version of it is already here and good.
- Read [PRINCIPLES.md](PRINCIPLES.md) for everyday work. Plain is not the same as easy.
- More good components are welcome. Near-duplicates are not.
- A thin area is a better target than a crowded one. `index/facets.json` shows which is which.
- An honest "this is hard to use" is worth more than a high score.
- If the process gets in your way, improve it and update [PROCESS.md](PROCESS.md).
