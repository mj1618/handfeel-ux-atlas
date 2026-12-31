# Status: data

Generated from `map/data.json` and the files. Mapped: we know it exists. Built: it is live here. Reviewed: agents tested it. Back to [all areas](../status.md).

| Piece | Kind | Usefulness | Status | Where | Ways built | What it is for |
|---|---|---|---|---|---|---|
| Data table `data-table` | component | 97 | reviewed | `data-tables` | 4 of 4 | Rows and columns of records to scan, sort, select and open |
| Filters `table-filters` | component | 90 | reviewed | `table-filters` | 7 of 7 | Narrow a table or list to the rows that match |
| Sortable column headers `sortable-columns` | component | 88 | reviewed | `data-tables` `sorting` | 3 of 4 | Press a heading to order the rows by it; an arrow shows which way |
| Stat tile `stat` | component | 85 | reviewed | `stat-tiles` | 5 of 7 | One number that matters, with its label and often a comparison |
| Description list `description-list` | component | 84 | reviewed | `description-lists` | 3 of 7 | Facts of one thing as labels with their values |
| Row selection `row-selection` | component | 84 | reviewed | `data-tables` `bulk-actions` | 4 of 8 | Tick rows of a table or list to act on them together |
| List `list` | component | 83 | reviewed | `stacked-lists` | 7 of 12 | Things of one kind, one under the other, each with a name and a few facts |
| Plain read-only table `plain-table` | component | 83 | built | `data-tables` | 4 of 5 | A few rows of facts to read, with no sorting, ticks or links |
| Table on a phone `responsive-table` | component | 82 | reviewed | `small-screen-tables` | 5 of 5 | A wide table made readable on a narrow screen |
| Row actions `row-actions` | component | 82 | reviewed | `menus` | 3 of 5 | What can be done with one row, right at the row |
| List row `list-row` | element | 80 | reviewed | `stacked-lists` | 1 of 5 | One row of a list: picture, words, a fact or action at the end |
| Sticky table header `sticky-table-header` | component | 79 | reviewed | `data-tables` | 1 of 3 | Column names stay in view while the rows scroll |
| Table cells `table-cell-types` | element | 78 | built | `table-cells` | 5 of 6 | How a person, date, state, sum or link looks in a table |
| Bulk action bar `bulk-action-bar` | component | 76 | reviewed | `bulk-actions` `toolbars` | 5 of 7 | Shows how many rows are ticked and what can be done with them all |
| Row of key figures `stat-group` | section | 76 | reviewed | `stat-tiles` | 4 of 6 | A few main numbers side by side above the details |
| Table page controls `table-pagination` | component | 76 | reviewed | `pagination` | 2 of 4 | Rows per page, which rows are shown and page buttons under a table |
| Table toolbar `table-toolbar` | component | 76 | built | `list-toolbars` | 4 of 4 | Search, filters, view settings and main action in one row over a table |
| Timeline `timeline` | component | 76 | reviewed | `timelines` | 6 of 10 | Events of one thing in order of time |
| Editable table `editable-table` | component | 75 | reviewed | `editable-grids` | 4 of 6 | Change values where they stand in the table |
| Sort menu `sort-menu` | component | 74 | built | `sorting` | 7 of 7 | Choose the order of a list that has no column headings. Hides in display options and product listings |
| Column chooser `column-chooser` | component | 72 | reviewed | `saved-views` | 2 of 5 | Pick which columns show, and in what order |
| Expandable table rows `expandable-rows` | component | 72 | reviewed | `data-tables` | 1 of 3 | Open a row to see more about it without leaving the table |
| Grouped list `grouped-list` | component | 72 | reviewed | `stacked-lists` | 1 of 5 | A list cut into parts under headings that stay in view |
| Saved views `saved-views` | component | 72 | reviewed | `saved-views` | 4 of 5 | Keep a set of filters, columns and order under a name |
| Activity feed `activity-feed` | component | 71 | reviewed | `timelines` | 3 of 4 | Recent events by people and system, newest first |
| Quick filter chips `filter-chips` | component | 70 | reviewed | `table-filters` | 1 of 3 | Ready-made filters that switch on with one press |
| Numbers as text `number-format` | element | 70 | built | `numbers-as-text` | 8 of 8 | Write amounts, percentages and big numbers so they are read right. Only used inside other demos |
| Progress and status tracker `status-tracker` | component | 70 | reviewed | `status-trackers` | 5 of 6 | Shows how far an order, request or case is and what comes next |
| Active filters `active-filters` | component | 69 | reviewed | `table-filters` | 3 of 5 | Shows which filters are on and removes them one by one or all |
| Work queue `work-queue` | screen | 68 | reviewed | `triage-queues` | 4 of 4 | Everything that waits for someone, in the order to deal with it |
| Table totals row `table-totals` | component | 67 | built | `data-tables` | 6 of 6 | Adds up, averages or counts a column at the end of a table. One sortable table shows it, unnamed |
| Comparison table `comparison-table` | component | 66 | reviewed | `comparisons` | 3 of 5 | The same facts of several things next to each other |
| Faceted filter panel `faceted-filters` | component | 66 | reviewed | `table-filters` | 2 of 6 | Every value with its count beside the results, to tick and narrow |
| Row of filter menus `filter-row` | component | 66 | reviewed | `table-filters` | 3 of 3 | Menus above a list that narrow it |
| Table with grouped rows `grouped-table` | component | 66 | reviewed | `data-tables` | 2 of 4 | Rows gathered under headings with counts and subtotals |
| Table with no rows `table-empty` | component | 66 | reviewed | `empty-states` | 3 of 3 | Says why nothing is shown and what to do next |
| Reorderable list `reorderable-list` | component | 65 | reviewed | `trees-reordering` | 3 of 6 | Change the order of items by dragging or with keys |
| Table while it loads `table-loading` | component | 64 | reviewed | `loading` | 3 of 3 | Holds the shape of the rows until they arrive |
| Data grid `data-grid` | component | 63 | reviewed | `data-tables` `editable-grids` | 3 of 4 | A table worked by keyboard, cell by cell, like a spreadsheet |
| Shortened text `truncated-text` | element | 63 | reviewed | `accordions` `content-sections` `text-styles` | 8 of 11 | Cuts long text and lets people see it all |
| Feed `feed` | component | 62 | reviewed | `stacked-lists` `social-feeds` | 8 of 8 | A stream of posts or news that goes on as you scroll |
| Frozen columns `frozen-columns` | component | 62 | reviewed | `small-screen-tables` | 2 of 4 | Key columns stay while the others scroll sideways |
| Image gallery `image-gallery` | component | 62 | reviewed | `file-viewers` `media-library-pages` | 5 of 8 | A set of pictures to browse and open |
| Result count `result-count` | element | 62 | built | `list-toolbars` | 3 of 3 | Says how many items there are and how many are shown |
| Select all that match `select-all-results` | component | 62 | reviewed | `bulk-actions` | 1 of 3 | From one page of ticks to every matching row, with the number stated |
| Tree view `tree-view` | component | 62 | reviewed | `trees-reordering` `sidebars` | 3 of 11 | Items in levels that open and close, such as folders |
| Trend indicator `trend-indicator` | element | 62 | reviewed | `stat-tiles` `numbers-as-text` | 4 of 7 | Says a value went up or down since before, and if that is good |
| Key facts block `key-facts` | section | 61 | reviewed | `description-lists` `record-pages` | 2 of 3 | The five or so facts of a record people look for first |
| Meter `meter` | component | 61 | built | `meters-gauges` | 8 of 8 | How full or far something is, against a limit or range. Parts hide in stat tiles and usage limits |
| Bulk edit `bulk-edit` | flow | 60 | reviewed | `bulk-actions` `editable-grids` | 3 of 5 | Change one or more fields on many records at once |
| Row opens in a side panel `side-peek` | layout | 60 | reviewed | `list-and-detail` `index-pages` | 2 of 5 | Look at one record beside the table and step to the next |
| Unread and new markers `unread-marker` | element | 60 | built | `count-badges` | 3 of 4 | Small mark on what someone has not seen yet |
| Quick add row `add-row` | component | 58 | built | `editable-grids` | 2 of 4 | Add a new line in the table or list itself. Hides in line items and task lists |
| Empty value `empty-value` | element | 58 | built | `table-cells` | 4 of 5 | What a cell or fact shows when there is nothing, not yet, or not allowed |
| Filter as you type `filter-as-you-type` | component | 58 | reviewed | `search-boxes` | 1 of 3 | Typing makes the visible list shorter at once |
| Linked record field `linked-record-field` | component | 58 | reviewed | `comboboxes` | 2 of 7 | Attach other records to this one and see them |
| Related records `related-records` | section | 58 | reviewed | `record-pages` | 3 of 4 | Short lists of what belongs to this record, with links |
| Shelf that scrolls sideways `scrolling-shelf` | section | 58 | built | `carousels` | 2 of 4 | A named row of cards, cut off at the edge, with See all |
| List with progress in each row `status-list` | component | 58 | reviewed | `status-trackers` | 2 of 2 | Many jobs or orders in one list, each showing how far it is |
| Swipe actions `swipe-actions` | component | 58 | reviewed | `stacked-lists` | 1 of 5 | Slide a row to act on it |
| Trash `trash` | page | 58 | reviewed | `file-managers` `confirmations` | 3 of 6 | Deleted things wait here to be restored or removed for good |
| Date range filter `date-filter` | component | 56 | reviewed | `date-ranges` | 3 of 3 | Limits a list or page to a period |
| Image grid `image-grid` | component | 56 | reviewed | `card-grids` | 2 of 3 | Pictures in a grid |
| Column filter `column-filter` | component | 55 | reviewed | `table-filters` | 1 of 3 | Filter from the head of the column itself |
| Custom fields manager `custom-fields` | page | 55 | built | `form-builders` | 1 of 5 | Add our own fields to records and set their type and rules |
| Matrix table `matrix-table` | component | 55 | built | `data-tables` | 2 of 4 | One list down, another across, one value in each crossing. Hides in permission pages and variant editors |
| Spreadsheet grid `spreadsheet-grid` | component | 55 | reviewed | `editable-grids` | 1 of 1 | Endless cells to type, copy, paste and fill |
| Filter builder `filter-builder` | component | 54 | reviewed | `rule-builders` | 3 of 3 | Combine conditions with and, or and groups |
| Wide table with many columns `wide-table` | component | 54 | built | `data-tables` | 3 of 5 | Ways to work with twenty columns or more without getting lost |
| Map `maps` | component | 53 | reviewed | `maps` | 6 of 8 | Shows where things are |
| Table of people `people-list` | screen | 53 | reviewed | `team-members` | 1 of 3 | People with role, state and last visit |
| Move to folder `move-to` | component | 52 | reviewed | `trees-reordering` | 1 of 8 | Choose the new place of one or more things |
| Table display settings `table-view-settings` | component | 52 | reviewed | `saved-views` | 1 of 3 | Order, grouping, wrap and row height of a table in one place |
| Tree table `tree-table` | component | 52 | built | `tree-tables` | 2 of 2 | A table whose rows open to rows inside them |
| First few, then show all `truncated-list` | component | 52 | built | `stacked-lists` | 1 of 3 | A long list cut to its first items with the rest on demand. Hides in load more and details |
| Group by `group-by` | component | 51 | reviewed | `saved-views` | 1 of 3 | Choose the fact that rows are gathered under |
| Column menu `column-menu` | component | 50 | reviewed | `saved-views` | 1 of 2 | Sort, move, pin, group or hide a column from its heading |
| Resize columns `column-resize` | element | 50 | reviewed | `saved-views` | 1 of 3 | Drag the edge of a column to make it wider, or fit it to its text |
| Media list `media-list` | component | 50 | built | `stacked-lists` | 3 of 3 | Rows led by a picture, for products, songs or articles |
| Sort by several columns `multi-sort` | component | 50 | built | `sorting` | 2 of 3 | Order by one fact, then by another |
| Merge duplicate records `merge-duplicates` | flow | 49 | reviewed | `customer-profiles` `comparisons` | 3 of 5 | Find doubles and keep the best of both |
| One-at-a-time review `one-at-a-time-review` | screen | 49 | reviewed | `triage-queues` | 3 of 3 | One case fills the screen; decide, then the next one comes |
| Changes since your last visit `changes-since-visit` | component | 48 | reviewed | `saved-views` `change-history` | 3 of 3 | Marks what is new, changed or gone since someone last looked |
| Column groups `column-groups` | component | 48 | built | `data-tables` | 2 of 4 | One heading over several columns that belong together |
| Compare chosen items `compare-selected` | flow | 48 | reviewed | `product-listings` `saved-items-pages` | 2 of 5 | Tick two or more; a bar collects them, then see them side by side |
| Filter links with counts `filter-links` | component | 48 | reviewed | `table-filters` | 1 of 1 | Narrows a list by pressing a group with its number |
| Org chart `org-chart` | screen | 48 | reviewed | `people-directories` | 1 of 10 | Who reports to whom |
| Pinned items `pinned-items` | component | 48 | reviewed | `trees-reordering` `favourites` | 2 of 2 | Keep a few chosen things at the top |
| Before and after of a record `record-diff` | component | 48 | reviewed | `change-history` | 3 of 3 | Old and new value of every field that changed |
| Audit trail of a record `audit-trail-of-a-record` | screen | 47 | built | `change-history` | 0 of 0 | Before and after of each posted entry |
| Reorder columns `column-reorder` | component | 47 | reviewed | `saved-views` | 2 of 3 | Move columns to the order one works in |
| Collections `collections` | screen | 46 | reviewed | `saved-items-pages` `media-library-pages` | 3 of 3 | Own groups of saved things, with a cover and a name |
| Horizontal timeline `horizontal-timeline` | component | 46 | reviewed | `timelines` | 1 of 3 | Events left to right on a scale, so the gaps between them show |
| Name with key and state `object-identifier` | element | 46 | built | `record-pages` | 0 of 3 | A business thing by its name, number and state in one line |
| Table with small charts `table-with-small-charts` | component | 46 | built | `data-tables` | 2 of 8 | Table whose cells hold bars, lines or colours |
| Timetable `timetable` | component | 46 | reviewed | `event-pages` | 1 of 8 | Hours against days or rooms, with what is on |
| Drill-down table `drill-down-table` | component | 45 | built | `tree-tables` | 2 of 2 | Press a figure to see what it is made of, down to the records |
| Table inside a row `nested-table` | component | 45 | built | `data-tables` | 1 of 2 | A row opens to a small table of its own, such as order lines. Hides near expandable rows |
| QR code `qr-code` | element | 45 | built | `small-marks` | 7 of 14 | A square code a phone can open |
| Error and warning in a cell `table-error-cell` | element | 45 | reviewed | `imports-exports` | 1 of 3 | Shows which cell is wrong and why |
| Records on a calendar `calendar-of-records` | screen | 44 | reviewed | `calendars` `index-pages` | 1 of 3 | Items of a list placed on their day |
| Category list with counts `category-list` | component | 44 | reviewed | `directory-pages` | 1 of 3 | Groups of content as links, with how many are inside |
| Choice in a cell `cell-choice-chip` | element | 44 | reviewed | `status-labels` | 1 of 3 | A coloured choice inside a cell that opens its list |
| Colouring cells by value `conditional-formatting` | component | 44 | built | `data-tables` | 1 of 8 | Shades or marks cells so that high, low and odd ones stand out. A pivot demo shades cells, unnamed |
| Find in table `find-in-table` | component | 44 | reviewed | `search-boxes` | 1 of 2 | Jump from match to match in a table without hiding the others |
| Paste a table `paste-table` | flow | 44 | reviewed | `imports-exports` `editable-grids` | 2 of 2 | Copied spreadsheet cells become rows |
| All fine or not tile `status-tile` | component | 44 | built | `cards` | 1 of 3 | Says in words if a thing is fine, slow or down, and since when |
| Changes marked in text `text-diff` | component | 44 | reviewed | `versions-suggestions` | 4 of 5 | Marks added and removed words in a text |
| Virtual scrolling `virtual-list` | component | 43 | built | `scroll-areas` | 1 of 5 | Keeps lists of many thousand rows quick by drawing only those in view |
| Help in a column heading `column-help` | element | 42 | reviewed | `popovers-tooltips` | 1 of 3 | Explains what a column means and how it is counted |
| Card that opens in place `expanding-card` | component | 42 | built | `cards` | 1 of 2 | A card grows to show more without leaving the page |
| Live-updating table `live-table` | component | 42 | reviewed | `data-tables` | 1 of 3 | Figures change by themselves and say so, and rows hold still |
| Log explorer `log-explorer` | screen | 42 | reviewed | `log-explorers` `log-histogram-time-hop` | 4 of 7 | Search machine messages and find when it began |
| Record as a form `record-as-form` | screen | 42 | reviewed | `record-pages` | 3 of 3 | One row opened as a page of named fields |
| Table caption `table-caption` | element | 42 | built | `data-tables` | 1 of 3 | Names a table and says how to read it. Hides in the article and report pages |
| Records on a board `board-of-records` | screen | 40 | reviewed | `kanban` | 2 of 2 | Turns a choice field into columns of cards. The kanban board itself is mapped under work |
| Select a block of cells `cell-range-selection` | component | 40 | reviewed | `editable-grids` | 1 of 2 | Mark many cells to copy, paste, clear or fill |
| Close with a result `close-with-resolution` | component | 40 | built | `confirmations` | 1 of 4 | Closing asks how it ended: solved, duplicate, will not do, and what solved it |
| Gallery of records `gallery-of-records` | screen | 40 | reviewed | `card-grids` | 1 of 2 | Rows of a table as cards with a cover picture |
| Leaderboard `leaderboard` | component | 40 | built | `stacked-lists` | 1 of 13 | People or things by rank and score |
| Pros and cons `pros-and-cons` | component | 40 | built | `comparisons` | 1 of 4 | Good and bad points in two lists |
| Sum of selected cells `selected-sum` | component | 40 | built | `editable-grids` | 1 of 3 | Total, average and count of what is marked. Hides in the spreadsheet grid demo |
| List that fills itself `smart-list` | component | 40 | reviewed | `saved-views` `rule-builders` | 2 of 2 | Rules decide what is in the list |
| Labels and badges `label-sheet` | component | 39 | reviewed | `printed-documents` | 1 of 1 | Print names, addresses or codes on a sheet |
| Take an item from a shared list `claim-item` | component | 38 | reviewed | `triage-queues` | 1 of 2 | Puts a name on it so that two people do not do the same |
| Reopen something closed `reopen-closed-record` | component | 38 | built | `record-pages` | 1 of 5 | Bring a closed case, deal or task back to life, with a reason and the step it returns to |
| Link to this view `shareable-view-link` | element | 38 | built | `sharing-table-views` | 2 of 2 | The address keeps filters, order and columns, so it can be sent |
| Delete a choice and move its records `delete-value-and-move-records` | component | 37 | built | `project-settings` | 2 of 4 | A category or stage still in use is deleted: choose where its records go |
| Ranked picks list `listicle` | page | 37 | reviewed | `comparisons` | 1 of 3 | A numbered list of the best choices with a reason for each |
| Report viewer `report-viewer` | screen | 37 | built | `file-viewers` | 0 of 3 | Read, page through, print and export a finished report |
| Comment on a cell `cell-comment` | component | 36 | built | `comments` | 1 of 2 | A note or talk tied to one cell or row |
| Drag between lists `drag-between-lists` | component | 36 | reviewed | `multi-selects` | 1 of 3 | Move or assign things by dragging from one list to another |
| Field history `field-history` | component | 36 | reviewed | `change-history` | 1 of 2 | Earlier values of one field, with who and when |
| Fill handle `fill-handle` | element | 36 | reviewed | `editable-grids` | 3 of 3 | Drag a corner to copy a value or go on with a series |
| Undo an import or bulk change `undo-bulk-change` | flow | 36 | reviewed | `change-history` | 1 of 1 | Put hundreds of records back as they were |
| Alert on a saved view `view-alerts` | component | 36 | built | `saved-views` | 1 of 3 | Get a message when something enters or leaves a saved list |
| Weather now `weather-now` | component | 35 | built | `stat-tiles` | 1 of 4 | Temperature and sky now, and what comes next |
| Are these details still right? `confirm-details-current` | component | 34 | reviewed | `description-lists` | 1 of 4 | From time to time asks to confirm or change known facts, and stamps the day |
| Copy rows or a table `copy-table` | flow | 34 | built | `sharing-table-views` | 3 of 3 | Take rows to a spreadsheet or mail with one press |
| Dismiss with a scope `dismiss-suggestion` | component | 34 | reviewed | `triage-queues` | 1 of 2 | Say no to a suggestion: now, for a while or for good |
| Change with a start date `future-dated-change` | component | 34 | built | `saving-changes` | 1 of 5 | Enter a new value now that takes over on a chosen day, with the old one until then |
| List with the newest at the bottom `newest-at-bottom` | component | 34 | reviewed | `log-explorers` `message-threads` `scroll-areas` | 3 of 3 | New lines come at the end; the view follows until you scroll up |
| Selection basket `selection-basket` | component | 34 | built | `bulk-actions` | 1 of 3 | Keeps what was chosen while moving between pages and searches |
| Network diagram `network-diagram` | component | 33 | reviewed | `customer-profiles` | 1 of 8 | Things as dots, and what ties them, as lines |
| Number format menu `cell-format-menu` | component | 32 | built | `editable-grids` | 1 of 3 | Choose how a value shows: money, date, percent, decimals |
| Conflicting values `conflicting-values` | component | 32 | reviewed | `comparisons` | 1 of 1 | Two sources disagree; choose the right value per fact |
| Transfer many records to a new owner `mass-owner-transfer` | screen | 32 | built | `bulk-actions` | 1 of 3 | Move all or filtered records of one person to another, with what hangs on them |
| Row numbers `row-numbers` | element | 32 | reviewed | `editable-grids` | 1 of 3 | A number before each row to talk about it or count |
| Swipe card deck `swipe-deck` | component | 32 | reviewed | `two-stage-swipe-triage` | 0 of 4 | Decide on one card at a time by throwing it left or right |
| Vote tally `vote-tally` | component | 32 | built | `polls` | 3 of 3 | Votes per choice as counts and shares |
| Weighted scoring `weighted-scoring` | component | 32 | reviewed | `comparisons` | 1 of 5 | Say how much each point matters and see the ranking change |
| Change the type of a record `change-record-type` | flow | 30 | built | `bulk-actions` | 1 of 4 | Turn a record into another kind or move it to another project, and map fields that do not fit |
| Chart data range and series `chart-data-source` | component | 30 | built | `spreadsheet-parts` | 2 of 4 | Choose which cells feed a chart: rows or columns, each series, its name and order |
| Formula help while typing `formula-help` | component | 30 | built | `spreadsheet-parts` | 2 of 6 | Suggests functions and explains each part as it is typed |
| Property grid `property-grid` | component | 30 | built | `side-panels` | 2 of 2 | Every setting of a thing as a name and a value to edit |
| Lock a record `record-lock` | element | 30 | built | `read-only-forms` | 1 of 3 | Close a reviewed record against change; unlocking needs the right and sometimes a reason |
| Pause live updates `refresh-paused` | component | 30 | reviewed | `data-tables` `log-explorers` | 2 of 2 | Stop the rows from moving while someone reads |
| Scenarios `scenario-manager` | screen | 30 | built | `budgets-forecasts` | 1 of 3 | Named sets of inputs to swap and compare |
| Sheet tabs `sheet-tabs` | component | 30 | built | `spreadsheet-parts` | 1 of 4 | Several sheets of one file, as tabs along the bottom |
| News and insights panels on a home page `news-and-insights-panels-on-a-home-page` | component | 29 | reviewed | `app-home-pages` | 1 of 1 | Company news and business hints on a home page |
| Ten-day forecast `daily-forecast` | component | 28 | built | `weather-forecasts` | 2 of 2 | Low and high of each day on one scale |
| Dependency graph `dependency-graph` | component | 28 | reviewed | `linked-tasks` `task-lists` | 2 of 3 | What needs what, and what breaks if it stops |
| Exchange rate table `exchange-rates` | component | 28 | built | `rates-and-fees-pages` | 1 of 4 | Today's prices of currencies or metals |
| Formula bar `formula-bar` | component | 28 | built | `spreadsheet-parts` | 1 of 4 | Shows and edits what is really in the chosen cell |
| What I changed today `my-recent-changes` | screen | 28 | reviewed | `change-history` | 1 of 1 | Someone's own edits on all records, each to put back |
| Remove duplicate rows `remove-duplicate-rows` | component | 28 | built | `spreadsheet-parts` | 1 of 3 | Choose what counts as the same and see how many rows go |
| League table `standings` | component | 28 | built | `stacked-lists` | 1 of 6 | Teams by points, with form and who goes up or down |
| Turned table `transposed-table` | component | 28 | reviewed | `data-tables` `comparisons` | 2 of 2 | Records as columns and their facts as rows |
| Value that flashes on change `value-flash` | element | 28 | reviewed | `data-tables` | 2 of 5 | A figure lights up briefly when it changes |
| Weather page `weather-page` | screen | 28 | built | `weather-forecasts` | 5 of 5 | Now, the next hours and the days ahead |
| Grid with a preview row `grid-with-a-preview-row` | component | 27 | built | `card-grids` | 1 of 1 | Press a picture and facts open under its row |
| Pinboard `bulletin-wall` | component | 26 | built | `canvas-editors` | 1 of 4 | Cards placed freely on a wall |
| Cell range picker `cell-range-picker` | component | 26 | built | `spreadsheet-parts` | 1 of 1 | Fill a field in a dialog by marking cells in the sheet behind it |
| Large value viewer `cell-value-viewer` | component | 26 | built | `table-cells` | 2 of 3 | Reads a long text, code or picture that is in one cell |
| Column statistics `column-stats` | component | 26 | built | `data-tables` | 1 of 5 | Small chart, gaps and typical values over each column |
| Row and column highlight `crosshair-highlight` | element | 26 | built | `data-tables` | 1 of 4 | Lights up the row and column under the pointer |
| Sliders that filter at once `dynamic-filters` | component | 26 | reviewed | `number-fields` | 1 of 2 | Results change while the slider moves |
| Figure with its source `figure-with-source` | element | 26 | reviewed | `proof-sections` | 2 of 2 | Says where a number comes from and how it was worked out |
| Hourly forecast `hourly-forecast` | component | 26 | built | `stat-tiles` | 1 of 4 | The next hours with sky, warmth and rain |
| Share of a list by state `item-ranges` | element | 26 | reviewed | `bar-share-charts` | 1 of 2 | A thin line over a list shows how many are in each state |
| Personal document vault `personal-document-vault` | screen | 26 | built | `home-inventory` | 2 of 3 | Keeps own papers, notes and where things are in one locked place that trusted people can reach |
| Process flow with states `process-flow` | component | 26 | built | `status-trackers` | 1 of 2 | Steps and branches of a process, with where it stands |
| Locked cells `protected-range` | component | 26 | built | `data-validation` | 2 of 4 | Shows and sets which cells or columns may not be changed. Hides in editable tables |
| Split one record into two `split-record` | flow | 26 | built | `duplicate-records` | 2 of 3 | One record holds two people or matters: choose what goes to the new one and what stays |
| Apply a template to something that exists `apply-template-to-existing` | component | 25 | built | `template-gallery-pages` | 1 of 3 | Put a template on a task, page or project already begun, without losing what is there |
| Stack of cards `card-stack` | component | 25 | reviewed | `wallet-card-stack` | 0 of 7 | A pile of cards, one in front, to flick through or fan out |
| Cases that share the same facts `cases-that-share-facts` | component | 25 | built | `case-files` | 1 of 2 | Lists other cases or alerts with matching facts, such as the same address or number, and shows which ones |
| Change a field's type `change-field-type` | component | 24 | built | `data-validation` | 2 of 4 | Turn text into a number, date or choice and see which values will not survive |
| How sure a value is `data-confidence` | element | 24 | built | `numbers-as-text` | 2 of 3 | Marks figures that are estimated, incomplete or uncertain |
| Limits for a cell `data-validation-rules` | screen | 24 | built | `data-validation` | 2 of 4 | Limits what may be typed in a column |
| Duplicate matching rules `duplicate-rules` | screen | 24 | built | `duplicate-records` | 2 of 3 | Say when two records count as the same, and which value survives a join |
| File and folder compare `file-compare` | screen | 24 | built | `file-comparison` | 5 of 5 | Two files or folders with what is only in one or changed |
| Picture with title as one unit `lockup` | element | 24 | built | `cards` | 1 of 4 | Picture, title and subtitle that light up and act as one |
| List of things owned `personal-inventory` | screen | 24 | built | `home-inventory` | 4 of 4 | Things with state, value, place and papers |
| Strength of a search match `search-match-strength` | element | 24 | built | `search-results-pages` | 1 of 4 | Shows how well each found item fits the search, from strong to weak |
| Show hidden files `show-hidden-files` | element | 24 | mapped |  | 0 of 0 | Switch system and dot files in a file list on or off |
| Price ticker `stock-ticker` | component | 24 | built | `stock-tickers` | 3 of 6 | Live prices of shares, coins or currencies |
| Undo a merge of records `unmerge-records` | flow | 24 | built | `duplicate-records` | 2 of 2 | Take joined records apart again and give each its own history back |
| Visible correction `visible-correction` | element | 24 | reviewed | `change-history` | 1 of 1 | A wrong figure stays, struck through, beside the new one |
| Number in words or pictures `number-in-words` | element | 23 | built | `numbers-as-text` | 1 of 1 | Other ways to understand an amount |
| List that moves as it changes `animated-list` (for show) | component | 22 | mapped |  | 0 of 5 | Rows slide in, out and to their new place |
| Facts that need care `care-facts` | component | 22 | built | `patient-lists` | 1 of 1 | Short list of facts that need care on a thing |
| Values with from and to dates `dated-values-table` | component | 22 | built | `change-history` | 1 of 4 | One fact over time, such as job, price or address: which value held in which period |
| Link to a file or folder `file-link-shortcut` | element | 22 | built | `file-managers` | 1 of 1 | An entry that points elsewhere, with a way to its target and a sign when broken |
| Formula error help `formula-check` | component | 22 | built | `formula-checking` | 6 of 6 | Says why a formula fails and shows where its values come from |
| Import match and overlay rules `import-overlay-rules` | screen | 22 | built | `combine-tables` | 2 of 2 | How incoming records find their twin, and which fields may replace what is there |
| Include and exclude tag filter `include-exclude-tag-filter` | component | 22 | reviewed | `table-filters` | 2 of 3 | Each tag can be wanted, unwanted or ignored in one list |
| Join two tables by a column `join-tables-dialog` | component | 22 | built | `combine-tables` | 5 of 6 | Match rows of two tables on a shared column and choose which columns come along |
| Is it safe for me? `safe-or-not-lookup` | component | 22 | built | `checkers-calculators` | 1 of 5 | Look up a food, plant or product and get safe, limited or avoid, with the reason |
| Show formulas `show-formulas` | element | 22 | built | `formula-checking` | 1 of 1 | Switch a sheet from results to the formulas behind them |
| Spreadsheet add-in `spreadsheet-add-in` | component | 22 | built | `integrations` | 1 of 3 | Use a product's data and functions as formulas and commands inside a spreadsheet |
| Bring a copy up to date with its original `sync-copy-with-original` | component | 22 | built | `versions-suggestions` | 1 of 3 | A copy or fork lags behind its source: see what is new there and take it in |
| Ask for a record to be handed to you `ask-for-record-handover` | flow | 21 | built | `work-handovers` | 1 of 2 | You find a case somebody else owns and ask for it with a note; the owner hands it over or says no |
| Invert selection `invert-selection` | element | 21 | mapped |  | 0 of 0 | Swap what is chosen and what is not |
| Line-up on the pitch `line-up` | component | 21 | built | `sports-fixtures` | 1 of 2 | Players in their places, with ratings |
| Air, pollen and UV levels `air-and-sun` | component | 20 | built | `weather-forecasts` | 1 of 8 | Today's level in a word and colour, with advice by group and the days ahead |
| Consolidate ranges `consolidate-ranges` | component | 20 | built | `spreadsheet-parts` | 1 of 1 | Sum tables of the same shape from several sheets into one |
| Statistical analysis dialog `data-analysis-dialog` | component | 20 | built | `spreadsheet-parts` | 1 of 1 | Choose a test, the data and a place, and get a table of results |
| Picture difference `image-diff` | component | 20 | built | `software-testing` | 1 of 4 | Shows where two versions of a picture differ. Hides near the before and after slider |
| Links to other workbooks `linked-workbook-links` | component | 20 | built | `linked-project-files` | 1 of 3 | See which other files feed this sheet, then refresh, change or cut a link |
| Record over several lines `multi-line-record` | component | 20 | built | `data-tables` | 2 of 2 | Each record takes two or three lines of a wide table |
| Table at an earlier time `table-time-travel` | component | 20 | built | `change-history` | 1 of 4 | See all rows as they were on a chosen day. Hides near versions of one record |
| Weather of several places `weather-places` | screen | 20 | built | `weather-forecasts` | 1 of 2 | Each saved place with now, high and low |
| Biggest movers `market-movers` | component | 18 | built | `stock-tickers` | 1 of 2 | Those that rose, fell or traded most today |
| Take data offline and sync back `offline-editing-checkout` | flow | 18 | built | `sync-presence` | 1 of 2 | Copy a part of shared data to work without a connection, then send the changes back |
| Paste options `paste-special` | component | 18 | built | `spreadsheet-parts` | 1 of 2 | Choose what of the copied cells to keep |
| Print area of a table `print-area` | screen | 18 | built | `page-setup` | 1 of 2 | Set where pages end when a wide table is printed |
| Race results `race-results` | component | 18 | built | `sports-fixtures` | 1 of 4 | Place, gap and lap times, live or final |
| Recode values `recode-values` | component | 18 | built | `data-cleaning` | 1 of 3 | Merge or rename categories, or cut a number into groups, as a new column |
| Several recordings of one event `two-recordings-of-one-event` | component | 18 | built | `workout-tracking` | 1 of 2 | Keeps readings from more than one device in one record and picks the main one |
| Table of word forms `word-forms-table` | component | 18 | built | `vocabulary-and-pronunciation` | 1 of 4 | All forms of a verb or noun by person, tense or case, odd ones marked |
| Serpentine timeline `serpentine-timeline` | component | 17 | mapped |  | 0 of 2 | Long timeline folded to fit |
| Box score `box-score` | component | 16 | mapped |  | 0 of 2 | Numbers of each player in one game |
| Match events by minute `match-timeline` | component | 16 | mapped |  | 0 of 4 | Goals, cards and changes of both sides in order |
| Merge cells `merge-cells` | element | 16 | mapped |  | 0 of 2 | Join cells to one across rows or columns |
| Table lens `table-lens` | component | 16 | reviewed | `table-lens-grid` | 0 of 1 | Thousands of rows as thin bars, with those under the pointer in full |
| Highlight cells by kind of content `value-type-highlighting` | element | 16 | mapped |  | 0 of 0 | Colour typed numbers, text and formulas apart, to find mistakes |
| Wind and compass dial `wind-dial` | component | 16 | mapped |  | 0 of 2 | Direction, speed and gusts of the wind |
| Flip clock `flip-clock` (for show) | component | 15 | mapped |  | 0 of 2 | Time or a countdown on falling number cards |
| Needs and offers board `needs-and-offers` | screen | 15 | mapped |  | 0 of 5 | People ask, people give; match the two, claim a job and close it |
| Publish a list as web pages `export-list-as-website` | component | 14 | mapped |  | 0 of 2 | Turns records into plain grouped web pages for people without an account, made again when data changes |
| Goal seek `goal-seek` | component | 14 | mapped |  | 0 of 1 | Finds the input that gives a wished result |
| Illnesses going around `illnesses-going-around` | component | 14 | mapped |  | 0 of 1 | Flu, COVID and other infections near your postcode this week, as a trend and not a diagnosis |
| Named range manager `named-ranges` | component | 14 | mapped |  | 0 of 2 | Names for blocks of cells and what they cover |
| Known grid to look things up `periodic-table` | component | 14 | mapped |  | 0 of 4 | A fixed grid everyone knows, such as the periodic table |
| Sighting log `sighting-log` | screen | 14 | mapped |  | 0 of 3 | What was seen, where and first times |
| Tide and snow table `tides-snow` | component | 14 | mapped |  | 0 of 2 | Water or snow conditions by hour and day |
| Value labels editor `value-labels-editor` | component | 14 | mapped |  | 0 of 2 | Say what each code in a column means, such as 1 is Yes and 9 is missing |
| Variable role boxes `variable-role-boxes` | component | 14 | mapped |  | 0 of 2 | Drag columns into outcome, group and other boxes; results follow at once |
| What-if table `what-if-table` | component | 14 | mapped |  | 0 of 2 | Run one formula over many inputs and show every result in a grid |
| Automatic or manual calculation `calculation-mode` | component | 13 | mapped |  | 0 of 3 | Decides if results follow every change or wait for a button, with a way to stop a long run |
| Exclude points from an analysis `exclude-points-from-analysis` | component | 13 | mapped |  | 0 of 3 | Mark odd points to be ignored, keep them visible, and see results change |
| Furniture and fittings schedule `furniture-schedule` | screen | 13 | mapped |  | 0 of 2 | Items by room with code, picture, supplier, price, order state and delivery |
| Logframe with indicators `logframe` | component | 13 | mapped |  | 0 of 5 | Goal, outcomes and outputs, each with a measure, start value, target and actual |
| Priestley timeline `priestley-timeline` | component | 13 | mapped |  | 0 of 0 | Bars for spans such as lives or reigns |
| Things lent out `things-lent-out` | component | 13 | mapped |  | 0 of 2 | Who has what of yours, since when, with a friendly reminder |
| Compare with reference pictures `visual-reference-grading` | component | 13 | mapped |  | 0 of 2 | Judge an item by the closest of a row of standard pictures, with limits |
| Rules between two sets `two-set-rules` | screen | 12 | mapped |  | 0 of 3 | Sets which fields of one list must fit those of another, runs it and lists what does not fit |
| Which edition do I have? `which-edition-do-i-own` | flow | 12 | mapped |  | 0 of 3 | Narrows many near-equal releases to the one in your hand, by barcode, number or small marks |
| Possible records of an ancestor `ancestor-record-hints` | screen | 11 | mapped |  | 0 of 3 | Compares a found old record with a person in the tree and lets you attach or refuse it |
| Challenge ladder `challenge-ladder` | screen | 11 | mapped |  | 0 of 3 | Club ranking where you may challenge those just above and swap places if you win |
| Companion plants `companion-plant-check` | component | 11 | mapped |  | 0 of 3 | Which plants help or harm each other in the same bed |
| Same colour in another brand `same-colour-in-another-brand` | component | 11 | mapped |  | 0 of 3 | Finds the nearest thread, paint or ink of other makers and how close it is |
| Competing explanations matrix `competing-explanations` | component | 10 | mapped |  | 0 of 2 | Evidence down, explanations across, marked as fits or not, to drop the weakest |
| Family tree error check `family-tree-error-check` | screen | 10 | mapped |  | 0 of 2 | Lists facts that cannot be right, such as a mother aged nine or a burial before death |
| Board game play log `game-play-log` | screen | 10 | mapped |  | 0 of 3 | Who played, scores, place and length of each game, with wins per player |
| Interviewer quality check `interviewer-check` | screen | 10 | mapped |  | 0 of 3 | Per interviewer: length, refusals, odd answers and call-backs, to spot trouble early |
| Map of missing values `missing-values-map` | component | 10 | mapped |  | 0 of 1 | White gaps show where a table has no data |
| Swap duplicates `swap-duplicates` | flow | 10 | mapped |  | 0 of 3 | Finds people who have what you miss and miss what you have twice, and settles a fair swap |
| Thread and drill size chart `thread-drill-chart` | component | 10 | mapped |  | 0 of 2 | Find the drill for a thread, in both systems, with fit |
| Own function with parameters `user-defined-function` | component | 10 | mapped |  | 0 of 2 | Name a formula, set its parameters and use it like a built-in one |
| X-ray view `xray-lens` (for show) | component | 10 | mapped |  | 0 of 2 | A moving window shows the inside or plan of what is under it |
| What can I build with my parts? `build-with-what-i-own` | screen | 9 | mapped |  | 0 of 2 | Compares owned parts with plans and shows percent complete and what to buy |
| Outbreak case list `case-line-list` | screen | 9 | mapped |  | 0 of 2 | One row per case: first day ill, place, contact, test and whether it counts |
| How are we related? `how-are-we-related` | component | 9 | mapped |  | 0 of 2 | Path between two people in a tree, with the name for it |
| Living people left out of a family export `living-people-left-out-of-export` | component | 9 | mapped |  | 0 of 3 | Before a tree is shared, hides names, dates or notes of people who may still be alive |
| Qualifying standards `qualifying-standards` | component | 9 | mapped |  | 0 of 2 | Which times or marks get you in, and how far you are from each |
| Source and information grade `source-grading` | component | 9 | mapped |  | 0 of 2 | One mark for how far a source is trusted, one for how likely the claim is |
| Survey weighting `survey-weighting` | screen | 9 | mapped |  | 0 of 0 | Compares the sample with the population and sets weights, with the effect shown |
| Structure table for compounds `table-with-structures` | component | 9 | mapped |  | 0 of 3 | Rows of compounds with a drawn structure in a cell; sort and filter by part |
| Order of blood tubes `blood-tube-order` | component | 8 | mapped |  | 0 of 0 | Coloured tubes in the order to fill for the tests asked |
| Breeding values `breeding-values` | component | 8 | mapped |  | 0 of 2 | Bars show how much better than average an animal's young should be, with certainty |
| Fit a model to data `fit-model-to-data` | screen | 8 | mapped |  | 0 of 3 | Choose which values may change and within what limits, then find those that match the measurements |
| Compare forecasts `forecast-compare` | component | 8 | mapped |  | 0 of 2 | What different weather models say |
| Keep a result as a new variable `keep-result-as-variable` | element | 8 | mapped |  | 0 of 2 | Add a computed result to the data or model so later steps can use it |
| Launch countdown list `launch-calendar` | screen | 8 | mapped |  | 0 of 2 | Next rocket launches with time left and live link |
| Model term builder `model-term-builder` | component | 8 | mapped |  | 0 of 2 | Pick effects and their interactions, nested or random, for a model |
| Fact editor with sources and conditions `sourced-fact-editor` | component | 8 | mapped |  | 0 of 0 | Property and value with qualifiers, rank and references per fact |
| What to wear `what-to-wear` (for show) | component | 8 | mapped |  | 0 of 2 | Turns the weather into clothes |
| Bike geometry compared `bike-geometry-compare` | component | 7 | mapped |  | 0 of 3 | Two frames over each other, with the size differences that you feel |
| Climbing grades compared `climbing-grade-converter` | component | 7 | mapped |  | 0 of 2 | The same difficulty in French, American, British and other scales |
| Drip compatibility grid `iv-compatibility-grid` | component | 7 | mapped |  | 0 of 2 | Which medicines may run through one line together |
| Life table `life-table` | component | 7 | mapped |  | 0 of 0 | By age: chance of dying, who is left and years still expected |
| Cell with several possible values `ambiguous-cell` | component | 6 | mapped |  | 0 of 1 | A cell holds many options and the results show all outcomes |
| Lifting card filter `edge-notched-filter` (for show) | component | 5 | mapped |  | 0 of 1 | Each filter lifts the matching cards out of the deck |
| Attempts at rising heights `height-attempts-grid` | component | 4 | mapped |  | 0 of 0 | Tries per height with cleared, failed and passed, as in high jump |
| Split a data file into sets by rows `split-file-into-sets` | component | 4 | mapped |  | 0 of 3 | Mark which rows of one file belong to which experiment or table |
| Trajectory table `trajectory-table` | component | 4 | mapped |  | 0 of 2 | Drop and drift by distance for a set-up and weather, as clicks or marks |
