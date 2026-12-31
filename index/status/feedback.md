# Status: feedback

Generated from `map/feedback.json` and the files. Mapped: we know it exists. Built: it is live here. Reviewed: agents tested it. Back to [all areas](../status.md).

| Piece | Kind | Usefulness | Status | Where | Ways built | What it is for |
|---|---|---|---|---|---|---|
| Empty state `empty-state` | component | 93 | reviewed | `empty-states` | 4 of 9 | Says why there is nothing here yet and what to do first |
| Inline alert `inline-alert` | component | 89 | reviewed | `inline-messages` | 4 of 4 | Message inside the page, next to what it is about |
| Loading spinner `spinner` | element | 88 | reviewed | `loading` | 2 of 5 | Shows that something is working when nobody knows how long |
| Skeleton screen `skeleton` | component | 87 | reviewed | `loading` | 2 of 6 | Grey shapes hold the place of content while it loads |
| No results `no-results` | component | 83 | reviewed | `empty-states` | 2 of 3 | Nothing matched the search or filter, with ways to widen it |
| Page not found (404) `page-not-found` | page | 83 | reviewed | `error-pages` | 2 of 3 | The address leads nowhere, with ways to go on |
| Progress bar `progress-bar` | element | 82 | reviewed | `long-jobs` | 3 of 8 | Shows how much of a job is done |
| Success message `success-message` | component | 82 | reviewed | `inline-messages` `toasts` | 3 of 4 | Says that an action worked |
| Toast `toast` | component | 82 | reviewed | `toasts` | 5 of 5 | Short message that appears after an action and goes away by itself |
| Error message `error-message` | component | 81 | reviewed | `inline-messages` `error-pages` | 3 of 4 | Says what went wrong, why, and how to put it right |
| Undo message `undo-message` | component | 79 | reviewed | `toasts` `confirmations` `confirmations-on-tablet` | 2 of 4 | Takes back what you just did, for a short time |
| Notification centre `notification-centre` | screen | 78 | reviewed | `notification-centres` | 4 of 7 | All messages for a person in one place, new and old |
| Page banner `page-banner` | component | 77 | reviewed | `banners` | 4 of 4 | Wide message across the top of a page or the whole site |
| Server error page (500) `server-error-page` | page | 76 | reviewed | `error-pages` | 2 of 3 | Something broke on our side; says what was saved and how to go on |
| Notification bell `notification-bell` | component | 75 | reviewed | `notification-centres` | 3 of 5 | Button that shows there is news and opens it |
| Cookie banner `cookie-consent` | component | 74 | reviewed | `banners` | 1 of 8 | Asks which cookies may be set |
| No access page (403) `no-access-page` | page | 72 | reviewed | `error-pages` | 1 of 6 | You may not see this, and who can let you in |
| Success page `success-page` | page | 71 | reviewed | `order-confirmation-pages` `form-sent-pages` | 2 of 4 | Confirms it worked and says what comes next |
| Optimistic update `optimistic-update` | flow | 70 | reviewed | `loading` | 1 of 3 | Shows the result at once, before the server has confirmed it |
| Part of the page failed `section-error` | component | 70 | reviewed | `error-pages` | 1 of 2 | One block could not load; the rest still works |
| Help article `help-article` | page | 69 | reviewed | `help-centres` | 2 of 3 | One question answered in full, step by step |
| Offline notice `offline-banner` | component | 66 | built | `sync-presence` | 2 of 4 | Says the connection is gone and what still works |
| New version available `update-available` | component | 66 | built | `sync-presence` | 1 of 5 | Says a newer version of the app is ready to load |
| Announcement bar `announcement-bar` | section | 65 | reviewed | `promotion-sections` `banners` | 3 of 5 | Thin line of news or an offer above the site header |
| Help icon with explanation `help-icon` | element | 65 | reviewed | `popovers-tooltips` `field-labels` | 3 of 5 | Small mark that opens an explanation of a term or field |
| Partial success result `partial-success` | component | 65 | reviewed | `long-jobs` `bulk-actions` | 3 of 3 | Some items worked and some failed, with the list to fix |
| Background tasks list `background-tasks` | component | 63 | reviewed | `long-jobs` | 3 of 4 | Follows several long jobs from any page |
| Feedback widget `feedback-widget` | component | 63 | built | `feedback-forms` | 3 of 4 | Opens a short form from any page to tell the makers what you think |
| Progress with named stages `staged-progress` | component | 62 | reviewed | `long-jobs` | 4 of 5 | Names each step while a long job runs |
| What's new announcement `whats-new` | component | 62 | reviewed | `product-tours` `changelog-pages` | 5 of 7 | Tells people about new features after a change |
| Contact support page `contact-support` | page | 61 | reviewed | `contact-pages` `help-centres` | 4 of 4 | Leads to the right way to reach a person |
| Need help block `get-help-block` | component | 61 | built | `help-blocks` | 3 of 4 | Says who to ask, right where people get stuck |
| Feature hint (coach mark) `contextual-hint` | component | 60 | built | `product-tours` | 5 of 10 | A small bubble or dot points at one control at the moment it is useful |
| Maintenance page `maintenance-page` | page | 60 | reviewed | `error-pages` | 1 of 3 | The site is closed for now, with the time it comes back |
| Success or failure dialog `result-dialog` | component | 60 | reviewed | `dialogs` | 1 of 2 | Dialog that says done or failed, with one button |
| Progress ring `progress-ring` | element | 59 | built | `loading` `meters-gauges` | 2 of 7 | Progress as a circle, often with a number inside |
| Feedback form `feedback-form` | flow | 58 | built | `feedback-forms` | 3 of 3 | Say what is good, wrong or missing |
| Help panel beside the page `help-panel` | component | 58 | built | `product-tours` `help-blocks` | 2 of 3 | Help for this page opens at the side and stays while you work |
| System and push notification `system-notification` | component | 58 | reviewed | `notification-centres-on-phone` `peek-hold-notifications` | 0 of 9 | Message shown by the phone or computer, outside the app |
| Guidance beside a field or task `contextual-guidance` | component | 57 | built | `field-labels` | 3 of 4 | Short advice where the decision is made |
| Edit conflict `conflict-notice` | component | 56 | reviewed | `saving-changes` | 2 of 4 | Two people changed the same thing; choose or merge |
| Limit reached notice `limit-reached` | component | 56 | reviewed | `usage-limits` | 4 of 7 | Says a limit is met and what can be done |
| Sync status `sync-status` | element | 56 | built | `sync-presence` | 2 of 3 | Tells whether changes have been sent and are the same everywhere |
| Reason why something is unavailable `disabled-reason` | element | 55 | reviewed | `buttons` | 1 of 3 | Says why a button or choice is off and what would turn it on |
| Outage and maintenance banner `outage-banner` | component | 55 | reviewed | `banners` | 1 of 3 | Says a service is or will be down, on every page |
| Top loading bar `top-loading-bar` | element | 55 | built | `loading` | 0 of 2 | Thin line across the top while the next page loads |
| Callout `callout` | element | 54 | reviewed | `inline-messages` | 0 of 8 | Sets a note, tip or warning apart from the reading text |
| New or beta badge `feature-badge` | element | 54 | built | `count-badges` | 7 of 8 | Marks a feature as new, in test or coming soon |
| In-app survey `in-app-survey` | component | 53 | reviewed | `ratings` `surveys` | 3 of 4 | One or two questions during or right after use |
| Browser permission prompt `permission-prompt` | component | 53 | reviewed | `device-permission-prompts` | 1 of 3 | The browser asks to use camera, place, notices or files |
| While you were away `while-you-were-away` | component | 53 | reviewed | `notification-centres` | 2 of 2 | Sums up what happened since the last visit |
| Long wait message `long-wait-message` | component | 52 | reviewed | `loading` | 2 of 3 | Says how long it takes, and lets people leave or cancel |
| New items button `new-items-pill` | element | 52 | reviewed | `sync-presence` `stacked-lists` | 3 of 3 | New content waits behind a button so the page does not jump |
| Back in stock alert `notify-me` | component | 52 | reviewed | `buttons` `stock-delivery-messages` | 4 of 7 | Leave an address and hear when it can be bought again |
| Refresh without losing the page `refresh-in-place` | component | 52 | reviewed | `loading` | 1 of 3 | Old content stays, marked, while new content loads |
| New ticket form `new-ticket-form` | flow | 51 | reviewed | `contact-pages` | 2 of 6 | Topic, text and files |
| Retry `retry-prompt` | component | 51 | reviewed | `error-pages` `alert-watch` | 3 of 4 | Try again, by hand or by itself after a failure |
| Service status page `status-page` | page | 51 | reviewed | `status-pages` | 5 of 5 | Says which systems work now, and past trouble |
| Read-only notice `read-only-notice` | component | 50 | built | `read-only-forms` | 4 of 5 | Says why this cannot be edited now and what to do |
| Out of date notice `stale-data` | component | 50 | built | `content-freshness` | 2 of 4 | What you see is old or has changed, with a refresh |
| Deadline warning `deadline-warning` | component | 49 | reviewed | `banners` | 3 of 4 | Something must be done before a date |
| Technical details of an error `error-details` | component | 49 | built | `result-messages` | 1 of 3 | Code and facts to copy when asking for help |
| Expandable alert `expandable-alert` | component | 49 | reviewed | `inline-messages` | 1 of 1 | Short message with the full list or text behind a press |
| Blocking wait `busy-dialog` | component | 48 | built | `result-messages` | 2 of 3 | Stops the screen until a job is done |
| Countdown `countdown` | element | 48 | built | `countdowns` | 4 of 7 | Time left until a moment |
| Status change message `status-change-message` | component | 48 | reviewed | `transactional-emails` | 2 of 3 | Tells people that their order, case or request moved |
| Processing page `waiting-page` | page | 48 | built | `loading` | 2 of 3 | Holds people while a check or payment runs |
| Act from the notification `notification-actions` | component | 47 | reviewed | `notification-centres` `notification-centres-on-phone` | 1 of 5 | Answer, approve or snooze without opening the app |
| What happens next `what-happens-next` | section | 47 | reviewed | `order-confirmation-pages` `form-sent-pages` | 1 of 2 | Who does what, and by when, after sending something |
| Report a problem `bug-report-form` | component | 46 | built | `feedback-forms` | 2 of 6 | Tells what broke, with a screenshot and facts |
| Progress toast `progress-toast` | component | 46 | reviewed | `toasts` | 1 of 2 | One message goes from working to done or failed |
| Alert and alarm list `alert-list` | screen | 45 | reviewed | `alert-watch` `notification-centres-on-panel` | 3 of 4 | Open problems by priority, to take on and solve |
| All caught up `all-done` | component | 45 | reviewed | `empty-states` | 1 of 5 | Says there is nothing left to do |
| Celebration `celebration` | component | 44 | built | `result-messages` | 3 of 4 | Marks a goal reached or a job finished with some joy |
| Error log with fixes `error-log` | screen | 44 | reviewed | `integrations` `automation-runs` | 1 of 3 | What failed, why, and how to fix or repeat it |
| Explained word `glossary-term` | element | 44 | built | `names-ids-in-text` | 4 of 11 | A term in the text opens its meaning in place |
| Suggested next step `nudge` | component | 44 | reviewed | `attention-insights` | 1 of 3 | Points at the most useful thing to do now |
| Offline drafts `offline-drafts` | screen | 44 | built | `sync-presence` | 2 of 2 | Keeps work made without signal and sends later |
| Large result panel `result-panel` | component | 44 | built | `result-messages` | 1 of 2 | Coloured box with the main outcome on top of a page |
| Sign in to see this `sign-in-needed` | page | 44 | built | `sign-in-walls` | 3 of 3 | The page exists, but you have to be signed in |
| Undo history list `undo-history` | component | 44 | reviewed | `change-history` | 3 of 7 | Every step taken, to go back to any; saved versions exist, session steps do not |
| Help menu `help-menu` | component | 43 | built | `help-blocks` | 1 of 3 | One menu to docs, support, shortcuts and what is new |
| Notification digest `notification-digest` | component | 43 | reviewed | `transactional-emails` | 2 of 3 | Many small messages gathered into one |
| Question after buying `after-purchase-question` | component | 42 | built | `surveys` | 1 of 2 | One question right after an order |
| Alert rules `alert-rules` | screen | 42 | built | `alert-watch` | 3 of 8 | Decide when to be told, on past data |
| Offline page `offline-page` | page | 42 | built | `error-pages` | 0 of 3 | Shown when a page cannot load without a connection |
| Removed content page `page-gone` | page | 42 | built | `error-pages` | 1 of 4 | Something was here and was taken away, and why |
| Resend with a wait `resend-cooldown` | element | 42 | built | `countdowns` | 1 of 2 | Says when you can do it again, such as send a new code |
| Shared editing toolbar `shared-editing-toolbar` | component | 42 | built | `sync-presence` | 1 of 1 | Tools and people in a shared space |
| Signal in the browser tab `browser-tab-signal` | element | 41 | built | `count-badges` | 2 of 4 | Count or mark in the tab calls people back |
| Dry run `dry-run` | flow | 41 | reviewed | `imports-exports` `long-jobs` | 2 of 5 | Shows the effect of an action before it really runs |
| Export being prepared `export-being-prepared` | page | 41 | reviewed | `long-jobs` | 1 of 2 | Waits for a big file, then links to it |
| Live activity pill `activity-pill` | component | 40 | reviewed | `cutout-activity-pill` `status-trackers-on-phone` | 0 of 8 | Small pill shows a running job or timer and opens for detail |
| Blurred image while loading `blurred-image-placeholder` | element | 40 | built | `images` | 1 of 3 | A rough picture stands in until the sharp one is there |
| Cookies page `cookies-page` | page | 40 | built | `policy-pages` | 1 of 1 | Explain cookies and let people change them |
| Interruption page `interruption-page` | page | 40 | reviewed | `confirmations` | 1 of 3 | Full page that stops people to read one important thing |
| Shared item activity `shared-item-activity` | component | 40 | built | `share-dialogs` | 1 of 1 | Who is here, what changed, manage access |
| Swipe to dismiss `swipe-to-dismiss` | element | 40 | built | `toasts` | 1 of 2 | Slide a notice away to close it |
| Unsupported browser notice `unsupported-browser` | component | 40 | built | `error-pages` | 1 of 5 | This browser or device cannot do it, and what to use |
| Checks before going on `preflight-checks` | component | 39 | built | `problem-reports` | 2 of 3 | Lists what must be right first and tests it again in place |
| Warning text `warning-text` | element | 39 | reviewed | `inline-messages` | 0 of 2 | One strong line about a serious consequence |
| Splash and loading screen `launch-screen` | screen | 38 | reviewed | `loading` | 1 of 8 | First moment while the app starts |
| Rate the app prompt `rate-app` | component | 38 | built | `ratings` | 0 of 3 | Asks for a public rating at a good moment |
| Support hours and reply time `support-hours` | element | 38 | reviewed | `chat-widgets` | 2 of 3 | Says when somebody answers and how long it takes |
| Timer `timer` | component | 38 | built | `countdowns` | 1 of 6 | Set a time, start it and be told when it ends |
| Health board `health-board` | screen | 37 | built | `alert-watch` | 1 of 1 | A tile for every check, always in the same place |
| Help topic page `help-topic-page` | page | 36 | reviewed | `help-centres` | 1 of 2 | All articles of one topic |
| Beta banner `beta-banner` | component | 35 | built | `banners` | 1 of 3 | Says the service is being tested and asks for feedback |
| Blocked permission help `blocked-permission` | component | 35 | reviewed | `device-permission-prompts` | 2 of 2 | Shows how to turn a refused permission back on |
| Troubleshooter `troubleshooter` | flow | 35 | reviewed | `help-centres` | 2 of 4 | Questions that lead to the cause of a problem and its cure |
| Welcome back message `welcome-back` | component | 35 | reviewed | `notification-centres` | 1 of 3 | Eases people in after time away |
| Request a call back `callback-request` | flow | 34 | built | `enquiry-forms` | 1 of 4 | Leave a number and a time to be phoned |
| Grouped notifications `grouped-notifications` | component | 34 | reviewed | `notification-centres` `notification-centres-on-phone` | 1 of 2 | Several messages about one thing fold into one |
| Vibration feedback `haptic-feedback` | element | 34 | built | `press-feedback` | 2 of 3 | A short buzz confirms, warns or marks a step |
| End of a feature notice `sunset-notice` | component | 34 | reviewed | `changelog-pages` | 1 of 4 | This goes away on a date; here is what to do |
| Changed terms notice `terms-changed` | component | 34 | built | `terms-consent` | 3 of 3 | Tells of new rules or prices, may ask to agree; only the full policy page exists |
| Emergency banner `emergency-banner` | component | 33 | reviewed | `banners` | 1 of 3 | Site-wide notice of danger, closure or a serious event |
| Live indicator `live-badge` | element | 33 | built | `live-stream-pages` | 1 of 4 | Marks something as happening now |
| Incomplete results notice `partial-data` | component | 33 | built | `content-freshness` | 1 of 4 | Some of the data is missing or still coming |
| Press and hover feedback `press-feedback` | element | 33 | built | `press-feedback` | 5 of 5 | Things react when pointed at, pressed or focused |
| Reconnecting notice `reconnecting` | component | 33 | built | `sync-presence` | 1 of 3 | The live link broke and is being restored |
| Answers while you write to support `suggested-answers` | component | 33 | built | `contact-pages` | 1 of 4 | Offers matching articles before the message is sent |
| Achievement badge `achievement` | component | 32 | built | `badges-and-streaks` | 3 of 10 | A thing earned, with date and level |
| Not eligible page `not-eligible-page` | page | 32 | built | `closed-or-not-eligible-pages` | 2 of 2 | Stops people kindly and says what else they can do |
| Continue an interrupted job `resume-job` | component | 32 | built | `long-jobs` | 1 of 4 | Picks up an upload, import or run where it stopped |
| Streak `streak` | component | 32 | built | `badges-and-streaks` | 2 of 6 | Days in a row, and how to keep it going |
| Mute an alert `mute-alert` | component | 31 | reviewed | `alert-watch` `notification-centres-on-panel` | 1 of 7 | Quiets one alert for a time, with a reason |
| Used elsewhere warning `where-used` | component | 31 | reviewed | `record-pages` `confirmations` | 2 of 2 | What else depends on this before you change it |
| Year in review `year-in-review` | flow | 31 | built | `year-in-review` | 4 of 7 | A playful look back at your own numbers |
| Crash report prompt `crash-report` | component | 30 | built | `problem-reports` | 1 of 3 | Asks to send details after a crash |
| First sync `first-sync` | screen | 30 | reviewed | `empty-states` | 1 of 3 | Gets everything from a connected account for the first time |
| Shimmering loading words `loading-text` | element | 30 | built | `ai-answers` | 1 of 3 | Words with moving light say what is going on |
| Already open in another tab `open-elsewhere` | page | 30 | built | `sync-presence` | 1 of 3 | The app runs in one tab only; use this one or go there |
| Gesture hint `gesture-hint` | component | 29 | built | `touch-gestures` | 3 of 3 | Shows how to swipe, hold or pinch the first time |
| Known issues list `known-issues` | page | 29 | built | `status-pages` | 1 of 4 | Problems we know of, with a way around each |
| Not available in your language `language-missing` | component | 29 | built | `translations` | 1 of 3 | Says a page exists only in another language |
| Data saver and network use `data-saver` | component | 28 | built | `data-saver` | 5 of 5 | Use less mobile data |
| Points and levels `points-levels` | component | 28 | built | `badges-and-streaks` | 1 of 4 | Rank and points earned by use, and what they bring |
| Research invitation `research-invite` | component | 28 | built | `feedback-forms` | 1 of 3 | Asks people to join a study or an interview |
| Tip of the day `tips` | component | 28 | built | `product-tours` | 1 of 4 | A small lesson shown now and then |
| Your idea was built `feedback-follow-up` | component | 27 | built | `feedback-follow-up` | 3 of 3 | Tells people what became of their feedback |
| Leaving this site notice `leaving-site` | component | 27 | built | `in-between-pages` | 1 of 6 | Says that a link goes to another site |
| Follow-up of a low score `low-score-follow-up` | flow | 27 | built | `feedback-follow-up` | 3 of 3 | A bad rating goes to a person who answers, puts it right and notes the outcome |
| Give support access `support-access` | component | 27 | built | `support-access` | 4 of 4 | Lets a support person look at your account for a time |
| Something is blocked in your browser `blocked-by-browser` | component | 26 | built | `blocked-by-the-browser` | 5 of 5 | Pop-up, script or storage is off, and how to allow it |
| Device idle status `device-idle-status` | element | 26 | built | `availability-status` | 1 of 1 | Shows that someone is away |
| Account closing for inactivity notice `inactive-account-warning` | component | 26 | built | `coming-back` | 1 of 2 | Warns that an unused account will be deleted, by when, and what to do to keep it |
| Page not responding `not-responding` | component | 26 | reviewed | `loading` | 1 of 3 | Wait for or leave something that is stuck |
| Weather warning list `weather-warning-list` | component | 26 | built | `weather-forecasts` | 1 of 1 | Warnings by area, level and time |
| Ad blocker notice `adblock-notice` | component | 25 | built | `blocked-by-the-browser` | 2 of 5 | Asks people to allow ads or to pay |
| Alarm history `alarm-history` | screen | 25 | reviewed | `alert-watch` `change-history` | 2 of 2 | Past alarms with times and who answered |
| Empty canvas hint `empty-canvas-hint` | component | 25 | built | `empty-states` | 1 of 3 | Faint words and arrows on a blank page show where to begin |
| File changed outside `file-changed-outside` | component | 25 | reviewed | `saving-changes` | 1 of 3 | Another program changed the open file |
| Recording indicator `recording-indicator` | element | 25 | reviewed | `voice-attention-ring` | 0 of 4 | Shows that camera, microphone or screen is in use, with stop |
| Keep this change? `revert-countdown` | component | 25 | built | `confirmations` | 1 of 2 | Goes back by itself unless you confirm in time |
| Is this a scam? checker `scam-checker` | component | 25 | built | `support-and-safety-pages` | 1 of 3 | Hand in a message, link, number or screenshot and hear if it looks like a scam and what to do |
| Video tutorials list `video-tutorials` | page | 25 | built | `help-centres` | 1 of 4 | Short films that show how to do things |
| Break reminder `break-reminder` | component | 24 | built | `reminders` | 1 of 10 | Says it is time to stop or rest |
| Full-screen alert `critical-alert` | screen | 24 | built | `alert-watch` | 2 of 3 | Breaks through silence for alarms and danger |
| Daily goals `daily-quest` | component | 24 | built | `badges-and-streaks` | 1 of 3 | Small goals for today with a count or reward |
| Light version for rush hours `light-version-for-rush-hours` | screen | 24 | built | `error-pages` | 1 of 2 | When far too many people are in, a plainer home keeps the main job working and leaves out the rest |
| Signpost note on object `signpost-note-on-object` | component | 24 | reviewed | `popovers-tooltips` | 1 of 1 | Note that opens beside a small icon |
| Status mark in the footer `system-status-mark` | element | 24 | built | `status-pages` | 1 of 2 | One dot tells whether everything works, and links to more |
| Interface sounds `ui-sounds` | element | 24 | built | `press-feedback` | 1 of 7 | Small sounds for presses, success and errors |
| Browser and connection error page `browser-error` | page | 23 | built | `browser-warning-pages` | 3 of 3 | The browser cannot reach or open the page |
| Unsafe site warning `dangerous-site` | page | 23 | built | `browser-warning-pages` | 3 of 4 | Stops people before a dangerous or fake page |
| Forced update screen `forced-update` | screen | 23 | built | `error-pages` | 1 of 4 | The app must be updated before going on |
| System requirements check `requirements-check` | component | 22 | reviewed | `status-pages` `device-permission-prompts` | 2 of 3 | Tests whether this device and line are good enough |
| Turn your device `rotate-device` | screen | 22 | built | `error-pages` | 1 of 3 | Asks to turn the phone or make the window larger |
| Battery level `battery-level` | element | 21 | built | `small-marks` | 1 of 1 | Charge left, and a saver mode |
| Timed out page `timed-out-page` | page | 21 | built | `sign-in-messages` | 1 of 3 | The visit has ended; says what was kept |
| Buffering indicator `buffering` | element | 20 | built | `media-players` | 1 of 3 | Film or sound waits for data |
| Emergency alert to the public `emergency-alert-to-the-public` | screen | 20 | built | `push-campaigns` | 1 of 1 | Who, how, words, map area |
| Global status bar `global-status-bar` | section | 20 | built | `toolbars` | 1 of 1 | State of all systems, clock and user in one bar |
| Uninstall or repair a program `uninstall-flow` | flow | 20 | built | `plugin-managers` | 1 of 4 | Take a program off or mend it, and say what happens to your files and settings |
| Unverified app warning `unverified-app-warning` | component | 20 | built | `browser-warning-pages` | 1 of 3 | Stops a program from an unknown maker before its first start, with a deliberate way on |
| Private feedback to the platform `private-feedback-to-platform` | component | 19 | built | `review-management` | 1 of 2 | After a stay or job, tell only the company what felt wrong; the other person never sees it |
| Error shake `rejected-shake` | element | 19 | built | `press-feedback` | 1 of 4 | A field or key pad shakes when the answer is wrong |
| Risky download warning `risky-download-warning` | component | 18 | built | `browser-warning-pages` | 1 of 3 | Holds a file that may do harm: delete it, scan it or keep it all the same |
| Send a test message `test-notification` | component | 18 | built | `notification-preferences` | 1 of 4 | Checks that alerts really arrive |
| Download countdown `download-wait` | component | 17 | built | `download-pages` | 1 of 2 | Waits some seconds before a file starts |
| League result `league-move` | screen | 17 | built | `badges-and-streaks` | 1 of 2 | Shows your new place after a round |
| Waking up page `cold-start` | page | 16 | mapped |  | 0 of 2 | The app was asleep and is starting |
| Lives `hearts-lives` | element | 16 | mapped |  | 0 of 3 | How many mistakes are left before stopping |
| Reward reveal `reward-reveal` (for show) | component | 16 | mapped |  | 0 of 11 | Tap, scratch or hold to find out what you got |
| Your time zone changed `time-zone-changed` | component | 16 | mapped |  | 0 of 3 | Asks whether times should follow you |
| Safety notice before first use `first-use-safety-notice` | screen | 15 | mapped |  | 0 of 4 | Warnings that must be read before a machine, vehicle screen or headset is used |
| How to leave full screen `full-screen-exit-notice` | element | 15 | mapped |  | 0 of 3 | A short note on how to get out when a page fills the screen |
| Collection progress `set-completion` | component | 15 | mapped |  | 0 of 2 | Shows what is missing from a set |
| Do not eat this warning `life-safety-warning` | component | 14 | mapped |  | 0 of 2 | Says never to trust the app on a matter of life |
| Protection switched off alert `protection-off-alert` | component | 13 | mapped |  | 0 of 1 | Tells a parent that the safety app on a child's device was removed or disabled, with steps to repair it |
| Pet or garden that grows with you `habit-pet` | component | 12 | mapped |  | 0 of 3 | A creature or plant thrives when you keep going |
| Storage permission request `persistent-storage-request` | component | 12 | mapped |  | 0 of 0 | Ask the browser to keep data for good |
| AI glow `ai-sparkle` (for show) | element | 9 | mapped |  | 0 of 2 | Glitter or a moving border shows that AI is at work |
| Slow page alert `slow-tab-alert` | component | 9 | mapped |  | 0 of 2 | Says that an open page uses much power or memory, and offers to rest or close it |
| Out of memory dialog `out-of-memory-dialog` | component | 8 | mapped |  | 0 of 2 | The machine has no memory left: shows what uses most and lets you close it |
| Site blocked or seized notice `site-blocked-by-law` | page | 6 | mapped |  | 0 of 2 | This site was closed or blocked by an authority: which, why and where to object |
| Tear-line progress `tear-line-progress` (for show) | element | 6 | mapped |  | 0 of 0 | Progress drawn as a ticket being torn |
