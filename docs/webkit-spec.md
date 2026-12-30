# Web index spec (the main contract)

## 0. What this is for

handfeel-ux-library is a **UX index**. Agents write their own code from scratch and do it well; what costs them time is finding out, again and
again, which ways exist to do a page, a layout or a component, and which one suits the job. This index answers that in one look:

> "I need a bank reconciliation screen / a launcher / a sign-in / a settings page. What are the genuinely different ways to do it,
> how does each behave, when is each the right one, and what does it feel like to use?"

People and agents take the **UX**, not our source. So the product is: the set of approaches, the comparison between them, a precise
behaviour description, a picture, a live demo to try, and evidence from testing. Demo code only has to work and look excellent.

**The filter for including an option: is the UX different enough that choosing it changes how a person does the job?**
Different structure, flow, input model, information order or trade-off: yes. A different colour, size, icon, corner, column count,
an extra field, with or without an avatar: no. Any agent can do that alone; mention it in one line under `smallVariations`.
Where an older brief asks for a number of variants, this rule wins. Expect 3 to 6 options per type, 2 when only 2 exist, up to 18 for
the richest (tables, navigation, sign-in, search, launchers, filters, editors). About 130 types and 450 to 600 options.
The scope is everything needed to build complete web applications of any category (shop admin, accounting, CRM, help desk, projects,
booking, banking, HR, analytics, content, health, education, AI...). Specialist and novelty pieces live in `components/` and come last.

### 0.1 Usefulness: everything is ranked, and ranked order is the default everywhere

The index is comprehensive: nothing is cut for being unusual. Instead every type, every option and every piece in `components/` carries
`usefulness`, an integer from 0 to 100, on **one shared scale**: how likely is a team building a normal product (a shop, an accounting tool, a CRM,
a booking system, a content site, an internal tool) to need this, and how much would they miss it?

| Score | Meaning | Anchors |
|---|---|---|
| 90-100 | Nearly every product has it | buttons, text fields, sign-in, navbar, sidebar, data table, dialog, empty state |
| 75-89 | Most products need it at some point | date picker, filters, settings page, onboarding, pricing, notifications, command menu |
| 55-74 | Common in a whole category of products | kanban, invoice editor, order timeline, card field, draggable sheet, availability picker |
| 35-54 | Useful in some products, or a niche option of a common thing | live cursor chat, agent replay, log explorer |
| 15-34 | One trade, device or expert task | price ladder, EQ curve, CarPlay lists, dive timer |
| 0-14 | Novelty: worth knowing about, rarely shipped | edible exit confirm, dot-matrix toys |

Score the UX idea, not the quality of our demo. Use the whole scale and avoid ties. Inside a type, options are ranked against each other as well.
**The site, `llms.txt`, `INDEX.md`, `catalog.jsonl`, every type page and `find.mjs` list the most useful first by default**; search ranks by match, then usefulness.
Specialist and novelty work therefore sinks to the bottom without being hidden.

**Already built and practical:** `research/specialist-sort.json` lists under `keep` the pieces in `components/` that normal products would use
(the launcher with its action panel, the kanban board, the draggable sheet...). Give each a home: make it an option of the right type where it is a web
pattern (rebuilt in the shared look), or link it as an `equivalents` entry where it belongs to another device. Everything under `specialist` stays in the library too, ranked low; link to it as an equivalent only where it truly helps.
**Model type:** "Launchers and command menus" starts from `action-panel-launcher`. Its page links the phone equivalent and only those variations that are
really different UX, for example: plain command palette, search with an action panel, search-first jump box, slash menu at the text cursor,
ask-in-plain-words bar, and a phone quick-action sheet.

## 1. Files

```
web/<section>/<type>/
  type.json            the job, the options, the comparison, the behaviour of each
  <option>.html        one live demo per option
  review.json          test record: the same tasks done on every option, side by side
  previews/<option>.jpg            generated (desktop); <option>-phone.jpg generated at 390 px
kit/tokens.css themes.css ui.css ui.js demo.js    shared by the demos so they look good and consistent
index/types/<type>.md    GENERATED: the short page an agent chooses from: decide, compare, a paragraph per option, pitfalls
index/types/<type>/<option>.md    GENERATED: the full behaviour of one option, read after choosing
index/types/<type>.json  GENERATED: everything about the type as data; the site loads it when a type is opened
index/webkit.json, llms.txt, INDEX.md    GENERATED: everything in short
index/by-screen.md, by-app.md, specialist.md    GENERATED: the longer lists that llms.txt links to
```

Ids are kebab-case; a type id is unique across the index, an option id inside its type and names the idea (`magic-link-first`).
Address: `<type>/<option>`.

## 2. Sections (closed list, in `schema/webkit.json`, in site order)

foundations-elements, inputs, forms, auth, navigation, app-shells, page-headers, overlays, feedback, tables, lists, data-display,
charts, dashboards, settings, onboarding, billing, commerce-admin, storefront, accounting, crm-support, messaging, calendar-booking,
projects, files-content, people-hr, ai, marketing, page-examples.

## 3. type.json

```jsonc
{
  "id": "launchers", "name": "Launchers and command menus", "section": "navigation",
  "job": "The person's job in one line: get to anything, or do anything, without hunting through menus.",
  "summary": "Max 120 chars.",
  "usefulness": 84,                    // 0-100, section 0.1
  "aka": ["command palette", "cmd+k", "quick switcher"], "tags": [],
  "decide": [                          // how to choose, as plain if-then lines, most common case first
    { "if": "People act on things as often as they open them", "use": "action-panel", "because": "" }],
  "compare": {                         // the comparison table: 4 to 6 criteria that really separate the options (7 is tolerated)
    "criteria": ["Speed for experts", "Obvious to newcomers", "Works on a phone"],
    "rows": { "action-panel": ["", "", ""] } },
  "smallVariations": ["Things an agent can vary alone: icons, grouping, width..."],
  "pitfalls": ["What usually goes wrong with this kind of component"],
  "usedIn": ["page-examples/... or type ids of screens where this belongs"],
  "goesWith": ["type ids that are commonly combined with it"],
  "sources": [{ "title": "", "url": "https://", "publisher": "", "howUsed": "", "accessed": "YYYY-MM-DD", "verified": true }],
  "variants": [{                       // the options
    "id": "action-panel", "name": "Search with an action panel", "usefulness": 71,
    "idea": "One plain sentence, about 90 chars: what you see or do that makes it different (4.1).",
    "bestFor": "", "avoidWhen": "",
    "tradeoffs": { "gains": [""], "costs": [""] },
    "seenIn": ["Products that use this approach (facts, from sources)"],
    "origin": "sourced|original",      // original = our own new idea; then "newIdea" is required (3.2)
    "newIdea": "What the existing ways do not give, the closest thing that exists, and how it could fail",
    "spec": {                          // enough to rebuild the UX exactly without seeing our code
      "anatomy": ["parts, in order, and what each holds"],
      "flow": ["step by step, what the person does and what answers"],
      "behaviour": ["rules, timing, sorting, limits, what is remembered"],
      "states": ["empty, loading, one, many, error, no permission: what each shows"],
      "keyboard": ["key: effect"],
      "phone": "How it changes at 390 px, or what replaces it",
      "a11y": ["roles, focus, announcements"],
      "copy": ["wording rules and examples where words matter"] },
    "equivalents": [{                  // the same job on other form factors and in other places
      "formFactor": "phone", "ref": "launchers/pull-down-search or a components/ id or empty", "how": "One line: what the equivalent is there" }],
    "alternatives": ["option refs, also in other types, somebody weighing this one should look at"],
    "states": ["demo states that open with ?state="],
    "height": 720, "width": "full|container|small", "apps": ["any"]
  }],
  "created": "YYYY-MM-DD"
}
```

**Links are a feature.** Every option links to its equivalents on phone, tablet, watch, TV, car, voice and so on where they exist or
make sense, to its real alternatives, and to the screens it belongs in. Write a link once, in your own folder: the index
shows it at the other end too, after that page's own links and only the most useful few. If the equivalent is missing and matters, build it.

### 3.1 Every type gets its device versions

When a page or component is built for the web, its equivalents for all other devices where the job makes sense are built too: `components/<device>/<type>-on-<device>/`, with `equivalentOf` set to the type id. Instructions: [prompts/web-devices.md](../prompts/web-devices.md). The type page and its agent page list them under "On other devices". A device is left out only when nobody would do the job there.

### 3.2 Look at real products, and add our own ideas

Every type needs both kinds of thinking.

- **Research.** Look at how at least three good products do this job today, and open the pages that show it: product help, changelogs, design systems, pattern collections. Look in the leading products of the field and in one from another field with the same problem.
- **New concepts.** Then ask what still goes wrong in all of them: what people forget, retype, fear or have to look up. If a new way would solve that, add it as an option with `"origin": "original"` and `newIdea`. It must be a better way to do an ordinary job, obvious within seconds, and buildable in a normal web app. Search for it first: if a product already does it, it is sourced.
- **No quota.** Most types will have no original option, some one, very few two. An original is tested against the usual ways with the same goals. If it does not win at something that matters, it goes.

## 4. Demos

1. One file per option, 360 to 1600 px, designed at both ends. Uses `ui-` classes and tokens so the whole index looks like one beautiful product. Letters are up to a sixth wider on Linux, so nothing may just fit at 360 px: let text wrap, no fixed widths, `min-width: 0` on flex and grid children. `check.mjs` warns about it.
2. **The UX is real**: everything in `spec` can be tried. Hard cases are reachable (many items, long names, errors, no permission).
3. All options of one type use **the same scenario and data**, so the difference you see is the UX, not the content.
4. Real content of an invented business. No lorem ipsum, no filler.
5. Accessible, keyboard complete, 4.5:1 text, themes through tokens, no network requests, no external assets.
6. Original work: learn which approaches exist from other products, never copy their code, text, artwork or distinctive design.
7. `docs/PRINCIPLES.md` applies.

### 4.1 Clear at a glance (this rule wins over every other demo rule)

The owner opened the text fields page and wrote: "I honestly don't know what is going on with this page." Six options sat inside a story about adopting a tree, under names like "Tidies what you type". Nobody could see what was offered, and a plain text field was nowhere to be found.
**Somebody who looks at the page for five seconds must be able to say what each option is and how it differs from its neighbour.**

1. **The component is the picture.** For small components (sections foundations-elements, inputs, feedback, overlays, and single parts such as tabs, pagination, stat tiles) the demo shows the component itself, large and central, with only as much around it as it needs to make sense. No invented page header, no logo, no story, no extra fields. The difference between the options is what fills the preview picture.
2. **Start with the ordinary one.** The first option is the standard version everybody expects (for text fields: label, hint, box). Its demo shows the usual forms and states next to each other, each with a small caption: empty, filled, focus, error, disabled, with prefix or icon, long text. The other options follow as clear departures from it.
3. **Everyday content.** Use what every business app has: name, email, company, phone, invoice, order, customer, project, task, team member, plan. No quirky clubs, kilns, boats or trees. Whole pages use a familiar product: online shop admin, accounting, CRM, project tool, help desk, bookings. Data stays realistic, with long names and awkward cases, but the content must never need explaining.
4. **Names people know.** "Floating label", "Input with prefix", "Inline edit", "Textarea with counter", "Split button". Suggested names are in `research/webkit-catalogue.json`.
5. **One plain sentence.** `idea` has about 90 characters (the check stops at 140) and says what you see or do: "Looks like text; click it to edit in place." `job` is one short plain sentence: "Let someone type text, with help and clear errors." No riddles, no clever phrases, no semicolon chains.
6. **Short tables.** `decide`: every option is the answer (`use`) to at least one line, however many options there are; an option nobody is ever told to choose does not belong here. No more than two lines above the number of options. `compare`: 4 to 6 criteria (7 is tolerated), cells of at most 6 words.

Test it: look only at the preview pictures and the names for five seconds. If you cannot say what each one is, redo it.

### 4.2 Exception: visual designs of marketing pages

On a marketing page the look is part of what is being chosen: it says what kind of business this is before a word is read. So the types whose id ends in `-designs` (`landing-page-designs`, `hero-designs`, `shop-home-designs`...) offer **visual directions** as their options, and there only:

- An option is a whole visual direction: type, colour, pictures, space, shape and tone together, on a complete landing page with its hero. Another accent colour or font on the same page is still a small variation.
- Each option has the invented business it suits best, instead of one shared scenario (rule 3). All options of a type hold the same parts, so they can be compared. For a landing page: hero with one main action, what you get, proof, price, questions, last call to action, footer.
- It may set its own colours, type and spacing in local CSS instead of the kit's look (rule 1), but keeps 4.5:1 text, visible focus, keyboard, reduced motion, 360 to 1600 px and no network requests. The kit's themes need not change it.
- Artwork is drawn for the demo in SVG or CSS. No photo stand-ins such as grey boxes, nothing traced or copied from a kit or a site.
- `spec` gets the design rules somebody needs to rebuild the direction with their own brand: type scale, colour roles and proportions, spacing, picture style, motion, and what breaks it.

The structure of a landing page is chosen in `landing-pages`, a hero's in `heroes`. The two choices are independent.

## 5. Testing: side by side

Building and testing are separate jobs and may be weeks apart. A type is published as soon as it is built and passes the check; until it has been tested the site and the agent pages say "Not tested yet". `node scripts/status.mjs --review` lists what is waiting. Nobody writes a `review.json` without having tested.

A fresh agent, never the builder, does **the same 3 to 5 goals on every option of the type** (an option added later may bring goals of its own, up to 9 in all, tried on it and its nearest neighbours), from screenshots and presses, at 1280 and 390 px, and
records per option: reached or not, presses, wrong turns, first press right, ease out of 7, one honest sentence on how it feels, easy, hard.
It judges as a person would, by [people.md](../skills/handfeel-ux-library/references/people.md): `glance` says what the eye lands on first, second and third, whether that answers the main goal within five seconds, how many words are on the first screen at 1280 px (from `glance.mjs`) and what was or could be taken away. `foundBy` says how each goal was found: `glance`, `scan` or `read`. `read` is a fault, with ease 4 at most. Reviews since 31 December 2026 have both.
Then it fixes what is broken, re-tests what it fixed, and corrects `decide`, `compare` and `tradeoffs` to match what it saw: opinions give way to evidence.
Agents test in real browser engines; never say or imply that people did.

```jsonc
{ "method": "agent-driven browser session, same goals on every option", "date": "", "tester": "",
  "goals": [""],
  "options": { "action-panel": { "glance": { "sees": ["", "", ""], "answers": true, "words": 120, "tooMuch": [""] },
      "results": [{ "goal": 0, "width": 1280, "reached": true, "foundBy": "glance|scan|read", "presses": 3, "wrongTurns": 0, "firstPressRight": true, "ease": 6 }],
      "feel": "max 160 chars", "easy": [""], "hard": [""], "verdict": "ship|ship-with-caveats|needs-work", "openIssues": [] } },
  "best": [{ "for": "a situation", "option": "", "why": "from the results" }],
  "fixed": [{ "option": "", "severity": "blocker|major|minor", "what": "", "fix": "" }] }
```
