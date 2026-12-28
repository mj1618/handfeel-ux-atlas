# What to build next

Most useful first. The rule for the order is in [decisions.md](decisions.md). Before building anything, search for it: `node scripts/find.mjs <words>`.

## 0. Page designs for marketing pages (asked for by the owner, 2026-12-28)

The owner feels that page designs such as landing pages and hero headers are missing. By structure they are here: 11 types and 66 options in `web/marketing`, all of them live. But seen side by side, the 6 landing pages and 7 heroes look like one design: white, one blue, small type, no pictures. On a marketing page the look is part of the choice, and our rule "a different look is not an option" leaves that out.

Proposal: for landing pages and heroes first, complete pages in clearly different visual directions (for example picture-led, big type, dark product, warm and local, editorial, playful), each with when it fits and what it costs. Original artwork, nothing taken from a kit. This needs a small exception in `docs/webkit-spec.md` for marketing pages. The owner has not decided yet: ask before building.
Also cheap: marketing pages are hard to find on the site, because the list starts with the most useful elements and "Pages" holds several hundred.

## 1. Found by comparing with Tailwind Plus (2026-12-28)

All 93 of its categories were compared with this index by name, and seven were opened and looked at. Most are covered here, usually with more real choices, because many of its variants differ only in look. These are the gaps. Take the need, not the design: its blocks are licensed.

| Gap | What is missing here | Where |
|---|---|---|
| **Cards and containers** | A type of its own: plain card, header and footer, edge to edge on a phone, quiet inset ("well"), one card with dividers against separate cards, no card at all. Every app decides this first and we only have card grids | new type, `foundations-elements` |
| **Section and card headings** | Page headers are covered, headings *inside* a page are not: title with action, with description, with tabs, with a filter or search, with a count and menu | new type, `page-headers` |
| **Single action panel** | One setting or task as a block: what it is, one line, one control (button, switch, field or link). Settings pages use it, but it cannot be found or compared | new type, `settings` |
| **Step indicators** | Bars, numbered steps, dots, "step 2 of 4", vertical with descriptions, and when each fails on a phone. Now hidden inside multi-step forms | new type, `navigation` |
| **Order detail page (shopper)** | One past order: items, progress per parcel, addresses, payment, buy again, return. Now split between order history, confirmation and trackers | new type, `storefront` |
| **Shop promises** | Delivery, returns, warranty and support in a strip, a grid or beside the buy button, and where on the way to paying each helps | new type, `storefront` |
| **Promotion sections** | A sale or collection inside a shop page: band, tiles, countdown with honest end, offer with its conditions, code that applies itself | new type, `storefront` |
| **Dividers and grouping** | Space, line, label, line with a button ("show 12 more"), date line. Small, but in every list and form | new type, `foundations-elements` |
| **Long text on a marketing page** | Explaining at length: sticky picture beside text, text with a quote, with figures, two columns | new type, `marketing` |
| **Team section** | People as part of another page; only a whole team page exists | option in `about-pages` or `proof-sections` |
| **Latest posts section** | Three posts on a home page; only whole blog pages exist | option in `blog-index-pages` |
| **Field add-ons** | Prefix, unit, dropdown inside a field, button at its end, shortcut hint, and fields that share borders | options in `text-fields` |
| **Chips you can remove** | As a small element of its own, not only inside filters and multi-selects | option in `status-labels` |

Only a different look there, so nothing to add: dark and brand versions of bars and sidebars, headers that overlap the page, avatar shapes, badge shapes, striped or bordered tables, picture layouts of heroes.

## 2. Found by comparing with other UI kits (2026-12-28)

`research/webkit-*.json` already covers about 40 kits and design systems (Preline, Untitled UI, HyperUI, shadcn, Tremor, Carbon, Ant, MUI, Mantine, Chakra, Fluent, Atlassian, Polaris, Primer, PatternFly, GOV.UK and more). New this time, by their public lists of components, names only: Cloudscape, Nuxt UI, Relume, Syncfusion, NHS, Semi, eBay Playbook, Magic UI. No list could be read for Elastic EUI, Flowbite blocks, Twilio Paste, Orbit, Blueprint and shadcnblocks.

They confirm section 1: Nuxt UI, Relume and eBay all have section headers, step indicators and dividers as pieces of their own. New gaps:

| Gap | What is missing here | Seen in |
|---|---|---|
| **Dates and times as text** | "3 minutes ago" against the full date, time zones, when to switch, what the hover shows. In every list and log | Cloudscape |
| **Read-only and disabled fields** | Showing a form somebody may see but not change: plain text, locked field with a reason, ask for access | Cloudscape |
| **Row density and display settings** | Comfortable or compact, for one table or the whole product, remembered | Cloudscape |
| **Key and value editor** | Rows of name and value to add, check and remove: tags, custom fields, environment variables | Cloudscape |
| **Main button on a phone** | Floating button, button that opens a few actions, fixed bar at the bottom, and when each covers content | Syncfusion, Semi |
| **Speaking instead of typing** | Microphone in a field, text while you talk, correcting a word. Only the device pieces have it | Syncfusion |
| **Signature field** | Draw, type or upload, clear and redo. Exists only as part of accepting a quote | Syncfusion |
| **Paste text, fill the form** | Paste an e-mail or a card and check what went into which field. Exists only for addresses | Syncfusion |
| **Looking closely at a product picture** | Magnifier, pinch and full screen | Cloudscape |
| **Flow, spread and dial charts** | Sankey, scatter, gauge. Do it with the planned `pattern-charts` | Syncfusion |
| **"Is this page up to date?"** | Date of last check and next check on an article | NHS |
| **Countdown** | Honest time left: offer, booking hold, event | none of these lists; it came up while comparing |

Decoration only (Magic UI: moving borders, glowing text, particles): nothing to add.

## 3. Planned types that nobody has started

Briefs are in `research/webkit-catalogue.json`: form-responses, pattern-charts, assistant-setup, identity-checks, payouts, content-moderation, image-editors, rewards-referrals, review-management, inspections, emoji-icon-pickers, meeting-notes, course-builders, payment-disputes, experiments-rollouts.

## 4. Ideas picked and not built

[waiting.json](waiting.json) has two ready ideas (for `help-centres` and `comparisons`) under `ideas`, and under `pairs` the lines that tell look-alike options apart, written but not yet added to their types.

## 5. Device versions not started

switchers, checkouts, menus, product-listings, extra-checks, approvals, media-library-pages, data-tables, slot-pickers, uploads, app-home-pages, multi-step-forms, table-filters, prompt-boxes, bulk-actions, long-jobs, date-ranges. Run `.claude/workflows/build-devices.js`.
First-use tests not started: number-fields-on-tablet, date-time-fields-on-tablet, app-shells-on-tv, search-boxes-on-tv, sign-in-on-tv, app-shells-on-kiosk, settings-pages-on-watch, settings-pages-on-terminal.
