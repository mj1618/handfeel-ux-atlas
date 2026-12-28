# What to build next

Most useful first. The rule for the order is in [decisions.md](decisions.md). Before building anything, search for it: `node scripts/find.mjs <words>`.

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

## 2. Planned types that nobody has started

Briefs are in `research/webkit-catalogue.json`: form-responses, pattern-charts, assistant-setup, identity-checks, payouts, content-moderation, image-editors, rewards-referrals, review-management, inspections, emoji-icon-pickers, meeting-notes, course-builders, payment-disputes, experiments-rollouts.

## 3. Ideas picked and not built

[waiting.json](waiting.json) has two ready ideas (for `help-centres` and `comparisons`) under `ideas`, and under `pairs` the lines that tell look-alike options apart, written but not yet added to their types.

## 4. Device versions not started

switchers, checkouts, menus, product-listings, extra-checks, approvals, media-library-pages, data-tables, slot-pickers, uploads, app-home-pages, multi-step-forms, table-filters, prompt-boxes, bulk-actions, long-jobs, date-ranges. Run `.claude/workflows/build-devices.js`.
First-use tests not started: number-fields-on-tablet, date-time-fields-on-tablet, app-shells-on-tv, search-boxes-on-tv, sign-in-on-tv, app-shells-on-kiosk, settings-pages-on-watch, settings-pages-on-terminal.
