# The map

Every UI thing we know of, whether we have built it or not. It is there so that we can see what is left and build the most useful things first. What is built and tested so far: [index/status.md](../index/status.md).

## What a piece is

A **piece** is an element, component, section, layout, screen, page or flow that a builder would look for by its own name, because it does a job of its own. The different ways to do that job are its **ways**: sign-in is a piece; password, magic link and passkey are ways. Another colour, size or icon is neither.

Obscure and niche pieces belong here as much as common ones. Pieces that are mainly for show are listed too, with `"showy": true`; they are built later.

## The files

One file per area. A piece stands in one area only, and its `id` is unique over all files.

| File | Holds |
|---|---|
| `basics` | Buttons, fields, pickers, text, marks and other small parts |
| `forms-access` | Forms, sign-in, sign-up, permission, first steps |
| `navigation-layout` | Menus, bars, dialogs, panels, page layouts |
| `data` | Tables, lists, cards, filters, records |
| `charts` | Charts, dashboards, reports |
| `feedback` | Messages, progress, empty and error states, help |
| `admin` | Settings, accounts, teams, plans, integrations |
| `work` | Tasks, projects, calendars, booking, time |
| `talk-content` | Mail, chat, comments, writing, files, media, learning |
| `ai-developer` | AI tools, developer and data tools |
| `shop` | Shops, checkout, orders, travel, food |
| `sites` | Sections and pages of websites |
| `business` | Screens for certain trades, from accounting to farming |
| `creative-maps-games` | Editors, maps, games |
| `devices` | Phone, watch, TV, car, kiosk, terminal and other devices |
| `showy` | Pieces mainly for show |

```
{"id": "slot-hold",                  kebab-case, unique
 "name": "Slot hold",                the name most people search for
 "kind": "component",                element, component, section, layout, screen, page or flow
 "what": "...",                      what it is for, 110 characters at most
 "aka": ["..."],                     other names; search these before you add a piece
 "usefulness": 44,                   0 to 100, the scale in docs/webkit-spec.md section 0.1
 "showy": false,
 "trades": [],                       only if it belongs to certain trades
 "refs": [{"name": "", "url": ""}],  where it can be seen
 "ways": [{"name": "", "in": ""}],   "in" is the option in web/ that does it, as type/option, or empty
 "in": []}                           types in web/ or components in components/ that cover this piece
```

`in` decides the status, so be strict. A type covers a piece when somebody looking for the piece would find it there, ready to rebuild. If it only appears inside a demo of something else, leave `in` empty. A whole website counts as covered when a home page made for that kind of site is there.

`usefulness` means the same in every file: how likely a normal product needs the piece. A piece that is also a type in `web/` has about the same value as the type.

## How it was made

1. Agents read the lists of about 1,000 websites: design systems, component libraries, templates, pattern galleries, platform guides, site builders, public services, and software and apps for many trades. That gave some 20,700 entries.
2. One agent per area joined the entries into pieces, named the ways and noted what `web/` and `components/` already have.
3. The areas were joined: a piece found in two areas became one, with all names and addresses kept (which is why some have more than three `refs`). The usefulness of the areas was brought to one scale, and `in` was checked by sample and corrected.

Usefulness is a judgement by agents, not a count. About 2,800 pieces have no `refs` yet; adding an address where one can be seen is welcome.

## How complete it is

Nobody can prove that a map is complete, so we measure it: agents take sources that nobody used for the map, list the pieces they find there, and count how many the map already has.

| Round | Date | Pieces looked up | Missing | Found |
|---|---|---|---|---|
| 1 | 2026-12-29 | 1297 | 69 | 94.7% |
| 2 | 2026-12-29 | 860 | 140 | 83.7% |

**What was missing was rare.** Of the 209 missing pieces of both rounds, 1 was rated 50 or more for usefulness, 13 between 40 and 49, and the rest below 40. For what many products need the map is close to complete; for rare and expert pieces it is not, and more rounds are needed.

**Round 1** used help centres, large sites, new products and design systems that the map had not used. The missing pieces are in the map now, with 31 close relatives. The map was thin in:

- what members, travellers, students and patients of a large organisation do: points, trips, study, care
- the rules a seller sets for money, shipping and returns
- passing on calls and chats
- the formatting menus of writing tools
- recording, cameras and robots

**Round 2** used manuals of desktop software (documents, sheets, drawing, photos, sound), help pages of communities, creators, banks, brokers, homes and training, and manuals for small trades. It found more gaps than round 1, so the map is less complete in these corners than round 1 suggested. Of the 140 missing pieces, 137 were left after joining doubles and are in the map now, with 39 close relatives. The map was thin in:

- the commands deep in the menus of expert desktop programs
- running a community: rules, moderators, warnings, labels
- rules for one's own money and investments
- sound at home, and training for sport
- the desks of small trades: libraries, archives, wine and beer, radio, animal shelters, translation, railways
- putting right records already made: backdate, shift times, merge, split, renumber

## Add a piece

1. Search by name, by other names and by what it does: `node scripts/map.mjs seat map`. If the piece is there, add your name to `aka`, your address to `refs` or your way to `ways`.
2. If it is new, add one line to the file of its area. Describe it in your own short words and give the address of a page where you saw it. No copied text, no pictures.
3. Compare its `usefulness` with a few pieces around it, and leave `in` empty unless something here covers it.

4. `node scripts/map.mjs --check` must find no problem.

One new piece is a welcome pull request.
