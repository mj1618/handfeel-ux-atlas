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
| 3 | 2026-12-29 | 764 | 73 | 90.4% |
| 4 | 2026-12-29 | 727 | 54 | 92.6% |
| 5 | 2026-12-29 | 747 | 56 | 92.5% |
| 6 | 2026-12-31 | 1205 | 86 | 92.9% |

From round 3 on, every round uses the same four kinds of source, so that the rounds can be compared: help pages of apps for everybody, manuals of desktop programs, large sites with design systems and new products, and manuals for certain trades. A second agent checks the verdicts.

**What was missing was rare.** Of the 478 missing pieces of all six rounds, 1 was rated 50 or more for usefulness, 13 between 40 and 49, and the rest below 40. For what many products need the map is close to complete; for rare and expert pieces it never quite is: every further product brings a few of its own. Rounds 3 to 5 levelled off between 90 and 93 %, with nothing missing that was rated 40 or more.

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

**Round 3** used the help pages of a payment, a podcast, a photo book, a small-ads and a film service, the manuals of three programs for science and engineering, a post office, a health charity, a design system, a new browser and a new writing tool, and manuals for calibration, summer camps, licensed wholesale, car dealers and car hire. The second agent searched again, in other words, for all 65 pieces said to be missing: all were. In a sample of 60 said to be found 4 were wrong, so all 722 were checked: 10 were wrong, 2 of them already on the list of missing pieces. Things met in two sources were counted once. The 73 missing pieces are in the map now, with 13 close relatives. The map was thin in:

- setting up a calculation: first guess, method, own functions, fitting to data
- the set-up of a program itself: own units, templates for new files, other programs in the menu, hidden messages
- sending parcels abroad, and getting them somewhere else than at home
- health advice by age, and practical help for patients
- hire and car sales: extending, passing on fines, matching customers with stock
- goods that are refused, repacked, tagged or not yet matched to a product
- what members of a paid service do besides watching: perks, moving a profile, marking as seen

**Round 4** used the help pages of a novel writing, a music, an art, a bookmark and a comment service, the manuals or menus of a debugger, a music notation and a process simulation program, an airline, a design system, a new browser and a new app builder, and manuals for restaurant orders, dental practices, rented homes, product configuration and building planning. The second agent searched again, in other words, for all 64 items said to be missing: 8 were in the map. A sample of 60 said to be found had none that was clearly wrong; all 717 were read all the same, and 4 were wrong, 2 of them already on the list of missing pieces. The 54 missing pieces are in the map now, with 6 close relatives. The map was thin in:

- writing music: uneven groups, staff groups, tuning, notes from sound
- debugging a program, and saving the state of the work
- equipment and events in engineering calculations
- writing long texts: outline, plot, scenes, text for one version only
- what makers can do about AI and copies of their work, and selling it on products
- points and benefits of travellers beyond earning and paying
- fees added to orders and online payments

**Round 5** used the help pages of a thermostat, a photo storage, an online game, a notes and a book service, the manuals of programs for annotating film and sound, for chip design and for video editing, an airline, a course site, a design system and two new apps for AI agents, and manuals for patient transport, site drawing, schools, field service and clinical trials. The second agent searched again, in other words, for all 58 items said to be missing: 2 were in the map. In a sample of 60 said to be found 2 pointed to the wrong piece, though the map had a right one; all 721 were read all the same, and 6 were wrong: 5 are in the map as another piece, 1 was already on the list of missing pieces. The 56 missing pieces are in the map now, with 10 close relatives, 7 of them met further down in the same manuals. The map was thin in:

- notes on film and sound in rows, and the finer steps of cutting a film
- changing a drawing: make room, swap a part, delete and rejoin, a style for what comes next, a plan to draw over
- checking and locking data: compared with the source, missing on purpose, changed forms, standard terms
- amounts worked out by a rule: override by hand, rounding, extra and lost points
- online games against others: locking on, reports of a fight, breaking down items
- heating and sensors at home: which sensors count, correcting a reading, dear and cheap hours
- setting up AI agents on a computer: sign-ins, scripts, needed programs, shared set-ups
- private papers and secrets that open once

**Round 6** used other kinds of source, so its number cannot be compared strictly: help pages of AI products as they are in 2026, the newest phone, desktop, watch, TV and car systems, everyday services in Asia, Africa, Latin America and eastern Europe, private life (family, hobbies, faith, dating, home energy) and more trades. One researcher looked only for new ways of common pieces. Of 93 pieces said to be missing 86 were left after checking and joining, and 141 new ways were added to pieces the map had. The most useful missing piece was rated 34. The second agent opened 27 addresses; most of the addresses behind new ways were not opened twice. The map was thin in:

- AI at work with other people: shared chats, what an AI may not open, phone bots that call and wait
- outgoing calls: do-not-call, checks on call lists, voicemail, the name shown
- the smart home as a whole: house modes, door codes, power limits, spare solar power
- rides, coaches and errands: changes under way, hidden numbers, boarding points, change for cash
- money sent by phone number, and getting it back after a scam
- control rooms, case work, and the warehouse and factory floor

**Round 7** (2026-12-31) looked only for new ways of common pieces, those rated 55 or more, in 57 sources: 664 look-ups gave 9 new pieces, none above 29, and 120 new ways. About 35 of the addresses behind the ways were opened a second time. It is not in the table, because it did not measure how complete the map is.

**Round 8** (2026-12-31) looked at five fields in 67 sources: back offices, trouble and trust, everyday apps as they are in 2026, tools for making things, and more ways of common pieces. 1,004 look-ups gave 43 new pieces, the most useful rated 36, and 160 new ways. The second agent tried 40 addresses: 35 opened and showed the thing, 5 refused automatic reading. The other addresses were not opened twice. It is not in the table, because one of the five looked only for ways. The map was thin in:

- AI agents on a computer: where a job may work, what waits for me next, what was forgotten
- looking after what was given out: open links, entries colleagues still owe, records somebody else holds
- the safety of ordinary people: checking a scam, accounts that lapse, locked old data
- agreements between buyer and seller after the order, and proof in live selling
- desks of schools, law firms, payroll offices and insurers

**Round 9** (2026-12-31) looked for whole journeys, across several screens or days, in 106 sources: beginning, leaving and coming back, buying and what follows, work shared by several people, and trouble. 1,168 look-ups gave 54 new pieces, 54 of them flows, the most useful rated 35, and 50 new ways. It is not in the table, because it looked for one kind of piece only. The map was thin in:

- getting out, moving and coming back: phone number, country, billing place, old backup, used device, expired address
- work handed from one person to another: customers, long leave, tasks while away
- putting right what went wrong: missing parcels, wrong pay, mass mistakes, low scores, downtime
- long orders and services in the home: installation, car order, energy switch, boxes in storage, rented equipment
- health care from afar: treatment by questionnaire, test kits, programmes with a coach, first days of a tracker
- gifts and buying together: gift links, group cards, thank-you lists, buying clubs, crowdfunding after the end
- private trouble with offices: rent deposit, nuisance, injury at work, court claim, stolen identity, lost passport

## Add a piece

1. Search by name, by other names and by what it does: `node scripts/map.mjs seat map`. If the piece is there, add your name to `aka`, your address to `refs` or your way to `ways`.
2. If it is new, add one line to the file of its area. Describe it in your own short words and give the address of a page where you saw it. No copied text, no pictures.
3. Compare its `usefulness` with a few pieces around it, and leave `in` empty unless something here covers it.

4. `node scripts/map.mjs --check` must find no problem.

One new piece is a welcome pull request.
