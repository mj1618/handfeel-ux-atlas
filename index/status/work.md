# Status: work

Generated from `map/work.json` and the files. Mapped: we know it exists. Built: it is live here. Reviewed: agents tested it. Back to [all areas](../status.md).

| Piece | Kind | Usefulness | Status | Where | Ways built | What it is for |
|---|---|---|---|---|---|---|
| Event calendar `event-calendar` | component | 82 | reviewed | `calendars` | 8 of 11 | See what is on which day and hour, find a gap and move things |
| Task list `task-list` | component | 80 | reviewed | `task-lists` | 6 of 7 | Write down what has to be done and tick it off, alone or with others |
| Kanban board `kanban-board` | component | 76 | reviewed | `kanban` | 7 of 11 | Work as cards in columns by state, moved as it goes on |
| Booking page `booking-page` | flow | 74 | reviewed | `slot-pickers` `booking-screen` | 5 of 6 | Outsiders choose a service and a free time and get booked |
| Time slot picker `time-slot-picker` | component | 70 | reviewed | `slot-pickers` | 5 of 6 | Pick one of the free times |
| Task detail `task-page` | page | 69 | reviewed | `task-lists` `projects-screen` | 3 of 3 | One piece of work: text, people, dates, steps, files and talk |
| Agenda list `agenda-list` | component | 68 | reviewed | `calendars` | 2 of 4 | Coming events or tasks in order under day headings |
| Event form `event-form` | component | 68 | reviewed | `event-editors` | 4 of 5 | Put an event in the calendar with time, place, people and repeat, and change it later |
| Approval step `approval-flow` | flow | 66 | built | `approvals` | 2 of 2 | Someone must say yes first, with a reason if not |
| Project home page `project-home` | page | 66 | reviewed | `project-home-pages` | 6 of 6 | What it is for, how it goes and where everything is |
| Quick add task `quick-add-task` | component | 65 | reviewed | `task-lists` | 2 of 4 | One line that becomes a task with date, person and label |
| Booking confirmation `booking-confirmation` | page | 64 | reviewed | `order-confirmation-pages` | 2 of 3 | When, where, how to get there and how to change it |
| Repeat rule editor `repeat-rule` | component | 64 | reviewed | `event-editors` `repeat-rules` | 7 of 9 | Say how often something repeats, on which days and when it stops |
| Project list `project-list` | page | 63 | reviewed | `projects-screen` `index-pages` | 3 of 4 | All projects with state, owner and dates |
| Mini calendar `mini-calendar` | component | 62 | built | `calendar-parts` | 3 of 3 | Small month beside a calendar to jump to a day |
| Working hours editor `opening-hours-editor` | component | 62 | reviewed | `working-hours` | 5 of 5 | Set the hours of each weekday, with breaks |
| My bookings `my-bookings` | page | 61 | reviewed | `my-bookings-pages` | 5 of 5 | Everything I have booked, coming and past |
| Add to calendar button `add-to-calendar` | element | 60 | built | `event-pages` | 3 of 4 | Puts an event or booking in the person's own calendar; now one line in booking and event pages |
| Approvals inbox `approval-inbox` | screen | 60 | reviewed | `approvals` | 7 of 9 | See what needs my yes, decide, and say why |
| Reschedule or cancel a booking `change-booking` | flow | 60 | reviewed | `event-editors` `my-bookings-pages` | 3 of 9 | Move or end a booking and know the cost first |
| Event details popover `event-details` | component | 60 | built | `calendar-parts` | 3 of 4 | Quick facts of one event with join, edit and answer, without leaving the calendar |
| My work `my-work` | page | 60 | reviewed | `app-home-pages` `projects-screen` | 2 of 3 | Everything waiting for me across projects, with meetings and news |
| Task card `task-card` | component | 60 | built | `task-cards` | 2 of 3 | A task as a card: title, owner, date and state at a glance |
| Subtasks `subtasks` | component | 59 | reviewed | `task-lists` | 1 of 4 | Small steps inside a task, with how many are done |
| Automation builder `automation-builder` | screen | 58 | reviewed | `automation-builders` | 5 of 5 | Set up work that then happens by itself |
| Calendar toolbar `calendar-view-bar` | component | 58 | built | `calendar-parts` | 1 of 3 | Today, previous, next, the period name and the choice of view above a calendar |
| Tick off a task `complete-task` | component | 58 | built | `task-cards` | 3 of 3 | Finish a task with a tick or swipe, and take it back |
| Meeting time finder `find-a-time` | component | 58 | reviewed | `event-editors` | 1 of 4 | Find when everybody needed is free |
| Resource timeline `resource-timeline` | component | 58 | built | `team-schedulers` | 4 of 4 | People, rooms or machines as rows and time across, to see who or what is taken |
| Bookings list for staff `bookings-admin` | page | 57 | built | `staff-booking-lists` | 3 of 3 | All bookings to search, filter and act on |
| Calendar list with overlay `calendar-layers` | component | 57 | built | `calendars` | 0 of 5 | Turn people, rooms and calendars on or off and see them together in one grid |
| Process checklist `checklist` | component | 57 | reviewed | `task-lists` `inspections` | 3 of 4 | Fixed steps to tick so that nothing is forgotten |
| Due date chip and menu `due-date` | component | 57 | built | `task-cards` | 3 of 5 | When something is due, red when late, changed on the spot |
| Event page `event-page` | page | 57 | reviewed | `event-pages` `event-page-designs` | 5 of 5 | What, when, where and how to get a place |
| Today view `today-view` | screen | 57 | reviewed | `task-lists` `projects-screen` | 2 of 4 | Only what should be done today, with the calendar beside it |
| Booking card `booking-card` | component | 56 | reviewed | `my-bookings-pages` | 2 of 3 | One booking with its time, place and the actions that make sense now |
| Create a project `create-project` | flow | 56 | built | `task-project-creation` | 3 of 4 | Name, people, dates and first tasks, from nothing or a template |
| Create task form `create-task-form` | component | 56 | built | `task-project-creation` | 3 of 3 | All fields of a new task, with the few that matter first |
| Event block `event-block` | component | 56 | built | `calendar-parts` | 3 of 3 | One event inside a calendar with time, name and state |
| Gantt chart `gantt-chart` | component | 56 | reviewed | `gantt` `projects-screen` | 3 of 4 | Tasks as bars along dates, linked and moved by dragging |
| Timesheet `timesheet` | screen | 56 | reviewed | `time-tracking` | 4 of 5 | Hours by day and work for a week, sent for approval |
| Drag to create, move and stretch events `drag-events` | component | 55 | built | `calendar-parts` | 3 of 3 | Change a time straight in the grid |
| Reminder `reminder` | component | 55 | built | `reminders` | 5 of 10 | Be told about something again at a time or place |
| Service picker `service-picker` | component | 55 | reviewed | `slot-pickers` | 1 of 3 | First step of a booking: what should be done, how long it takes and what it costs |
| Day calendar with a column per person `staff-day-calendar` | screen | 55 | reviewed | `team-schedulers` `booking-screen` | 2 of 4 | The appointment book of a business: people, chairs or rooms side by side |
| Booking details form `booking-details-form` | component | 54 | built | `booking-forms` | 3 of 3 | Name, contact and a few questions before a time is confirmed |
| Waiting list for a time or place `slot-waitlist` | component | 54 | reviewed | `slot-pickers` | 1 of 5 | Ask to be told, or be booked, when something comes free |
| Snooze menu `snooze` | component | 54 | reviewed | `triage-queues` `reminders` | 3 of 3 | Hide something until later today, tomorrow or a chosen time |
| Appointment reminder with reply `appointment-reminder` | component | 53 | built | `reminders` | 3 of 3 | Reminds of a visit, says what to bring, and lets people confirm, move or cancel |
| Arrival window picker `arrival-window` | component | 53 | reviewed | `slot-pickers` | 1 of 3 | Choose a part of the day for a visit or delivery, not an exact time |
| Issue tracker `issue-tracker` | screen | 53 | reviewed | `task-lists` | 2 of 6 | Bugs and requests by state, person and weight |
| Meeting notes `meeting-notes` | page | 53 | built | `meeting-notes` | 5 of 5 | What was said, decided and who does what |
| Special hours and blocked time `special-days` | component | 53 | reviewed | `working-hours` | 1 of 3 | Closed days, holidays and time that nobody can book |
| Project status update `status-update` | component | 53 | reviewed | `project-home-pages` `projects-screen` | 3 of 5 | On track or not, in a few words, on a regular day |
| Bookable services and event types `booking-types` | screen | 52 | built | `working-hours` | 2 of 3 | Set up what can be booked: name, length, price, place, questions and who does it |
| Project card `project-card` | component | 52 | built | `task-cards` | 2 of 3 | Name, progress, people and due date of one project |
| Time tracker `time-tracker` | component | 52 | reviewed | `time-tracking` | 2 of 3 | Start and stop time on a piece of work |
| Week or day strip `week-strip` | component | 52 | reviewed | `calendars-on-phone` | 0 of 5 | A row of days to press or swipe through |
| Backlog `backlog` | screen | 51 | reviewed | `task-lists` `kanban` | 2 of 3 | Work waiting in order, to be dragged into a period |
| Booking widget on a website `booking-embed` | section | 51 | built | `booking-forms` | 3 of 3 | A scheduler placed inside somebody else's page |
| Group date poll `date-poll` | page | 51 | built | `polls` | 2 of 3 | Everybody marks which times suit, and the best one is chosen |
| Event card `event-card` | component | 51 | reviewed | `event-discovery-pages` | 2 of 3 | One event in a list or grid with date, place and price |
| Approve or reject `approve-or-reject` | flow | 50 | reviewed | `approvals` | 1 of 3 | Records a decision and tells the person |
| Booking rules `booking-rules` | screen | 50 | reviewed | `working-hours` | 2 of 2 | Notice, gaps, limits and how far ahead people can book |
| Priority picker `priority-picker` | component | 50 | built | `task-cards` | 2 of 3 | Say how urgent something is |
| Repeating task `repeating-tasks` | component | 50 | built | `repeat-rules` | 2 of 3 | Finishing it brings the next one with a new date |
| Roadmap `roadmap` | screen | 50 | reviewed | `gantt` `changelog-pages` | 4 of 7 | What comes when, in broad terms |
| Task checklist `task-checklist` | component | 50 | built | `task-lists` | 0 of 3 | Things to tick off |
| Change this one, later ones or all `this-or-all-repeats` | component | 50 | built | `repeat-rules` | 2 of 3 | Asks how far a change to a repeating item reaches |
| Automation run history `automation-history` | page | 49 | reviewed | `automation-runs` `automation-builders` | 5 of 6 | Each run with its steps, and why one failed |
| Front desk day list `arrivals-board` | screen | 48 | reviewed | `booking-screen` `team-schedulers` | 3 of 3 | Who is expected, here, being seen and gone |
| Project calendar `project-calendar` | screen | 48 | reviewed | `calendars` `index-pages` | 2 of 3 | Deadlines and work of a project on a month, moved by dragging |
| Project settings `project-settings` | page | 48 | built | `project-settings` | 3 of 3 | Name, dates, people, states and closing of one project |
| Room booking `room-finder` | screen | 48 | built | `seat-maps` | 3 of 3 | Find a free room by time, size and equipment, and book it |
| Seat map `seat-map` | component | 48 | reviewed | `seat-maps` `slot-pickers` | 5 of 14 | Choose seats on a plan |
| Automations list `automation-list` | page | 47 | built | `automation-runs` | 2 of 2 | Rules with on or off, owner, last run and trouble |
| Travel and availability results `availability-results` | page | 47 | reviewed | `availability-results-pages` | 4 of 7 | Choose a flight, train or room by time, price and what is included |
| Deposit or payment at booking `booking-payment` | component | 47 | built | `booking-extras` | 2 of 2 | Pay now, a part, or only leave a card |
| Doctor schedule setup `doctor-schedule-setup` | component | 47 | built | `working-hours` | 0 of 0 | Days, hours and slot length |
| Milestones `milestones` | component | 47 | reviewed | `status-trackers` `timelines` | 3 of 4 | The few dates that matter, with what is reached and what slips |
| Project dashboard `project-dashboard` | page | 47 | reviewed | `project-home-pages` `projects-screen` | 3 of 5 | Dates, risks, load and progress of one or several projects |
| Unscheduled items tray `unscheduled-tray` | component | 47 | reviewed | `calendars` `calendars-on-tablet` | 1 of 3 | Work without a time waits beside the calendar and is dragged onto it |
| Workload view `workload` | component | 47 | reviewed | `gantt` `projects-screen` | 2 of 4 | Hours per person and week against what they have |
| Book a place in a class `class-booking` | flow | 46 | built | `group-bookings` | 3 of 4 | Take, give up or wait for a place in a group class |
| Create event from plain words `event-from-text` | flow | 46 | reviewed | `event-editors` | 1 of 3 | One line of text or a pasted message becomes an event to check |
| What's on list `event-list` | page | 46 | reviewed | `event-discovery-pages` | 6 of 6 | Find something to go to |
| Guest and attendee list `guest-list` | page | 46 | built | `group-bookings` | 3 of 3 | Who is coming, who has not answered, and a message to some of them |
| Join meeting prompt `join-meeting-prompt` | component | 46 | built | `call-set-up` | 3 of 4 | Shows up just before a meeting with one button to join |
| Events at the same time and "3 more" `overlapping-events` | component | 46 | built | `calendar-parts` | 2 of 3 | Shows clashing or too many events so that none is lost |
| Ask for approval `request-form-status` | flow | 46 | reviewed | `approvals` `status-trackers` | 1 of 2 | Send a request, see who has it, change or pull it back |
| Sprint board `sprint-board` | screen | 46 | reviewed | `kanban` `projects-screen` | 2 of 3 | The work of these two weeks with days left and goal |
| Sprint planning `sprint-planning` | screen | 46 | reviewed | `task-lists` | 1 of 3 | Fill the next weeks without taking too much |
| Team space `team-space` | page | 46 | reviewed | `project-home-pages` | 1 of 2 | People, links, work and news of one team |
| Time blocking planner `time-blocking` | screen | 46 | reviewed | `calendars` | 1 of 3 | Give each task its own hours in the day |
| Course or workshop sign-up `workshop-sign-up` | flow | 46 | reviewed | `event-pages` | 2 of 8 | Choose a date, say who is coming, pay or ask a manager, and get a place |
| Board column with menu `board-column` | component | 45 | built | `kanban` | 1 of 4 | Head of a column: name, count, total, add, sort, fold |
| Class timetable `class-timetable` | component | 45 | reviewed | `calendars-on-tv` | 0 of 4 | See which classes run this week and which have places |
| Goals and key results `goals-okr` | page | 45 | reviewed | `goals-pages` `analytics-report-pages` | 4 of 4 | Aims with measures, owners and how it goes |
| Project activity `project-activity` | component | 45 | reviewed | `timelines` | 3 of 3 | What changed in a project and who did it |
| Project files `project-files` | page | 45 | reviewed | `project-home-pages` | 1 of 2 | Files tied to a project or its tasks |
| Project progress bar `project-progress` | component | 45 | built | `goals-pages` | 3 of 3 | Done, doing and to do in one bar |
| Project templates `project-templates` | page | 45 | reviewed | `template-gallery-pages` `task-project-creation` | 3 of 3 | Ready plans to start from, with dates and roles filled in later |
| Choose a person to book `staff-picker` | component | 45 | reviewed | `slot-pickers` | 1 of 2 | Pick who does it, or anyone who is free |
| Lists and projects sidebar `task-lists-sidebar` | component | 45 | built | `task-lists` | 1 of 2 | My lists, areas and projects with counts, beside the tasks |
| Time log `time-log` | page | 45 | built | `hours-reports` | 2 of 2 | Tracked hours as entries by day, to correct and bill |
| All-day and multi-day events row `all-day-row` | component | 44 | built | `calendar-parts` | 1 of 3 | Strip above the hours for events that last a day or run over several |
| Who has it now `approval-chain` | component | 44 | reviewed | `status-trackers` `approvals` | 2 of 4 | The people a request passes, whose turn it is and since when |
| Approval rules `approval-rules` | page | 44 | reviewed | `approvals` | 1 of 7 | Say whose yes is needed for what, from which amount |
| Hours report `hours-report` | page | 44 | built | `hours-reports` | 3 of 3 | Hours by person, client and project |
| Job sheet `job-sheet` | page | 44 | built | `job-sheets` | 5 of 5 | One job on site: customer, tasks, parts, photos, time and signature |
| Meeting transcript with AI notes `meeting-transcript-with-ai-notes` | screen | 44 | built | `meeting-notes` | 0 of 0 | Who said what, summary, decisions and tasks |
| Now line `now-line` | element | 44 | built | `calendar-parts` | 1 of 2 | Line at the present moment in a day, timeline or plan; a detail inside several types today |
| Project team `project-members` | page | 44 | reviewed | `team-members` | 1 of 3 | Who works on it, their part and what they may do |
| Time held while you finish `slot-hold` | component | 44 | built | `countdowns` `booking-forms` | 1 of 1 | Keeps the chosen time for some minutes and says what happens after |
| Task dependencies `task-dependencies` | component | 44 | reviewed | `task-lists` `gantt` | 2 of 3 | Shows what must be finished before something can start |
| Year calendar `year-calendar` | component | 44 | reviewed | `calendars` | 1 of 2 | All twelve months at once, to plan or to spot marked days |
| Boards overview `board-list` | page | 43 | reviewed | `app-home-pages` | 1 of 2 | Find, star and open one of many boards |
| Extras for a booking `booking-extras` | component | 43 | built | `booking-extras` | 2 of 2 | Add things to a booking, such as breakfast, longer time or gear |
| Conference schedule `conference-schedule` | component | 43 | reviewed | `event-pages` `event-page-designs` | 2 of 5 | Talks by time and room, to find and choose |
| Meeting agenda `meeting-agenda` | component | 43 | built | `meeting-notes` | 2 of 3 | Topics with owner and minutes, used while meeting |
| Meeting recording page `meeting-recording` | page | 43 | built | `meeting-notes` | 1 of 3 | Video with words, chapters and tasks from a call |
| Project budget `project-budget` | page | 43 | built | `goals-pages` | 1 of 4 | Planned, spent and left, with what is still to come |
| Timesheet approval `timesheet-approval` | screen | 43 | reviewed | `time-tracking` | 1 of 2 | A manager checks hours and only looks at odd ones |
| Bill time and costs `unbilled-work` | screen | 43 | built | `hours-reports` | 2 of 2 | Choose finished work that is not billed yet and make the invoice |
| Sort new requests `backlog-triage` | flow | 42 | reviewed | `triage-queues` | 2 of 3 | Decide for each new item: take, merge, later or no |
| Calendar invitation in an e-mail `calendar-invite-message` | component | 42 | built | `mail-inbox` | 1 of 2 | A meeting request in the inbox with answer buttons and your own day beside it |
| Desk booking on a floor plan `desk-map` | screen | 42 | built | `seat-maps` | 1 of 5 | Pick a free desk near your team |
| Moved or cancelled event notice `event-change-notice` | component | 42 | built | `queues-check-in` | 1 of 4 | Tells people what changed: old and new time, and what to do |
| Inspection checklist `inspection-checklist` | screen | 42 | built | `inspections` | 4 of 4 | Check points on site as pass or fail, with photos |
| Cancellation and no-show policy `no-show-policy` | screen | 42 | built | `booking-extras` | 2 of 3 | Set how late people may cancel, what it costs and whether a card or deposit is held |
| Online booking for salons `online-booking-for-salons` | flow | 42 | built | `slot-pickers` | 0 of 0 | Service, person, time, details |
| My place in the queue `queue-position` | component | 42 | built | `queues-check-in` | 3 of 7 | How long until it is my turn, from my own phone |
| Follow a task `task-followers` | component | 42 | built | `alert-watch` | 1 of 2 | Choose who hears about changes without being responsible |
| Ready-made automations `automation-recipes` | component | 41 | reviewed | `automation-builders` `attention-insights` | 2 of 3 | Pick a finished rule and fill in the blanks |
| Calendar sync and feed address `calendar-subscription` | flow | 41 | built | `calendar-parts` | 1 of 6 | Keeps two calendars in step by connecting an account or following a private feed address |
| Check in before arrival `online-check-in` | flow | 41 | built | `queues-check-in` | 4 of 7 | Say you are coming or here, and hand in details ahead of time |
| Create a public event `public-event-setup` | flow | 41 | built | `group-bookings` | 2 of 2 | Page, tickets, places and questions for an event you sell |
| In person, phone or video choice `visit-mode-picker` | component | 41 | built | `booking-extras` | 2 of 2 | How the appointment takes place, with what each needs |
| Hand out work `assign-work` | flow | 40 | reviewed | `support-inboxes` | 3 of 5 | Share waiting cases or tasks over a team by hand or by rule |
| Booking messages setup `booking-messages-setup` | screen | 40 | built | `reminders` | 2 of 2 | Which reminders and follow-ups go out, when and to whom |
| Checklist template `checklist-template` | screen | 40 | built | `inspections` | 1 of 3 | Make a list of steps once and start it again each time |
| Take the next one `claim-next` | flow | 40 | reviewed | `triage-queues` | 1 of 2 | Hands the person the most urgent open item |
| Dispatch board `dispatch-board` | screen | 40 | reviewed | `team-schedulers` `logistics-screen` | 3 of 9 | Jobs against people and time, with a map |
| Event alert settings `event-alerts` | component | 40 | built | `reminders` | 1 of 3 | When to be warned before an event, and how |
| Event time in several zones `event-time-zones` | component | 40 | built | `date-time-text` | 1 of 2 | Shows when one event starts in each listed city, or in the reader's own zone |
| Today's jobs for field staff `field-job-list` | screen | 40 | reviewed | `logistics-screen` | 1 of 3 | Visits in order with address, time and what to bring |
| Brief before a meeting `meeting-brief` | component | 40 | built | `ai-summaries` | 1 of 2 | Who you will meet, what is still open from last time and what to say, just before the call |
| Tomorrow's bookings to confirm `next-day-confirmations` | screen | 40 | reviewed | `booking-screen` | 1 of 1 | Staff see who has not confirmed and call or fill the gap |
| Non-working time shading `non-working-time` | element | 40 | built | `calendar-parts` | 1 of 3 | Marks nights, weekends, holidays and closed hours in a calendar or plan |
| Overdue tasks `overdue-tasks` | component | 40 | reviewed | `triage-queues` | 1 of 3 | Deal with what is late: today, another day, or drop it |
| Timeline zoom and overview `plan-zoom` | component | 40 | built | `gantt` | 1 of 3 | Change the scale of a plan or fit all of it in view |
| Swimlanes `swimlanes` | component | 40 | reviewed | `kanban` | 1 of 3 | Splits a board into rows by person, team or urgency |
| Time zone meeting planner `time-zone-planner` | component | 40 | built | `team-schedulers` | 1 of 3 | Find an hour that suits people in several zones |
| Share a calendar `calendar-sharing` | component | 39 | built | `calendar-sharing` | 2 of 3 | Decide who sees only busy times, who sees details and who may change |
| Test an automation `automation-test` | component | 38 | reviewed | `automation-builders` | 1 of 3 | Run it on a real example before turning it on |
| Columns, states and fields settings `board-settings` | screen | 38 | built | `project-settings` | 3 of 3 | Decide which states work goes through and which fields a task has |
| Public calendar on a page `calendar-embed` | section | 38 | built | `calendar-sharing` | 1 of 3 | A calendar shown read-only inside a website, with a way to follow it |
| Calendar colour key `calendar-legend` | component | 38 | built | `calendar-helpers` | 1 of 3 | Says what the colours in a calendar mean, and lets people change them |
| Who is in the office this week `in-office-week` | screen | 38 | built | `team-check-ins` | 3 of 3 | Say which days you come in and see who else does |
| Multi-month calendar `multi-month-calendar` | component | 38 | reviewed | `date-ranges` | 1 of 2 | Two or more months side by side, for stays and long plans |
| Next event banner `next-event-banner` | section | 38 | built | `calendar-helpers` | 1 of 3 | The next date, how soon it is and how to join |
| Offer times to book `open-slots` | flow | 38 | reviewed | `working-hours` | 1 of 3 | Staff or teachers open certain times that others can take |
| Portfolio of projects `portfolio` | page | 38 | built | `project-portfolios` | 5 of 5 | Many projects by health, date, cost and owner for those who steer |
| Project brief `project-brief` | page | 38 | reviewed | `project-home-pages` | 1 of 3 | What will be made and why, agreed before the work starts |
| Team booking page `team-booking-page` | page | 38 | built | `calendar-sharing` | 2 of 3 | One link that finds the right or next free person of a team |
| Daily or weekly check-in `team-check-in` | flow | 38 | built | `team-check-ins` | 3 of 3 | Everybody writes done, next and stuck without a meeting |
| Trigger and action picker `trigger-picker` | component | 38 | reviewed | `automation-builders` | 2 of 6 | Choose what starts an automation and what it does next |
| Send my free times `booking-link-share` | flow | 37 | built | `calendar-sharing` | 2 of 3 | Share a link or a few chosen times in a message |
| Decision log `decision-log` | page | 37 | built | `meeting-notes` | 1 of 2 | What was decided, when, by whom and why |
| Idea board with votes `idea-board` | screen | 37 | reviewed | `changelog-pages` `feedback-forms` | 4 of 7 | Collect ideas, vote, and say what happens to them |
| Clients with their projects `project-clients` | page | 37 | built | `project-portfolios` | 1 of 1 | Who the work is for and what runs for them |
| Online meeting switch in an event `video-link-on-event` | component | 37 | built | `calendar-helpers` | 1 of 2 | Adds a video link to an event and shows how to join |
| AI meeting time finder `ai-meeting-time-finder` | component | 36 | built | `calendar-helpers` | 1 of 1 | Suggested times with both calendars shown |
| Burndown and burn-up chart `burndown-chart` | component | 36 | built | `sales-targets` | 3 of 5 | Work left or done by day against the end date |
| Passes and class packs `class-packs` | page | 36 | built | `group-bookings` | 1 of 3 | Buy visits ahead and see how many are left |
| Create a board `create-board` | flow | 36 | built | `task-project-creation` | 1 of 3 | Name, columns and who may see it |
| Epic with its tasks `epic-progress` | component | 36 | built | `linked-tasks` | 2 of 2 | A large piece of work with the parts below and how far it is |
| Event type and colour picker `event-colours` | component | 36 | built | `calendar-helpers` | 1 of 2 | Mark an event by kind, such as focus, travel or private |
| Move many dates at once `move-dates` | flow | 36 | built | `reschedule-a-plan` | 4 of 4 | Shift the rest of a plan when one date slips, seeing what changes |
| Book person, room and equipment together `multi-resource-booking` | component | 36 | built | `venue-hire` | 2 of 2 | Offers a time only when all that is needed is free |
| Out of office and focus time `out-of-office-event` | component | 36 | built | `calendar-helpers` | 1 of 2 | Blocks time and turns down invitations with a message |
| Project request form `project-intake` | flow | 36 | built | `work-requests` | 2 of 2 | People ask for work; the team scores it and says yes or no |
| Related and duplicate tasks `related-tasks` | component | 36 | built | `linked-tasks` | 3 of 3 | Link pieces of work and close doubles into one |
| Double booking warning `schedule-conflicts` | component | 36 | built | `calendar-helpers` | 2 of 3 | Shows what a new time clashes with and what else is possible |
| Venue hire request `venue-hire` | flow | 36 | built | `venue-hire` | 4 of 4 | Ask for a hall, room or pitch for an event with set-up and price |
| Who is the booking for `who-is-it-for` | component | 36 | built | `booking-forms` | 1 of 2 | Book for yourself, a child or somebody else |
| Work in progress limit `wip-limit` | component | 36 | reviewed | `kanban` `wip-limit-kanban` | 1 of 3 | A column warns when it holds too much |
| Booking report `booking-figures` | page | 35 | built | `booking-reports` | 3 of 6 | How full the diary is, missed visits and what brings most |
| Search in a calendar `calendar-search` | component | 35 | built | `calendar-parts` | 1 of 2 | Find an event by word, person or place, past or coming |
| Equipment booking `equipment-booking` | flow | 35 | built | `court-and-equipment-booking` | 4 of 4 | Reserve a tool or machine and bring it back |
| Booking for a group `group-booking` | flow | 35 | built | `booking-forms` | 1 of 3 | One person books for many, with names and needs later |
| Risk register `risk-register` | page | 35 | built | `risk-and-compliance` | 3 of 3 | Risks by chance and harm, with what is done about each |
| Save changes back to the template `save-changes-to-template` | component | 35 | built | `saving-changes` | 1 of 4 | After changing one run of a template, asks if the template should change too |
| Daily site log `daily-log` | screen | 34 | built | `job-sheets` | 1 of 4 | People, weather, work and trouble of one day |
| Morning brief `day-summary` | component | 34 | reviewed | `dashboards` | 1 of 3 | Weather, meetings and tasks of today in one glance |
| Effort estimate field `estimate-field` | component | 34 | built | `task-cards` | 1 of 4 | Say how big a task is in points, sizes or hours, and see the total |
| Countdown to an event `event-countdown` | component | 34 | built | `countdowns` | 1 of 3 | Days left to a date that matters |
| Event sales and check-in overview `event-organiser-dashboard` | page | 34 | built | `booking-reports` | 4 of 8 | Tickets sold, money and people inside for the organiser |
| Room chart for hotels `hotel-tape-chart` | screen | 34 | built | `team-schedulers` | 2 of 6 | Rooms down, nights across, stays as bars to drag, with what is free |
| Inspection plan and report `inspection-schedule` | page | 34 | built | `inspections` | 2 of 2 | What was checked, what is due and what was wrong |
| Automatic planning `auto-schedule` | component | 33 | built | `reschedule-a-plan` | 3 of 3 | The computer fills the plan by rules; people correct it |
| Change request `change-request` | flow | 33 | built | `work-requests` | 4 of 4 | A wish outside the plan with its cost and days, to agree or not |
| Fix what an inspection found `corrective-action` | flow | 33 | built | `inspections` | 1 of 4 | A failed check becomes a job with owner, date and proof |
| Next visit prompt `rebook-prompt` | component | 33 | built | `filling-appointment-gaps` | 2 of 2 | Suggests the next appointment while the customer pays |
| Courts by the hour `court-grid` | component | 32 | built | `court-and-equipment-booking` | 3 of 3 | Free hours of courts, lanes or pitches side by side |
| Where the crew is `crew-location-map` | screen | 32 | reviewed | `maps` | 1 of 1 | People or vans on a map with job and state |
| Focus timer `focus-timer` | component | 32 | built | `time-tracking` | 1 of 4 | Work and rest in turns, tied to a task |
| Meeting type template `meeting-type-template` | screen | 32 | built | `meeting-notes` | 1 of 4 | Decides per kind of call what to listen for and which parts the notes will have |
| On my way message `on-my-way` | component | 32 | reviewed | `job-sheets` `status-trackers` | 2 of 2 | Tells the customer who comes and when, from the field |
| Printable calendar `printed-calendar` | page | 32 | built | `printed-documents` | 1 of 3 | A month, week or day laid out for paper |
| Publish a plan `publish-plan` | flow | 32 | built | `rosters` | 1 of 2 | Work on a draft plan, then tell only the people it changes |
| Retrospective board `retrospective-board` | screen | 32 | built | `canvas-editors` | 1 of 4 | A team writes what went well and what to change, then votes |
| Meeting room door screen `room-door-panel` | screen | 32 | built | `seat-maps` | 1 of 2 | Free or taken, until when, and book now |
| Short-notice list for staff `short-notice-list` | screen | 32 | built | `filling-appointment-gaps` | 2 of 2 | Who can come early when a slot opens, best match first |
| Finish a sprint `sprint-close` | flow | 32 | built | `task-lists` | 1 of 3 | Say what was done and where unfinished work goes |
| Date header of a timeline `timeline-date-axis` | component | 32 | built | `gantt` | 1 of 3 | Months, weeks and days above bars that stay while scrolling |
| Venue page `venue-page` | page | 32 | built | `venue-hire` | 1 of 2 | A place with its rooms, size, way there and hire |
| Volunteer shift sign-up `volunteer-sign-up` | component | 32 | built | `group-bookings` | 1 of 3 | Pick a job and hour from those still open |
| Deadlines calendar `year-ahead-deadlines` | page | 32 | reviewed | `task-lists` | 2 of 2 | Filings, renewals and other fixed dates of the year |
| Homework planner `homework-planner` | screen | 31 | reviewed | `course-home-pages` `education-screen` | 2 of 2 | Work due by day and subject, with handing in |
| Merge or split log entries `merge-or-split-log-entries` | component | 31 | built | `time-tracking` | 1 of 4 | Joins two records of one activity, or cuts one into parts |
| Parts and hours used on a job `parts-used` | component | 31 | built | `job-sheets` | 1 of 2 | Add materials and time to a job from the van |
| Two by two grid `two-axis-grid` | component | 31 | built | `prioritise-ideas` | 3 of 3 | Place items by two measures to decide what comes first |
| Away days in planning `away-calendar-overlay` | component | 30 | built | `team-schedulers` | 1 of 2 | Shows leave and holidays while work is given out |
| Close or archive a project `close-project` | flow | 30 | built | `project-settings` | 1 of 3 | End a project, deal with open work and keep what was learned |
| Many homes in one calendar `multi-property-calendar` | screen | 30 | built | `holiday-rental-hosting` | 1 of 3 | All holiday homes by day with bookings and price |
| Pass an approval to someone else `pass-on-approval` | component | 30 | built | `approvals` | 1 of 4 | This is not mine to decide: hand it on, or ask another opinion first |
| Priority score table `priority-score` | component | 30 | built | `prioritise-ideas` | 2 of 2 | Rank ideas by reach, effect, certainty and effort |
| Procedure checklist `procedure-checklist` | component | 30 | built | `inspections` | 1 of 1 | Step through a procedure and tick |
| Hire calendar by item `rental-stock-calendar` | screen | 30 | built | `court-and-equipment-booking` | 3 of 3 | How many of each item are free on each day |
| Gantt with people or machines `resource-gantt` | component | 30 | built | `gantt` | 1 of 2 | Bars by the person or machine that does them, with load below |
| Apply a new rule to what is already there `run-rule-on-existing` | component | 30 | built | `automation-runs` | 1 of 4 | After making a rule, asks if older items should be sorted by it too |
| Photo report from site `site-photo-report` | flow | 30 | built | `inspections` | 1 of 6 | Pictures with notes, place and time turned into a report |
| Too much work warning `team-load-warning` | component | 30 | built | `team-schedulers` | 1 of 3 | Says while planning that a person or day is over the limit |
| Code changes on a task `code-links` | component | 29 | built | `linked-tasks` | 1 of 1 | Branches, changes and builds tied to a task |
| Hours left on a retainer `hours-bank` | component | 29 | built | `hours-reports` | 1 of 3 | Bought hours used and left this period |
| Production schedule `production-schedule` | screen | 29 | built | `team-schedulers` | 1 of 5 | Jobs as bars on machines, moved by dragging |
| Rates and rooms to sell by day `rate-calendar` | screen | 29 | built | `holiday-rental-hosting` | 1 of 3 | Change prices and open rooms for many days and sales channels |
| Action needed from another team `action-needed-from-another-team` | component | 28 | built | `linked-tasks` | 1 of 2 | Ask a team for one thing on a task without handing it over or changing its state; they mark it done |
| Alarm list and editor `alarm-clock` | screen | 28 | reviewed | `date-time-fields-on-home` | 0 of 5 | Alarms with days, sound and on or off |
| BPMN diagram `bpmn-diagram` | component | 28 | built | `diagram-editors` | 1 of 3 | A process drawn in the standard notation |
| Entries colleagues still have to fill in `colleagues-entries-missing` | screen | 28 | built | `form-responses` | 1 of 3 | Lists registers or forms not opened or half done, by person, with one reminder to all ticked |
| Critical path `critical-path` | component | 28 | built | `gantt` | 1 of 2 | Marks the tasks that move the end date if they slip |
| Client access to a project `guest-project-access` | flow | 28 | reviewed | `client-portal-pages` | 2 of 2 | Let a client see some of a project, and know what they see |
| Appointment with a public office `official-appointment` | flow | 28 | built | `slot-pickers` | 1 of 3 | Service, office, time and the papers to bring |
| My conference plan `personal-programme` | component | 28 | reviewed | `event-pages` | 2 of 2 | Talks I starred, with clashes and the walk between rooms |
| Public holidays list `public-holidays-list` | page | 28 | built | `workspace-defaults` | 2 of 2 | Days off in the year |
| Service contract with visits `repeating-jobs-contract` | screen | 28 | built | `contracts` | 1 of 2 | Agreed visits over the year, which are planned, done or late |
| Travel time for an event `travel-time-for-an-event` | component | 28 | built | `event-editors` | 1 of 2 | Works out the way to an event, blocks that time in the calendar and says when to leave |
| Pool car booking `vehicle-booking` | flow | 28 | built | `court-and-equipment-booking` | 1 of 3 | Choose time and vehicle, unlock it and hand it back |
| Velocity chart `velocity-chart` | component | 28 | built | `sales-targets` | 1 of 4 | Planned against finished work in the last periods |
| Approve from an e-mail `approve-from-an-e-mail` | component | 27 | reviewed | `transactional-emails` | 1 of 1 | Approves or refuses from inside the mail |
| Event organiser page `event-organiser-page` | page | 27 | built | `event-discovery-pages` | 1 of 2 | One host with coming and past events, to follow |
| Fixture list `fixture-list` | component | 27 | built | `sports-fixtures` | 3 of 5 | Games by date with teams, place and result |
| Go or no-go review `go-no-go` | screen | 27 | built | `release-planning` | 3 of 4 | All checks must be yes before the next stage starts |
| Turn a message into a task `message-to-task` | flow | 27 | built | `task-project-creation` | 1 of 2 | An e-mail, chat line or comment becomes a task with a link back |
| Online programme `online-programme` | page | 27 | reviewed | `course-home-pages` | 1 of 5 | Steps over some weeks, opened day by day, with others |
| Parking space booking `parking-booking` | flow | 27 | built | `parking-and-charging` | 1 of 2 | Reserve a space by time and number plate |
| Personal goal `personal-goal` | component | 27 | built | `day-and-week-planning` | 2 of 4 | Set an aim, see progress and lower it without shame |
| Baseline compare `plan-baseline` | component | 27 | built | `gantt` | 1 of 3 | The first plan behind the present one, to see what moved |
| Schedule an accepted job `quote-to-schedule` | flow | 27 | built | `team-schedulers` | 1 of 1 | An accepted quote becomes a job with people and days |
| Responsibility chart `raci-chart` | component | 27 | built | `project-responsibilities` | 2 of 3 | Who does, decides, advises and hears, by task |
| Risks, issues and decisions log `raid-log` | screen | 27 | built | `project-responsibilities` | 2 of 2 | One place for what may go wrong, what did, and what was decided |
| Request board for a service team `request-tracker` | screen | 27 | reviewed | `kanban` | 1 of 2 | Requests from asked to delivered, seen by both sides |
| Order in which rules apply `rule-priority` | element | 27 | built | `rule-builders` | 1 of 3 | Decide which rule goes first when several fit at once |
| Save the date `save-the-date` | page | 27 | built | `event-pages` | 1 of 2 | Early notice of a date before the real invitation |
| Several services in one visit `several-services-in-one-visit` | flow | 27 | built | `treatment-bookings` | 2 of 2 | Treatments one after another with people |
| Visit packs and credits `visit-packs-and-credits` | component | 27 | built | `treatment-bookings` | 4 of 4 | Prepaid visits, what is left and until when |
| Work breakdown structure `work-breakdown` | component | 27 | built | `project-responsibilities` | 2 of 2 | Splits a project into parts, down to tasks |
| Hold an appointment aside `appointment-pinboard` | component | 26 | built | `calendar-parts` | 1 of 2 | Park an appointment while you look for a new time in another week |
| Construction schedule `construction-schedule` | screen | 26 | built | `gantt` | 1 of 2 | Linked activities with critical path, baseline and trades |
| Copy to several places `copy-to-several-places` | element | 26 | built | `task-project-creation` | 1 of 1 | While making something, tick other classes, projects or lists that should get a copy too |
| Day bar `day-bar` | component | 26 | built | `day-and-week-planning` | 2 of 4 | The whole day as one bar to look over or drag through |
| Family calendar `family-calendar` | screen | 26 | reviewed | `calendars-on-home` | 0 of 3 | The whole household's week with a colour per person |
| Idle time question `idle-time-prompt` | component | 26 | reviewed | `time-tracking` | 1 of 1 | Asks what to do with minutes when nobody was working |
| Check in at a place `place-check-in` | component | 26 | built | `time-tracking` | 1 of 2 | Record that you are somewhere, with time and place |
| Planning poker `planning-poker` | component | 26 | built | `release-planning` | 3 of 5 | Everybody guesses size with hidden cards shown together |
| Release timeline `release-timeline` | component | 26 | built | `release-planning` | 2 of 3 | Versions as bars with what is in each |
| Table seating plan `seating-plan` | component | 26 | built | `group-bookings` | 2 of 3 | Place guests at tables with who should or should not sit together |
| Second time zone beside the hours `second-time-zone-column` | component | 26 | built | `calendar-parts` | 1 of 3 | Shows the hours of another place next to your own in a day or week |
| Deputy for my tasks while away `task-deputy-while-away` | flow | 26 | built | `task-lists` | 1 of 4 | New and open tasks go to a colleague between two dates, in a list of their own |
| Who can play `team-availability` | component | 26 | built | `sports-fixtures` | 3 of 3 | Yes, no or maybe for each game, with a count |
| Import a calendar file `calendar-import` | flow | 25 | built | `calendar-parts` | 1 of 3 | Bring events from a file or another app and check doubles |
| Garage job board `garage-job-board` | screen | 25 | reviewed | `kanban` | 1 of 2 | Cars as cards from drop-off to ready |
| Days left to a legal deadline `legal-deadline` | component | 25 | built | `countdowns` | 1 of 2 | Counts working days to a date set by law, with pauses |
| Open home times `open-house-times` | component | 25 | built | `listing-detail-pages` | 1 of 3 | Viewing times with sign-in and add to calendar |
| Packing list `packing-list` | component | 25 | built | `task-lists` | 1 of 7 | What to take, ticked off by group |
| Swipe to decide `swipe-review` | component | 25 | reviewed | `triage-queues` | 1 of 2 | Judge items one by one with a swipe and undo |
| User story map `user-story-map` | screen | 25 | built | `release-planning` | 1 of 1 | Steps of a user across, wishes below, cut into releases |
| Shared facility booking `amenity-booking` | screen | 24 | built | `court-and-equipment-booking` | 1 of 2 | Residents reserve the gym, lift or party room |
| Booking for two or a group `booking-for-two-or-a-group` | flow | 24 | built | `treatment-bookings` | 2 of 2 | Same time for several people |
| Book an official inspection `building-inspection-booking` | flow | 24 | built | `inspections` | 1 of 3 | Permit, kind of check, day, and the result later |
| Call noticed, record it? `call-detected-prompt` | component | 24 | built | `call-recordings` | 1 of 3 | Asks to start recording or notes when a call app starts, and can ignore some apps |
| Cycle time chart `cycle-time-chart` | component | 24 | built | `pattern-charts` | 1 of 4 | How many days items take, and which take too long |
| Dock and gate schedule `dock-schedule` | screen | 24 | reviewed | `logistics-screen` | 1 of 3 | Trucks by door or gate and hour |
| Medicine schedule `dose-schedule` | component | 24 | built | `medicines-and-interactions` | 1 of 4 | Set days, times, cycles or as needed for a medicine |
| Exhibitor list and stand map `exhibitor-map` | screen | 24 | built | `trade-fair-guides` | 4 of 4 | Find a stand at a fair and plan a round |
| Extras for an appointment `extras-for-an-appointment` | component | 24 | built | `booking-extras` | 1 of 1 | Small add-ons with minutes and price |
| Festival line-up by stage `festival-timetable` | component | 24 | built | `event-page-designs` | 1 of 3 | Stages side by side by the hour, with my picks |
| Hill chart `hill-chart` | component | 24 | built | `gantt` | 1 of 1 | Shows if work is still being figured out or being finished |
| Join a call from a page `meeting-embed` | component | 24 | built | `call-set-up` | 1 of 2 | Name and join a video meeting without leaving the site |
| Renumber records `renumber-records` | component | 24 | built | `bulk-actions` | 1 of 2 | Gives a list new running numbers from a chosen start |
| Ask for people `resource-request` | flow | 24 | built | `team-schedulers` | 1 of 2 | A project asks for a role and weeks; somebody gives a person |
| Review stages set-up `review-stages-set-up` | screen | 24 | built | `approvals` | 1 of 3 | Line up rounds of review, each with own reviewers and either a vote, a score form or no review |
| Pick your spot in the room `spot-map` | component | 24 | reviewed | `slot-pickers` | 1 of 2 | Room plan with free bikes, mats or machines |
| Tables across the evening `table-timeline` | component | 24 | built | `guest-check-in` | 1 of 3 | Tables as rows and parties as bars, to avoid gaps and doubles |
| Missing hours reminder `time-gap-reminder` | component | 24 | reviewed | `calendars` | 1 of 2 | Says which days have no hours and fills them in |
| Tutor finder and lesson booking `tutor-finder-and-lesson-booking` | flow | 24 | built | `directory-pages` | 1 of 1 | Compare tutors and take a trial lesson |
| Work stage path `value-stream` | component | 24 | reviewed | `timelines` | 1 of 2 | Stages with the time spent in each |
| Weekly review `weekly-review` | flow | 24 | built | `day-and-week-planning` | 3 of 5 | Goes through open lists step by step to clean up and plan |
| Cumulative flow chart `cumulative-flow` | component | 23 | built | `turnaround-reports` | 1 of 4 | Work by state over time, to see where it piles up |
| Interval timer `interval-timer` | screen | 23 | built | `timers-and-stopwatches` | 5 of 6 | Work and rest rounds with colour and sound |
| Parent evening booking `parent-evening` | flow | 23 | built | `slot-pickers` | 1 of 2 | Slots with each teacher without clashes |
| Compare plans `plan-scenarios` | component | 23 | built | `reschedule-a-plan` | 1 of 3 | Try another plan without touching the real one |
| Proposal from idea to decision `proposal-lifecycle` | flow | 23 | built | `approvals` | 1 of 2 | A numbered draft is discussed in the open, then a named person accepts, defers or rejects it |
| Schedule builder for events `session-planner` | screen | 23 | built | `event-programme-planning` | 2 of 2 | Drag talks into rooms and times and see clashes |
| Stopwatch `stopwatch` | component | 23 | built | `timers-and-stopwatches` | 3 of 3 | Counts up, with laps |
| Session template with overbooking `clinic-session-template` | component | 22 | built | `working-hours` | 1 of 2 | Sets which slots open when, for which visit type, and how many extra |
| One-to-one meetings at an event `event-meeting-slots` | flow | 22 | built | `event-programme-planning` | 2 of 2 | Ask people for a meeting, get a slot and a table |
| Group activity organiser `group-activity` | screen | 22 | built | `meet-up-planning` | 2 of 2 | Time, meeting place, route and who joins |
| Meet-up organiser `meet-up-organiser` | screen | 22 | built | `meet-up-planning` | 3 of 3 | Agree on plan, place and who comes |
| My finished work `personal-productivity` | component | 22 | built | `day-and-week-planning` | 1 of 2 | What I got done by day or week |
| Run of show `run-of-show` | screen | 22 | built | `event-programme-planning` | 3 of 5 | Cues by the minute with who does what and how far over time |
| Shift the times of many records `shift-record-times` | component | 22 | built | `bulk-actions` | 1 of 5 | Corrects a wrong clock by moving many records by the same amount |
| Speaker page `speaker-page` | page | 22 | built | `content-sections` | 1 of 2 | One speaker with their talks and times |
| Staffing plan by position `staffing-plan-board` | screen | 22 | built | `hiring` | 1 of 2 | Positions with how many are needed; place applicants and returning staff, and see what is still open |
| Cleaning between guests `turnover-cleaning` | screen | 22 | built | `holiday-rental-hosting` `inspections` | 2 of 2 | Homes to clean today with times, list and photos |
| Volunteer opportunity finder `volunteer-finder` | screen | 22 | built | `ways-to-give` | 1 of 3 | Find tasks by cause, place and time |
| Lone worker check-in `lone-worker-check` | component | 21 | built | `visit-check-in` | 1 of 4 | Say you are safe, or an alarm goes |
| Look-ahead and weekly work plan `lookahead-plan` | screen | 21 | built | `gantt` | 1 of 3 | The next weeks by crew, what is in the way, and how much was kept |
| Public meeting page `public-meeting-page` | page | 21 | built | `council-websites` | 1 of 4 | Agenda, papers, place and minutes of a council meeting |
| Event and wedding planner `wedding-planner` | screen | 21 | built | `group-bookings` | 1 of 2 | Tasks by months left, with budget, guests and suppliers |
| Embedded board or task `board-embed` | section | 20 | built | `standalone-web-apps` | 1 of 3 | Shows a board or one task inside another page |
| Crew builder `crew-builder` | component | 20 | built | `team-schedulers` | 1 of 2 | Put people, vehicles, a phone number and an area together as one crew that jobs can be given to |
| Parenting time schedule `parenting-schedule` | screen | 20 | built | `calendar-sharing` | 1 of 4 | Which parent has the child on which nights, with holidays, swaps and the share of time |
| Pet sitter booking `pet-sitter-booking` | flow | 20 | built | `freelance-hiring` | 1 of 1 | Dates, pet facts and a first meeting |
| Kitchen prep list `prep-list` | screen | 20 | built | `production-orders` | 1 of 1 | What to prepare by station, from what is there and needed |
| Booking inside a processing gap `processing-gap` | component | 20 | built | `filling-appointment-gaps` | 1 of 2 | Uses the waiting time in one job to fit in another customer |
| Research project and supervisor finder `research-project-finder` | page | 20 | built | `course-catalogues` | 1 of 4 | Find an open research project by field, supervisor and funding |
| Hotel activity booking `resort-activity-booking` | screen | 20 | built | `hotel-housekeeping-and-guests` | 1 of 2 | Guests book spa, tours and tables and charge the room |
| Volunteer rota `serving-rota` | screen | 20 | built | `rosters` | 1 of 2 | Teams by week that people accept or decline |
| School timetable builder `timetable-builder` | screen | 20 | built | `rosters` | 2 of 2 | Place teachers, rooms and groups with clash marks |
| Create a habit `create-habit` | flow | 19 | built | `habit-and-fitness-trackers` | 1 of 2 | Name, how often, when and why |
| Earned value chart `earned-value` | component | 19 | built | `job-costing` | 1 of 2 | Planned, earned and spent as three lines |
| Earnings calendar `earnings-calendar` | component | 19 | built | `bank-overview-pages` | 1 of 5 | Company results by day, before or after trading |
| Home maintenance planner `home-maintenance` | screen | 19 | built | `home-and-plant-care` | 2 of 2 | House jobs by season with when they were last done |
| Plant care plan `plant-care` | screen | 19 | built | `home-and-plant-care` | 4 of 4 | Which plant or lawn needs what this week |
| Questions and documents for approval on a build `rfi-log` | screen | 19 | built | `approvals` | 1 of 2 | Who must answer what by when, with drawings |
| Support plan card `support-plan-card` | component | 19 | reviewed | `health-record-pages` | 1 of 2 | One goal of a plan with steps and who helps |
| Who brings what `bring-list` | component | 18 | built | `meet-up-planning` | 1 of 3 | People claim things to bring |
| Crew call sheet `crew-call-sheet` | screen | 18 | built | `event-programme-planning` | 1 of 3 | Who works where, from when, and who to call |
| Economic calendar `economic-calendar` | component | 18 | built | `stock-tickers` | 1 of 2 | Figures due today with forecast, last and real value |
| Free slots at a lower price `free-slots-at-a-lower-price` | flow | 18 | built | `filling-appointment-gaps` | 1 of 1 | Fill empty hours with last-minute prices |
| Function room diary `function-diary` | screen | 18 | built | `venue-hire` | 1 of 2 | Event rooms by hour, held or firm |
| Random group maker `group-maker` | component | 18 | built | `group-bookings` `classroom-tools` | 3 of 5 | Splits people into groups or picks one |
| Project network diagram `pert-chart` | component | 18 | built | `gantt` | 1 of 4 | Tasks as linked boxes with slack |
| Planting calendar `planting-calendar` | component | 18 | built | `home-and-plant-care` | 1 of 3 | When to sow, plant and pick in your climate |
| Portfolio bubble chart `portfolio-bubble` | component | 18 | built | `project-portfolios` | 1 of 1 | Projects by value, risk and cost |
| Review batches `review-batches` | screen | 18 | built | `triage-queues` | 1 of 1 | Sets of documents given to reviewers with progress |
| Move a guest to another room `room-move` | flow | 18 | built | `hotel-housekeeping-and-guests` | 1 of 3 | Change or swap rooms during a stay, with price, keys and cleaning set right |
| Waiter sections `server-sections` | component | 18 | built | `till-and-table` | 1 of 2 | Which waiter has which tables, with even load |
| Watched folder `watched-folder` | component | 18 | built | `imports-exports` | 1 of 3 | Take in every new file that lands in a folder, by set rules |
| Birthdays and gift ideas `birthday-reminders` | screen | 17 | built | `reminders` | 1 of 2 | Who is next and what to give |
| Challenge with friends `friends-challenge` | screen | 17 | built | `workout-plans` | 1 of 3 | A shared goal with days left and ranks |
| Lab worklist `lab-worklist` | screen | 17 | built | `triage-queues` | 1 of 1 | Tests due by bench, rush first |
| Routine player `routine-player` | screen | 17 | built | `apps-for-young-children` | 3 of 3 | Leads through a chain of steps with time for each |
| Shot and asset tracker `shot-tracker` | screen | 17 | built | `storyboards-and-shot-lists` | 1 of 2 | Scenes or assets by stage with people and pictures |
| Strategy map `strategy-map` | screen | 17 | built | `goals-pages` | 1 of 4 | Goals linked by cause across money, customers, process and people |
| Bakery production sheet `bake-plan` | screen | 15 | mapped |  | 0 of 2 | Doughs, trays and oven times for the night |
| Run a tool on many inputs `batch-run-table` | component | 15 | mapped |  | 0 of 2 | A table with one row per run: inputs, settings and output, filled down and started together |
| Bed grid for shared rooms `bed-map` | component | 15 | mapped |  | 0 of 2 | Who sleeps in which bed on which night |
| Playing time and substitutions `playing-time-tracker` | screen | 15 | mapped |  | 0 of 5 | Who is on, how long each has played, and who goes on next |
| Benefits tracker `benefits-tracker` | screen | 14 | mapped |  | 0 of 1 | What a programme promised and what came of it |
| Lock a booking in place `booking-lock` | element | 14 | mapped |  | 0 of 3 | Pins time, person or both so that automatic planning will not move it |
| Gate planning chart `gate-plan` | screen | 14 | mapped |  | 0 of 1 | Airport gates by time with flights as bars |
| Help calendar for a family `help-calendar-for-a-family` | screen | 14 | mapped |  | 0 of 3 | Friends take days for meals, lifts or visits after a birth, illness or loss |
| Jet lag plan `jet-lag-plan` | screen | 14 | mapped |  | 0 of 3 | When to seek light, avoid it, sleep and drink coffee before and after a flight |
| Location scouting `location-scouting` | screen | 14 | mapped |  | 0 of 2 | Places with photos, sun, noise, power, price and permit, compared for a scene |
| Who is needed in each part of a visit `provider-time-bar` | component | 14 | mapped |  | 0 of 1 | Marks which minutes need the dentist and which the assistant, so visits can overlap |
| Reward chart `reward-chart` | component | 14 | mapped |  | 0 of 4 | Stickers that lead to a prize for a child |
| Finished everything moment `task-completion-moment` (for show) | component | 14 | mapped |  | 0 of 2 | A small celebration when the list is empty |
| Tour schedule `tour-schedule` | screen | 14 | mapped |  | 0 of 2 | Cities, travel, load-in and hotel for a tour |
| School run and carpool `carpool-rota` | screen | 13 | mapped |  | 0 of 2 | Who drives which day and who is in which car |
| Exam room plan `exam-room-plan` | screen | 13 | mapped |  | 0 of 3 | Rooms, seats and watchers for each exam |
| Handwritten planner `handwritten-planner` | screen | 13 | mapped |  | 0 of 2 | Plan with a pen over a real calendar |
| Pool lane plan `lane-plan` | component | 13 | mapped |  | 0 of 1 | Which lanes are for whom at which hour |
| Meter reading round `meter-round` | screen | 13 | mapped |  | 0 of 1 | Next meter, photo, reading, or no access |
| Nail and hair design picker `nail-and-hair-design-picker` | component | 13 | mapped |  | 0 of 0 | Show what you want before the visit |
| Offer a job down a list `offer-down-the-list` | flow | 13 | mapped |  | 0 of 3 | Ask the best person first; if there is no yes in time, the next one is asked |
| Review and render calendar `review-calendar` | screen | 13 | mapped |  | 0 of 1 | When cuts, shots and reviews are due |
| Secret Santa draw `secret-santa-draw` | flow | 13 | mapped |  | 0 of 3 | Draws who gives to whom, keeps it secret and shows wishes and the price limit |
| Study sampling schedule `study-schedule` | screen | 13 | mapped |  | 0 of 2 | Which group or sample is due for what on which day |
| Aircraft turnaround timeline `turnaround-timeline` | component | 13 | mapped |  | 0 of 1 | Fuel, bags, cleaning and boarding against the target |
| Berth plan `berth-plan` | screen | 12 | mapped |  | 0 of 1 | Ships as blocks over quay length and time |
| Backward baking schedule `dough-timeline` | component | 12 | mapped |  | 0 of 2 | From when it must be ready, back to mixing, rising and folding times with reminders |
| Aircraft and instructor booking `flying-club-schedule` | screen | 12 | mapped |  | 0 of 1 | Planes and teachers by hour, both needed for a lesson |
| Investigation task board `investigation-tasks` | screen | 12 | mapped |  | 0 of 1 | Leads, actions and who has them |
| Planned against done training `planned-against-done-training` | component | 12 | mapped |  | 0 of 3 | Each day of a training calendar coloured by how closely the plan was followed |
| Practice plan `practice-plan` | screen | 12 | mapped |  | 0 of 2 | Drills by minutes with drawings for a coach |
| Roadworks calendar `roadworks-calendar` | screen | 12 | mapped |  | 0 of 2 | Street closures by date and where they clash |
| Wake-up window `smart-alarm` | component | 12 | mapped |  | 0 of 1 | Wakes in light sleep within a range |
| Contact attempts per address `contact-attempts-log` | component | 11 | mapped |  | 0 of 2 | Tries by day and hour with result codes, and when to try next |
| Schedule by place and time `location-based-schedule` | component | 11 | mapped |  | 0 of 3 | Crews as slanted lines through floors, to see clashes |
| Submissions tracker for writers `writing-submissions-tracker` | screen | 11 | mapped |  | 0 of 2 | Which text is with which magazine or agent, how long, and the answers |
| Round robin with changing partners `changing-partners-round-robin` | screen | 10 | mapped |  | 0 of 3 | Everybody plays with everybody; points count per person, not per team |
| Classroom jobs chart `classroom-jobs-chart` | component | 10 | mapped |  | 0 of 2 | Who does which small job this week, moved on with one press |
| Crane plan `crane-plan` | component | 10 | mapped |  | 0 of 1 | Which crane works which bay and when |
| Job rotation in a shift `job-rotation-board` | component | 10 | mapped |  | 0 of 2 | Who moves to which station each hour so that no one does heavy work too long |
| Prison visit booking `prison-visit` | flow | 10 | mapped |  | 0 of 1 | Who comes, their papers, a slot and the rules |
| Postpone or replay a match `reschedule-fixture` | flow | 10 | mapped |  | 0 of 3 | New date, forfeit or replay for a game, with both clubs and the table informed |
| Safety plan for an outing `safety-plan` | screen | 10 | mapped |  | 0 of 1 | Place, contacts, rights and route for a risky day |
| Sky and launch events `sky-events` | screen | 10 | mapped |  | 0 of 2 | Eclipses, meteors and launches seen from here |
| Learner driving hours `supervised-driving-hours` | screen | 10 | mapped |  | 0 of 3 | Logs practice trips by day, night and weather, signed by the person beside you |
| Feast days calendar `church-calendar` | component | 9 | mapped |  | 0 of 2 | Season, colour and readings by day |
| Mission activity timeline `mission-timeline` | component | 9 | mapped |  | 0 of 1 | Tasks on lanes with limits and a now line |
| Moon phase calendar `moon-phases` | component | 9 | mapped |  | 0 of 2 | The shape of the moon by day |
| Next on court `open-play-court-queue` | screen | 9 | mapped |  | 0 of 3 | Paddles in a line: who plays next on which court, winners stay or all leave |
| Ball by ball scorer `ball-by-ball-scorer` | screen | 8 | mapped |  | 0 of 3 | Big keys for runs, extras and wickets, with the over, strike and target kept right |
| Season with main and minor races `season-race-calendar` | screen | 8 | mapped |  | 0 of 2 | Races marked by importance, with weeks to go and training phases built around them |
| Station rotation board `station-rotation` | component | 8 | mapped |  | 0 of 2 | Which group is at which table now, and where it goes when time is up |
| Aid station and crew plan `aid-station-plan` | screen | 7 | mapped |  | 0 of 3 | Arrival guess, closing time and what the helpers bring at each point of a long race |
| Handwashing timer `handwashing-timer` | component | 7 | mapped |  | 0 of 2 | Twenty seconds that start by themselves |
| Settling plan for a baby `settling-wait-timer` | screen | 6 | mapped |  | 0 of 0 | Growing waits before you go in, per night, with what happened |
| Breath-hold table `breath-hold-table` | screen | 5 | mapped |  | 0 of 2 | Rounds of holding and breathing, worked out from your best time |
| Boat crew by seat `crew-seat-line-up` | component | 5 | mapped |  | 0 of 0 | Puts rowers in seats by side and weight, and shows the balance |
| Jump aircraft loads `jump-aircraft-loads` | screen | 4 | mapped |  | 0 of 2 | Puts skydivers on the next flights with height, group and time to take-off |
| Play call wristband `wristband-play-card` | component | 4 | mapped |  | 0 of 0 | Numbered plays in a tiny grid that fits a sleeve and a coach sheet |
