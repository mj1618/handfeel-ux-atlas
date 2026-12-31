# Status: ai-developer

Generated from `map/ai-developer.json` and the files. Mapped: we know it exists. Built: it is live here. Reviewed: agents tested it. Back to [all areas](../status.md).

| Piece | Kind | Usefulness | Status | Where | Ways built | What it is for |
|---|---|---|---|---|---|---|
| AI prompt box `prompt-boxes` | component | 73 | reviewed | `prompt-boxes` | 5 of 7 | Write a request to an AI, add what it needs, and send it |
| AI answer `ai-answers` | component | 69 | reviewed | `ai-answers` | 5 of 6 | Read what an AI replied, judge how far to trust it, and use it |
| AI chat page `ai-assistant-pages` | page | 65 | reviewed | `ai-assistant-pages` `ai-screen` | 5 of 5 | A whole page for talking with an AI, with earlier chats close by |
| AI writing help `writing-help` | component | 62 | reviewed | `writing-help` | 4 of 5 | Help with words right where someone types, without taking over |
| Citations and sources in an AI answer `citations` | component | 61 | reviewed | `ai-answers` | 1 of 8 | Open the exact place a claim came from |
| AI side panel `assistant-side-panel` | component | 60 | reviewed | `ai-assistant-pages` | 1 of 3 | Ask an assistant beside the work, about the thing that is open |
| Prompt suggestions `prompt-suggestions` | component | 59 | reviewed | `prompt-boxes` | 1 of 5 | Show what can be asked, so nobody faces an empty box |
| AI agent progress `agent-work` | component | 58 | built | `agent-work` | 2 of 5 | Follow what an agent has done, is doing and will do next |
| Approve an AI action `ai-permissions` | component | 58 | reviewed | `ai-permissions` | 7 of 8 | See what an AI wants to do and say yes or no before it happens |
| Files and context in a prompt `prompt-attachments` | component | 58 | reviewed | `prompt-boxes` | 2 of 4 | Give the AI files, pictures or pages, and see what it was given |
| Streaming answer `streaming-answer` | component | 58 | reviewed | `ai-answers` | 1 of 3 | Show an answer while it is still being written |
| Stop or redirect a running answer `stop-or-steer-answer` | element | 57 | reviewed | `prompt-boxes` | 2 of 2 | End or change an answer without losing what is there |
| Write with AI button `write-with-ai-button` | element | 56 | reviewed | `writing-help` | 1 of 2 | Fill a field with a draft to use, change or throw away |
| AI rewrite menu for selected text `ai-rewrite-menu` | component | 55 | reviewed | `writing-help` `versions-suggestions` | 2 of 3 | Make marked words shorter, clearer or friendlier |
| AI summary `ai-summary` | component | 55 | built | `ai-summaries` | 6 of 6 | Get the point of something long, and check it against the original |
| AI assistant builder `assistant-setup` | screen | 55 | built | `assistant-setup` `ai-screen` | 4 of 4 | Set up an assistant: its job, sources, tools and rules |
| AI thinking indicator `thinking-indicator` | component | 55 | built | `ai-answers` | 2 of 3 | Show that the AI is at work before the first word comes |
| AI answer in search `ai-search-answer` | component | 54 | reviewed | `search-results-pages` | 2 of 3 | A written answer over the results, with the results still there |
| Actions under an AI answer `answer-actions` | component | 53 | reviewed | `ai-answers` | 1 of 2 | Copy, retry, share or save an answer from one small row |
| AI chat history `chat-history-list` | component | 53 | reviewed | `ai-assistant-pages` | 2 of 3 | Find an earlier talk with an AI and carry on |
| AI start screen `assistant-start-screen` | screen | 52 | reviewed | `ai-assistant-pages` | 1 of 3 | First view of an assistant: greeting, box and good ideas |
| Feedback on an AI answer `answer-feedback` | component | 51 | built | `ai-answers` | 2 of 3 | Say if an answer was good, and why not |
| Artifact panel `artifact-panel` | layout | 51 | reviewed | `ai-assistant-pages` `ai-screen` | 1 of 3 | Keep the thing the AI makes beside the talk about it |
| AI label `ai-content-label` | element | 50 | built | `ai-answers` | 2 of 4 | Say that a text, picture or decision was made by a machine |
| Review of AI changes `ai-edit-review` | component | 50 | reviewed | `versions-suggestions` `writing-help` | 2 of 4 | Accept or refuse each change an AI made |
| AI field suggestions `ai-field-suggestions` | component | 50 | reviewed | `writing-help` `paste-to-fill` | 2 of 2 | Values an AI put into a form, each to accept or correct |
| AI draft of a message `ai-message-draft` | component | 50 | reviewed | `message-composers` | 1 of 3 | Start a reply or post from a draft and stay its author |
| Follow-up suggestions `follow-up-suggestions` | component | 50 | built | `ai-answers` | 2 of 3 | Offer the likely next questions |
| AI model picker `model-pickers` | component | 50 | built | `prompt-boxes` | 2 of 4 | Choose the model that is good, fast or cheap enough |
| AI plan preview `agent-plan` | component | 49 | reviewed | `agent-work` `plan-approval-prompt` | 1 of 4 | Agree on the steps before an agent starts |
| AI memory manager `ai-memories` | screen | 49 | built | `ai-settings` | 2 of 5 | See, correct or delete what an AI keeps |
| Clarifying questions from an AI `clarifying-questions` | component | 49 | reviewed | `prompt-boxes` `ripening-question-tray` `ask-or-guess-line` | 1 of 3 | Let the AI ask what is missing before it goes on |
| AI disclaimer `ai-disclaimer` | element | 48 | built | `ai-notices` | 1 of 3 | Say that answers can be wrong and what to check |
| AI error message `ai-error-message` | component | 48 | built | `ai-notices` | 2 of 3 | Say why an answer failed or is slow, and how to go on |
| AI insight card `ai-insight-card` | component | 48 | built | `attention-insights` | 0 of 2 | A short finding from someone's own data, with the numbers behind it |
| AI suggestion card `ai-suggestion-card` | component | 48 | reviewed | `attention-insights` | 2 of 3 | One proposed change or value with its reason, to take or leave |
| AI column in a table `ai-table-column` | component | 48 | reviewed | `ai-assistant-pages` `fill-by-example-column` | 2 of 2 | Run one question on every row and check the odd ones |
| Ask your data `ask-your-data` | component | 48 | reviewed | `report-builders` | 3 of 5 | Type a question in plain words and get a chart or figure |
| Ghost text completion `ghost-text` | component | 48 | reviewed | `writing-help` | 1 of 3 | Offer the rest of the sentence or line in grey, taken with one key |
| Tool call card `tool-call-card` | component | 48 | built | `agent-work` | 1 of 4 | Show which tool the AI used, with what, and what came back |
| Agent task list `agent-task-list` | screen | 47 | built | `agent-work` `ai-screen` | 3 of 4 | All agent jobs in one place, those that need someone first |
| AI projects `ai-projects` | screen | 46 | reviewed | `ai-assistant-pages` | 1 of 1 | Group chats that share files and instructions |
| Ask about a document `ask-about-documents` | screen | 46 | reviewed | `ai-screen` `ai-answers` | 2 of 4 | Ask questions of a file or a set of files and see the passage |
| Ask about something selected `ask-about-selection` | component | 46 | reviewed | `ai-answers` | 1 of 3 | Mark words, a row or part of a picture and ask about just that |
| Code block `code-blocks` | component | 46 | built | `code-blocks` | 5 of 7 | Read and copy code without mistakes |
| Code diff `code-diff` | component | 46 | built | `code-blocks` | 1 of 5 | See which lines were added, changed or removed |
| Code tabs by language `code-language-tabs` | component | 46 | built | `code-blocks` | 1 of 3 | Same example in the language or tool of the reader |
| Context picker for a prompt `context-picker` | component | 46 | reviewed | `prompt-boxes` | 2 of 4 | Choose which records, files or pages the AI may look at |
| Developer documentation `developer-docs` | page | 46 | reviewed | `docs-pages` | 3 of 3 | Guides that take a developer from start to finished |
| Feature flags `feature-flags` | page | 46 | built | `experiments-rollouts` | 3 of 6 | Turn a function on for some people first |
| Try again and step between versions `regenerate-versions` | component | 46 | reviewed | `ai-answers` | 2 of 4 | Get another answer and compare |
| Knowledge sources for an AI `knowledge-sources` | screen | 45 | built | `assistant-setup` | 1 of 4 | Decide what an AI reads, and see what is missing or old |
| AI reasoning trace `reasoning-trace` | component | 45 | built | `ai-answers` | 1 of 3 | Look into how the AI got there, folded away when done |
| Hand-over between AI and a person `agent-hand-over` | component | 44 | reviewed | `chat-widgets` | 1 of 4 | Pass work or a talk to a person with the story so far, and back |
| AI image generator `ai-image-makers` | screen | 44 | built | `ai-screen` | 1 of 5 | Make a usable picture from words |
| Tools and connections for an AI `ai-tool-connections` | screen | 44 | built | `ai-settings` | 2 of 3 | Add the apps and servers an AI may use, and sign in to them |
| API reference page `api-reference` | page | 44 | reviewed | `docs-pages` | 1 of 3 | How to call something: fields, answers and examples |
| Code editor `code-editor` | component | 44 | built | `code-editors` | 3 of 3 | Write code with colours, hints and errors |
| AI confidence label `confidence-label` | element | 44 | built | `ai-notices` | 3 of 4 | Show how sure the AI is, so doubtful things get checked |
| Custom instructions `custom-instructions` | screen | 44 | built | `ai-settings` | 3 of 3 | Standing wishes that shape every answer |
| Test mode and sandbox `test-mode` | component | 44 | reviewed | `switchers` | 1 of 8 | Try everything without real customers or money |
| Scheduled AI task `ai-scheduled-tasks` | component | 43 | built | `prompt-libraries` | 2 of 5 | Ask once, get the result again and again at set times |
| Tool permissions for an AI `ai-tool-permissions` | screen | 43 | reviewed | `permissions` | 1 of 4 | Set per tool: never, ask first or always |
| Voice conversation with an AI `ai-voice-conversations` | screen | 43 | reviewed | `voice-barge-in-live` `voice-attention-ring` | 0 of 4 | Talk with an AI, interrupt it, and keep what was said |
| AI autonomy setting `autonomy-setting` | component | 43 | reviewed | `ai-permissions` `permissions` `ask-or-guess-line` | 2 of 3 | How far the AI may go without asking |
| Prompt library `prompt-libraries` | page | 43 | built | `prompt-libraries` | 4 of 5 | Find a good prompt again and share it |
| Prompt with blanks `prompt-template` | component | 43 | reviewed | `prompt-boxes` `ai-assistant-pages` | 2 of 2 | A ready request where only a few words are filled in |
| Slash commands in a prompt `slash-commands` | component | 43 | reviewed | `launchers` | 1 of 2 | Type / to run a command or use a saved prompt |
| App builder by prompt `ai-app-builders` | screen | 42 | built | `app-builders` | 5 of 5 | Say what is needed and watch a working page or tool appear |
| What this AI can and cannot do `ai-capability-notice` | component | 42 | built | `ai-notices` | 1 of 1 | Says plainly what to expect |
| AI evaluation `ai-evaluations` | screen | 42 | built | `assistant-setup` | 1 of 3 | Find out if a changed prompt or model answers better |
| Generated interface in an answer `generated-interface` | component | 42 | reviewed | `ai-answers` | 1 of 3 | Answer with a working control, form or chart instead of text |
| AI answer review `human-review-queue` | screen | 42 | reviewed | `ai-screen` `help-desk-screen` | 3 of 4 | People check answers, mark them and correct the machine |
| AI score or prediction with reasons `prediction-with-reasons` | component | 42 | built | `attention-insights` | 1 of 3 | A guess about a record, why, and how sure |
| AI morning brief `ai-morning-brief` | component | 41 | reviewed | `ai-summaries` `mail-inbox` | 2 of 4 | What needs someone today, gathered from mail, calendar and work |
| AI refusal message `ai-refusal-message` | component | 41 | built | `ai-notices` | 1 of 2 | Say what the AI will not do, why, and what still works |
| Install command `install-command` | component | 41 | built | `code-blocks` | 2 of 2 | Copy the line that installs it, for your own tool |
| Prompt playground `prompt-playground` | screen | 41 | built | `prompt-libraries` | 3 of 3 | Try a prompt with settings and see what comes back |
| Checkpoint and rewind `ai-checkpoints` | component | 40 | reviewed | `agent-filmstrip-scrubber` | 0 of 3 | Go back to before a step the AI took |
| AI training consent `ai-data-use-choice` | component | 40 | built | `ai-settings` | 3 of 3 | Decide whether own data may be used to improve the AI |
| AI website generator `ai-site-generator` | flow | 40 | built | `page-builders` | 1 of 3 | Describe a business and get a first site to correct |
| Code playground `code-playground` | screen | 40 | built | `code-blocks` | 1 of 3 | Change code and see at once what it does |
| Pull request page `code-reviews` | page | 40 | built | `code-reviews` | 7 of 9 | Read a change, talk about it and decide if it goes in |
| Edit a sent prompt and branch `edit-and-branch-chat` | component | 40 | reviewed | `ai-answers` | 2 of 3 | Change an earlier request and go on from there |
| Environment variables `environment-variables` | screen | 40 | built | `key-value-editors` | 3 of 3 | Names and secret values per place |
| Error list `error-tracking` | screen | 40 | reviewed | `log-explorers` | 2 of 5 | Errors grouped, with how many people they hit |
| Plan with steps and state `plan-with-steps-and-state` | component | 40 | built | `agent-work` | 1 of 1 | Tasks with progress inside a message |
| Private AI chat `private-chat` | element | 40 | built | `ai-notices` | 1 of 2 | Talk without it being kept or learned from |
| SQL editor `query-editors` | screen | 40 | built | `code-editors` | 3 of 12 | Write a question to a database and see rows |
| Spending limit for AI `ai-cost-limit` | component | 39 | reviewed | `usage-limits` | 2 of 5 | Stop AI costs before they surprise someone |
| Task assigned to an agent `assign-to-agent` | component | 39 | built | `agent-work` | 1 of 3 | Give work to an agent the way it is given to a colleague |
| AI mode switch `assistant-mode-switch` | component | 39 | built | `ai-mode-controls` | 3 of 3 | Choose the kind of work: chat, search, plan, build |
| Assistant over the screen `assistant-overlay` | component | 39 | built | `ai-shopping` | 3 of 5 | Ask about what is showing now without leaving it |
| Database browser `database-browser` | screen | 39 | built | `database-browsers` | 4 of 4 | Look into tables and change a row with care |
| Error detail page `error-detail-page` | page | 39 | built | `error-tracking` | 3 of 3 | One fault: where, for whom, since when and what came before |
| AI research report `research-report` | screen | 39 | built | `research-reports` | 3 of 3 | Follow a long search and read a long report with sources |
| Shared AI chat page `shared-chat-page` | page | 39 | built | `research-reports` | 2 of 2 | Show someone a talk with an AI, and let them carry on |
| Webhook delivery log `webhook-log` | screen | 39 | reviewed | `integrations` | 1 of 2 | What was sent, what came back, send it again |
| AI assumptions list `assumptions-list` | component | 38 | reviewed | `agent-work` `prompt-boxes` | 2 of 2 | What the AI took as true, to correct in one place |
| Context window meter `context-meter` | element | 38 | built | `ai-mode-controls` | 2 of 3 | How much more the AI can hold |
| Deployments list `deployments` | screen | 38 | built | `error-tracking` | 4 of 7 | What is live, what came before and who did it |
| JSON viewer `json-viewer` | component | 38 | built | `code-blocks` | 1 of 4 | Open nested data, search it and copy a value or its path |
| AI work with running log `live-process-log` | component | 38 | built | `ai-run-traces` | 1 of 1 | Long work with a running log, time and summary |
| Compare AI models `model-comparison` | screen | 38 | built | `ai-mode-controls` | 3 of 4 | Give several models the same question and choose |
| Search with a picture or camera `visual-search` | flow | 38 | built | `ai-shopping` | 3 of 10 | Point at a thing or circle it to learn what it is |
| Try-it panel for an API `api-explorers` | component | 37 | built | `api-explorers` | 6 of 7 | Send a real call from the page that explains it |
| AI trace viewer `llm-trace-viewer` | screen | 37 | built | `ai-run-traces` | 4 of 4 | See each model and tool call of a run with time, text and cost |
| Thinking effort control `reasoning-effort` | element | 37 | built | `ai-mode-controls` | 2 of 3 | Trade speed for care in one step |
| Questions the AI could not answer `unanswered-questions` | screen | 37 | built | `assistant-setup` | 1 of 2 | Find gaps in the sources from what people asked |
| Explanation of an automatic decision `automated-decision-explainer` | component | 36 | built | `ai-notices` | 1 of 3 | Tell someone how a machine decided and how to object |
| DNS records editor `dns-records` | screen | 36 | built | `domain-settings` | 3 of 3 | List, check and edit DNS lines |
| Queued messages to an AI `queued-messages` | component | 36 | built | `ai-run-traces` | 1 of 4 | Write the next requests while it is still busy |
| Undo log of an agent `agent-undo-log` | component | 35 | built | `agent-controls` | 2 of 2 | Take back single things an agent did |
| AI grouping by meaning `ai-grouping` | component | 35 | built | `affinity-maps` | 3 of 3 | Sort loose notes, answers or tabs into named groups |
| Build log `build-log` | component | 35 | reviewed | `log-explorers` | 1 of 3 | Read a run as it happens and find the line that failed |
| File tree with states `code-file-tree` | component | 35 | reviewed | `trees-reordering` | 1 of 3 | Find a file and see which ones changed |
| Preview with code `component-preview-code` | component | 35 | built | `component-previews` | 4 of 4 | Live example and its code in one frame |
| Deploy a project `deploy-project` | flow | 35 | built | `releases` | 2 of 2 | From source to a live address |
| Several agents side by side `parallel-agents` | component | 35 | built | `agent-controls` | 4 of 4 | Compare or watch agents that work at the same time |
| Private data check before sending `private-data-check` | component | 35 | built | `prompt-checks` | 3 of 3 | Find names and numbers before they reach an AI |
| Prompt enhancer `prompt-enhancer` | element | 35 | built | `prompt-checks` | 2 of 2 | Turn a rough request into a better one before sending |
| AI text generator `text-generator` | page | 35 | built | `ai-generators` | 3 of 3 | Choose kind, tone and length and get a text |
| Assistant gallery `agent-gallery` | page | 34 | built | `assistant-pickers` | 2 of 2 | Pick a ready assistant and see what it is good at |
| Test bench for an assistant `agent-test-simulation` | screen | 34 | built | `assistant-setup` | 2 of 3 | Let made-up customers try an assistant before real ones do |
| AI chat with several people `ai-chat-with-several-people` | screen | 34 | built | `ai-assistant-pages` | 1 of 2 | Colleagues join one running AI task, all give instructions and see the same answers |
| Notes on a draft from an AI reader `ai-draft-notes` | component | 34 | built | `writing-help` | 1 of 3 | An AI reads a whole text and leaves remarks beside it, each with a next step to take or ignore |
| AI slide maker `ai-slide-maker` | flow | 34 | built | `ai-generators` | 3 of 3 | From a topic to an outline to slides |
| Assistant tone and style settings `assistant-tone-settings` | component | 34 | built | `chatbot-builders` | 2 of 3 | Set how an assistant speaks, with a sample answer |
| Conversation log of an assistant `bot-conversation-log` | screen | 34 | built | `assistant-reports` | 3 of 3 | Read what an assistant told people, and find the bad ones |
| Browser agent view `browser-agent-view` | screen | 34 | built | `agent-controls` | 2 of 4 | Watch an AI use web pages, stop it or take over |
| Chatbot flow builder `chatbot-flow-builder` | screen | 34 | built | `chatbot-builders` | 3 of 3 | Draw what a bot asks and says next |
| Contribution calendar `contribution-calendar` | component | 34 | built | `pattern-charts` | 1 of 2 | A year of activity as small squares |
| Put a chatbot on a site `embed-chatbot-setup` | flow | 34 | built | `chatbot-builders` | 2 of 3 | Set the look and greeting, copy the code and see it live |
| Form made from a table `form-made-from-a-table` | screen | 34 | built | `form-builders` | 1 of 1 | Choose fields to ask and share a link |
| Formula from words `formula-from-words` | component | 34 | built | `code-editors` | 1 of 3 | Say what to work out and get a formula with an explanation |
| Insert a value from elsewhere `insert-variable` | component | 34 | built | `message-templates` | 3 of 3 | Put live data into a text field as a chip |
| Link or video to summary `link-summary` | flow | 34 | built | `ai-summaries` | 1 of 2 | Paste an address and get the main points |
| Low-code app builder `low-code-app-builder` | screen | 34 | built | `page-builders` | 0 of 3 | Make an internal tool from parts and data |
| AI model library `model-library` | page | 34 | built | `assistant-pickers` | 3 of 3 | Find a model by job, price, size and score |
| Model settings panel `model-settings-panel` | component | 34 | built | `prompt-libraries` | 1 of 4 | Tune length, freedom and format of answers |
| Prompt versions `prompt-versions` | screen | 34 | built | `prompt-libraries` | 1 of 3 | Keep old wordings, compare them and choose the live one |
| Query bar with tokens `query-bar` | component | 34 | reviewed | `search-boxes` `table-filters` | 2 of 2 | Type field and value, with help while typing |
| Query written from a question `query-from-words` | component | 34 | built | `code-editors` | 2 of 4 | Say it in words, check the query and why |
| Repository page `repository-page` | page | 34 | built | `project-home-pages` | 0 of 2 | What a project is, its files and its last changes |
| Request inspector `request-log` | screen | 34 | reviewed | `log-explorers` | 1 of 2 | One call: what was sent, what came back, how long |
| Roll back `rollback` | flow | 34 | built | `releases` | 2 of 2 | Return to an earlier version fast and safely |
| Search across files `search-across-files` | screen | 34 | built | `browser-ide` | 2 of 4 | Find each place in a project and change them safely |
| Stack trace `stack-trace` | component | 34 | built | `log-explorers` | 0 of 2 | Find the own line that led to the fault |
| Sync connection setup `sync-connection-setup` | flow | 34 | built | `integrations` | 1 of 1 | Choose both ends, tables and how often |
| Agent picker `agent-picker` | component | 33 | built | `assistant-pickers` | 3 of 3 | Choose which assistant to ask |
| Agent run controls `agent-run-controls` | component | 33 | built | `agent-controls` | 2 of 2 | Pause, resume or end a job that is running |
| Guardrail settings `ai-guardrail-settings` | screen | 33 | built | `chatbot-builders` | 2 of 3 | Set topics an assistant must not touch and what it says then |
| Change part of a picture with AI `inpainting` | component | 33 | built | `image-editors` | 1 of 4 | Paint over a spot and say what should be there |
| Software test results `test-results` | screen | 33 | built | `browser-ide` | 2 of 4 | What failed, expected against got |
| AI avatar `agent-avatar` | element | 32 | built | `avatars` | 1 of 2 | A sign that this speaker is a machine, and which one |
| Data clean-up suggestions `ai-cleanup-suggestions` | component | 32 | reviewed | `editable-grids` | 2 of 5 | Find doubles, odd values and gaps and offer fixes |
| Who wrote what: person or AI `ai-text-attribution` | component | 32 | reviewed | `writing-help` `ink-authorship-notes` | 1 of 2 | Show which passages a person wrote, and which nobody checked |
| Artifact card in a chat `artifact-card` | element | 32 | reviewed | `ai-assistant-pages` | 1 of 3 | Small card that opens the thing the AI made |
| Assistant performance report `assistant-analytics` | screen | 32 | built | `assistant-reports` | 2 of 2 | How many talks an assistant solved, passed on or lost |
| Comments on code lines `code-review-comments` | component | 32 | built | `code-reviews` | 1 of 4 | Talk about one line, offer a change, close the matter |
| Component playground `component-playground` | component | 32 | built | `component-previews` | 3 of 3 | Change a part's settings and see it |
| Data labelling `data-labelling` | screen | 32 | built | `image-labelling` | 4 of 4 | Mark pictures or text so a machine can learn, fast and alike |
| Deployment progress `deploy-progress` | screen | 32 | reviewed | `long-jobs` `status-trackers-on-terminal` | 1 of 3 | Follow a version going out and stop it if it is bad |
| Evaluation results by version `eval-matrix` | screen | 32 | built | `prompt-libraries` | 1 of 4 | Cases down, versions across, better and worse marked |
| Event stream `event-stream` | screen | 32 | built | `log-explorers` | 1 of 2 | Events as they arrive, to check that sending works |
| Code editor window `ide-layout` | layout | 32 | built | `browser-ide` | 2 of 4 | Files, code, terminal and tools in one window |
| Image prompt options `image-prompt-options` | component | 32 | built | `ai-generators` | 2 of 3 | Set look, shape and number of pictures beside the words |
| Incident page `incident-page` | page | 32 | built | `status-pages` | 0 of 6 | Work on an outage together: state, roles, timeline |
| Uptime check set-up `monitor-setup` | flow | 32 | built | `alert-watch` | 1 of 3 | Which address to watch, how often, and whom to tell |
| Ask about a photo `photo-question` | component | 32 | built | `prompt-boxes` | 1 of 3 | Send a picture and ask what is in it or what to do |
| Pipeline graph `pipeline-graph` | component | 32 | built | `error-tracking` | 1 of 5 | Stages of a build, what runs next to what, and what failed |
| Result grid of a query `result-grid-of-a-query` | section | 32 | built | `code-editors` | 1 of 1 | Rows from a query with edit and copy |
| Status page editor `status-page-editor` | screen | 32 | built | `status-pages` | 1 of 3 | Write an update in a hurry and tell the right people |
| Step settings `step-settings-panel` | component | 32 | reviewed | `automation-builders` | 1 of 2 | Fill in one step, with data from the steps before |
| Token counter `token-counter` | element | 32 | built | `prompt-checks` | 3 of 3 | Size and price of a request while it is written |
| Trace waterfall `trace-waterfall` | screen | 32 | reviewed | `log-explorers` | 1 of 4 | Where the time of one request went |
| AI use by person or team `usage-by-person-ai` | screen | 32 | built | `assistant-reports` | 2 of 2 | Who uses AI, for what, and what it costs |
| Terminal in a page `web-terminal` | component | 32 | built | `browser-ide` | 3 of 3 | Type commands in the browser and read the replies |
| Code run in an answer `code-in-answer` | component | 31 | built | `ai-answers` | 1 of 4 | See the code an AI wrote, its output and its chart in one reply |
| Content origin details `content-origin-details` | component | 31 | built | `ai-content-checks` | 3 of 3 | Where a picture came from and what was changed |
| Diagram from text `diagram-from-text` | component | 31 | built | `diagram-editors` | 1 of 4 | Write lines, get a drawing |
| Extension marketplace `extension-marketplace` | page | 31 | reviewed | `integrations` | 1 of 5 | Find, check and add a plug-in |
| File access permissions editor `file-access-permissions-editor` | component | 31 | built | `permissions` | 1 of 1 | Owner, groups and rights to a file |
| Receipt of an AI run `run-receipt` | component | 31 | built | `ai-run-traces` | 1 of 3 | What a finished run used, changed and cost |
| Where the AI runs `ai-processing-location` | component | 30 | built | `ai-settings` | 1 of 3 | Choose between on this device, mixed or cloud, with what each one sends and costs |
| API request builder `api-request-builder` | screen | 30 | built | `api-explorers` | 1 of 4 | Put a call together and send it |
| Branch in a flow `branch-step` | component | 30 | built | `automation-steps` | 3 of 3 | Go one way or the other by a rule |
| Recognition result `classification-result` | component | 30 | built | `ai-answers` | 1 of 4 | Likely matches with how sure each is |
| Code completion list `code-completion-list` | component | 30 | built | `code-hints-and-errors` | 2 of 2 | Offer names that fit here, with a word of help |
| Commit history `commit-list` | screen | 30 | built | `code-history-and-branches` | 5 of 5 | What changed, by whom and when |
| Data table explorer for analysis `data-table-explorer-for-analysis` | component | 30 | built | `file-viewers` | 1 of 1 | Sort, filter and summarise with charts on heads |
| Database connection form `database-connection-form` | flow | 30 | built | `integrations` | 1 of 2 | Choose kind, enter host and test |
| Error underline in code `error-squiggle` | element | 30 | built | `code-hints-and-errors` | 3 of 3 | Mark the exact wrong place and say why |
| Resolve, ignore or assign `error-triage-bar` | component | 30 | reviewed | `triage-queues` | 2 of 3 | Decide what happens with a fault, and until when |
| Form and code switch `form-code-switch` | component | 30 | built | `code-editors` | 2 of 4 | Edit the same settings as fields or as text |
| Generation queue `generation-queue` | component | 30 | reviewed | `ai-generators` `long-jobs` | 2 of 2 | Waiting, running and finished media jobs, to use again |
| Node graph editor `node-graph-editor` | screen | 30 | reviewed | `automation-builders` | 2 of 7 | Connect boxes with lines to say how things flow |
| Open in an AI app `open-in-ai-app` | element | 30 | built | `docs-pages` | 1 of 2 | Send this page to the assistant someone already uses |
| Preview link `preview-link` | component | 30 | built | `error-tracking` | 1 of 3 | See a change on its own address before it is live |
| Code problems panel `problems-panel` | component | 30 | built | `code-hints-and-errors` | 1 of 2 | All faults in one list; press one to go there |
| Pull request list `pull-request-list` | screen | 30 | built | `pull-requests` | 2 of 2 | Which changes wait, for whom, and since when |
| Fields and types view `schema-display` | component | 30 | built | `database-schema` | 2 of 3 | Which fields data has, of what kind, and which are needed |
| Server page `server-details` | page | 30 | built | `servers-and-services` | 2 of 2 | Load, state and actions of one machine |
| Service overview `service-overview` | screen | 30 | built | `servers-and-services` | 2 of 2 | Is one service well: load, errors, speed |
| Test question set `test-question-set` | screen | 30 | built | `assistant-setup` | 1 of 3 | Keep questions with wanted answers to test against |
| Version number label `version-label` | element | 29 | built | `about-and-version` | 1 of 1 | Say which release is running |
| Vulnerabilities list `vulnerability-list` | screen | 29 | built | `security-vulnerabilities` | 4 of 4 | Known weak spots by danger, with the version that fixes them |
| Rights picker for a key or app `access-scopes-picker` | component | 28 | reviewed | `integrations` | 1 of 4 | Give a key only what it needs |
| Agent run replay `agent-run-replay` | component | 28 | reviewed | `agent-filmstrip-scrubber` | 0 of 2 | Watch again what an agent did, step by step |
| AI text check `ai-content-detector` | screen | 28 | built | `ai-content-checks` | 4 of 4 | Estimate whether a text or picture was made by a machine |
| AI interviewer `ai-interviewer` | screen | 28 | built | `surveys` | 1 of 3 | An AI asks, follows up and records the answers |
| Skills for an AI `ai-skill-library` | screen | 28 | built | `ai-settings` | 1 of 3 | Reusable know-how an assistant can load when needed |
| Assistant orb `assistant-orb` | element | 28 | reviewed | `voice-attention-ring` | 0 of 7 | Moving ball: an assistant listens, thinks or speaks. We only have it inside voice-barge-in-live |
| Branch picker `branch-picker` | component | 28 | built | `code-history-and-branches` | 3 of 3 | Search, switch or make a branch |
| Parts palette `builder-component-palette` | component | 28 | built | `page-builders` | 1 of 3 | Find a ready part and drag it in |
| Business glossary `business-glossary` | screen | 28 | built | `glossary-pages` | 1 of 1 | Agreed meanings with owner |
| Chat outline `chat-outline` | component | 28 | built | `ai-assistant-pages` | 1 of 3 | Jump between the questions of a long chat |
| Theme generator `colour-theme-maker` | screen | 28 | built | `colour-pickers` | 1 of 2 | Make a set of colours from one and check contrast |
| Connection details helper `connection-string` | component | 28 | built | `code-blocks` | 2 of 2 | Copy the line that connects, for your language |
| Cloud cost explorer `cost-explorer` | screen | 28 | built | `usage-cost-reports` | 3 of 5 | What costs so much, by team or service |
| Data pipeline `data-pipeline-canvas` | screen | 28 | built | `integrations` | 1 of 3 | Where data comes from, what happens to it, where it goes |
| Data source connection `data-source-card` | component | 28 | reviewed | `integrations` | 1 of 2 | Is the source connected, and when did it last run |
| Developer home `developer-home` | screen | 28 | built | `app-home-pages` | 1 of 2 | Keys, recent calls, errors and next steps for a developer |
| Open files tabs `editor-tabs` | component | 28 | reviewed | `tabs` | 1 of 5 | Move between open files and see which are not saved |
| Versions by environment `environment-versions` | screen | 28 | built | `error-tracking` | 1 of 4 | Which version is where, and move it on |
| Expression editor `expression-editor` | component | 28 | built | `automation-steps` | 2 of 2 | Write a formula and see its value now |
| Browser extension popup `extension-popup` | screen | 28 | built | `app-shells` | 1 of 3 | Small window from the browser bar |
| Draft and live flow `flow-publish-switch` | element | 28 | built | `automation-builders` | 1 of 4 | Change a flow without breaking the one that runs |
| Live preview frame `live-preview-frame` | component | 28 | built | `draft-previews` | 1 of 4 | The running page with its address, size and reload beside the work |
| Merge box `merge-box` | component | 28 | built | `pull-requests` | 2 of 3 | What still blocks a change, and the button to take it in |
| Request method label `method-label` | element | 28 | built | `api-explorers` | 1 of 3 | GET, POST and the answer code at a glance |
| Mini pipeline graph `mini-pipeline-graph` | component | 28 | reviewed | `status-trackers` | 1 of 1 | Stages of a run as small icons |
| Package page `package-page` | page | 28 | built | `code-package-pages` | 2 of 2 | How to install a code package, its versions and health |
| Point at an AI result to change it `point-and-edit-result` | component | 28 | built | `app-builders` | 1 of 4 | Press a part of the result and act on it, no typing |
| AI summary of a code change `pr-ai-summary` | component | 28 | built | `pull-requests` | 2 of 3 | What changed and where to look first, in plain words |
| AI product photo `product-photo-maker` | screen | 28 | built | `ai-generators` | 1 of 4 | Put an item into a clean or staged scene |
| Release page `release-page` | page | 28 | built | `code-package-pages` | 2 of 2 | What a version brings and the files to get |
| Repository card `repository-card` | component | 28 | built | `code-package-pages` | 3 of 3 | A code project in short: language, stars, last change |
| Database table designer `schema-designer` | screen | 28 | built | `database-schema` | 3 of 3 | Plan tables, columns and links |
| Database diagram `schema-diagram` | screen | 28 | built | `database-schema` | 2 of 4 | How tables hang together |
| New server `server-create` | flow | 28 | built | `servers-and-services` | 3 of 3 | Region, size and system, with the price as you go |
| Bucket browser `storage-browser` | screen | 28 | built | `file-managers` | 0 of 2 | Folders of files in cloud storage, with links |
| Sync runs `sync-run-history` | screen | 28 | reviewed | `integrations` | 1 of 2 | What came over, what failed and when it runs again |
| Teach a task by doing it once `teach-by-showing` | flow | 28 | reviewed | `automation-builders` `editable-grids` | 2 of 4 | Record the steps, then let the machine repeat them |
| Terminal replay `terminal-replay` | component | 28 | built | `code-blocks` | 1 of 3 | Show how a command line tool works without running it |
| Text to speech studio `text-to-speech-studio` | screen | 28 | built | `ai-generators` | 1 of 5 | Turn a script into spoken sound, line by line |
| Wait or approval in a flow `wait-step` | component | 28 | built | `automation-steps` | 2 of 3 | Hold until a time or until someone says yes |
| Role play with an AI `ai-role-play` | screen | 27 | built | `ai-tutors` | 3 of 3 | Practise a hard talk and see how it went |
| Backup and restore dialog `backup-and-restore-dialog` | screen | 27 | built | `storage-and-backups` | 1 of 1 | Choose parts, format and place |
| Intents and use cases of a bot `bot-intent-list` | screen | 27 | built | `chatbot-builders` | 1 of 2 | Lists what people come for, with examples and what the bot does for each |
| Escalation policy `escalation-policy` | component | 27 | built | `alert-watch` | 1 of 3 | Who is called next when nobody answers |
| Grant access wizard `grant-access-wizard` | flow | 27 | built | `permissions` | 1 of 1 | Pick things, people and rights |
| Problem solver from a photo `homework-solver` | flow | 27 | built | `ai-tutors` | 4 of 4 | Photo of a task gives steps, or hints first |
| Merge conflict resolver `merge-conflict-resolver` | screen | 27 | built | `pull-requests` | 1 of 3 | Choose between two versions of the same lines |
| Reference picture for a prompt `reference-picture-input` | component | 27 | built | `ai-generators` | 1 of 2 | Show a picture and say what to copy from it |
| Service map `service-map` | screen | 27 | built | `software-catalogues` | 3 of 6 | How services depend on each other and which one hurts |
| AI video maker `video-generator` | screen | 27 | built | `ai-video-and-music` | 4 of 4 | Make a short clip from words or a picture |
| Agent status sign `agent-status-glyph` | element | 26 | built | `avatars` | 1 of 4 | Tiny sign for working, needs you, done or failed |
| Live sound visualizer `audio-visualizer` | component | 26 | reviewed | `device-permission-prompts` | 1 of 4 | Prove that the microphone hears something |
| Time saved by an automation `automation-time-saved` | component | 26 | built | `automation-runs` | 1 of 3 | Enter what one run saves in time; every run adds up to a chart of what the automations are worth |
| Browser console `browser-console` | screen | 26 | built | `browser-dev-tools` | 2 of 2 | Messages and a line to try code |
| Code outline `code-outline` | component | 26 | built | `code-navigation` | 2 of 2 | Parts of a file as a list, and where you are in it |
| Saved sign-ins for a step `credentials-picker` | component | 26 | built | `automation-steps` | 1 of 3 | Choose or add the account a step uses |
| Data access request `data-access-request` | flow | 26 | built | `data-catalogues` | 1 of 1 | Reason, time and who approves |
| Data catalogue `data-catalogue` | screen | 26 | built | `data-catalogues` | 3 of 3 | Find data, know what it means and who owns it |
| Data pipeline graph `data-pipeline-graph` | screen | 26 | built | `error-tracking` | 1 of 1 | Tasks and order with state by run |
| Database tree `database-tree` | section | 26 | built | `database-browsers` | 1 of 1 | Servers, databases, tables and columns in a tree |
| Dataset page `dataset-page` | page | 26 | built | `data-catalogues` | 2 of 5 | What the data holds, how fresh it is and how to get it |
| Dependency risks `dependency-risks` | screen | 26 | built | `security-vulnerabilities` | 2 of 2 | Package, hole, licence and upgrade |
| Design tokens page `design-tokens-page` | page | 26 | built | `design-system-sites` | 3 of 3 | Colours, sizes and spaces with their names |
| Developer toolbar `dev-toolbar` | component | 26 | built | `browser-dev-tools` | 1 of 3 | Tools at the page edge that only the team sees |
| Show the AI your camera or screen `live-camera-ai` | screen | 26 | built | `prompt-boxes` | 1 of 3 | Talk about what the camera or screen shows, live |
| Demo page of a model `model-demo-page` | page | 26 | built | `model-results` | 1 of 2 | Give input, press run, see output |
| Things found in a picture `object-detection-overlay` | component | 26 | built | `model-results` | 2 of 2 | Boxes with names over what the machine saw |
| Query history and saved queries `query-history` | component | 26 | built | `database-browsers` | 1 of 3 | Find and share a query from before |
| Queue monitor `queue-monitor` | screen | 26 | built | `servers-and-services` `automation-runs` | 2 of 2 | Jobs waiting, failed and tried again |
| Release approval `release-approval` | component | 26 | built | `releases` | 1 of 3 | Hold a release until checks and people agree |
| Search test for AI sources `retrieval-test` | screen | 26 | built | `assistant-setup` | 1 of 2 | See which passages a question finds, with their scores |
| Runbook `runbook` | screen | 26 | built | `incident-response` | 3 of 4 | Steps to follow under stress, some with a button |
| Software service catalogue `software-service-catalogue` | screen | 26 | built | `software-catalogues` | 3 of 3 | What runs here, who owns it, where the documents are |
| Output fields for an AI `structured-output-builder` | component | 26 | built | `data-cleaning` | 3 of 3 | Say which fields to pull out and of what kind |
| Command output view `terminal-output` | component | 26 | built | `browser-ide` | 1 of 3 | Read coloured machine output in a page |
| Virtual machines `virtual-machines` | screen | 26 | built | `servers-and-services` | 1 of 1 | Start, stop, copy and size machines |
| Visual change review `visual-diff-review` | screen | 26 | built | `software-testing` | 5 of 5 | Compare before and after pictures and accept or refuse |
| Page speed figures `web-vitals` | component | 26 | built | `seo-tools` | 1 of 5 | How fast a page feels, against the goal |
| Data quality checks list `data-quality-checks-list` | screen | 25 | built | `data-catalogues` | 1 of 1 | Rules with pass or fail over time |
| Design system site `design-system-site` | page | 25 | built | `design-system-sites` | 3 of 3 | Tokens, parts and rules of a design system |
| Lineage graph `lineage-graph` | screen | 25 | built | `data-catalogues` | 1 of 1 | Where a table comes from and feeds |
| Running processes list `process-list` | screen | 25 | reviewed | `process-tree-signal-menu` | 0 of 5 | What uses this machine, and end it |
| Storage path picker `storage-path-picker` | component | 25 | reviewed | `file-managers` | 1 of 1 | Walks storage and picks a place or file |
| Test case runner `test-case-runner` | screen | 25 | built | `software-testing` | 2 of 2 | Steps, pass or fail, bug |
| Website change alert `website-change-alert` | screen | 25 | built | `alert-watch` | 1 of 1 | What changed on a page |
| Activity bar `activity-bar` | component | 24 | reviewed | `sidebars` | 1 of 3 | Thin strip of icons that switches the side panel |
| Where an agent should work `agent-workplace-picker` | component | 24 | built | `agent-work` | 1 of 2 | Before an AI job starts: new or running session, and which branch, folder or fresh copy it may change |
| Saved sign-ins for an AI browser `ai-browser-sign-ins` | screen | 24 | built | `ai-settings` | 1 of 4 | Sign in to sites once so an agent can use them; see the sites kept and remove one or all |
| Allowed addresses list `allowed-addresses` | component | 24 | built | `domain-settings` | 1 of 3 | Which sites or networks may connect |
| API version picker `api-version-picker` | component | 24 | built | `docs-pages` `content-freshness` | 2 of 2 | Read or use the right version of an interface |
| Who last changed each line `blame-view` | component | 24 | built | `code-history-and-branches` | 1 of 3 | Author, date and reason per line |
| Certificate expiry list `certificates` | screen | 24 | built | `domain-settings` | 1 of 1 | Name, days left and renew |
| What was agreed in a chat `chat-memory-canvas` | component | 24 | built | `ai-assistant-pages` | 1 of 2 | Points settled so far, as cards to correct |
| Cloud console home `cloud-console-home` | screen | 24 | reviewed | `app-home-pages` | 1 of 4 | Many services, found by search and favourites |
| Code file page `code-file-page` | page | 24 | built | `code-navigation` | 1 of 2 | One file with history and links to lines |
| Code folding `code-folding` | element | 24 | built | `code-navigation` | 1 of 2 | Hide the inside of a block |
| Code search page `code-search-page` | page | 24 | built | `code-navigation` | 1 of 2 | Search all code of a company or site |
| Did you mean this command `command-suggestion` | element | 24 | built | `browser-ide` | 1 of 3 | Offer the right spelling after a mistake |
| Commit graph `commit-graph` | component | 24 | built | `code-history-and-branches` | 1 of 3 | See how branches split and join |
| Compare branches `compare-branches` | page | 24 | built | `code-history-and-branches` | 1 of 3 | Differences between two versions of a project |
| Compare two time spans `compare-time-spans` | component | 24 | reviewed | `trend-charts` | 1 of 3 | Lay last week over today |
| Data preparation steps `data-prep-steps` | screen | 24 | built | `data-cleaning` | 4 of 4 | Clean a table step by step and be able to undo each |
| Debugger `debugger` | screen | 24 | built | `browser-dev-tools` | 2 of 3 | Stop a program, look at values, go on step by step |
| Pocket developer tools `developer-text-tools` | page | 24 | built | `free-tool-pages` | 1 of 4 | Paste in one side, get it checked or changed on the other |
| Screen size and device bar `device-emulator-bar` | component | 24 | built | `browser-dev-tools` | 1 of 3 | See a page as on another device or slow line |
| Enriched table `enriched-table` | screen | 24 | built | `customer-lists` | 1 of 1 | Looks up missing facts per row |
| Error code reference `error-code-page` | page | 24 | built | `docs-pages` | 1 of 2 | Look up what an error means and how to fix it |
| Browser extension side panel `extension-side-panel` | component | 24 | built | `app-shells` | 1 of 3 | A tool that stays beside every page |
| What failures have in common `failure-correlation` | component | 24 | reviewed | `log-explorers` `heatmap-outlier-explainer` | 1 of 2 | Find the field that differs in the bad cases |
| Highlighted parts of a text `highlighted-entities` | component | 24 | built | `model-results` | 2 of 2 | Words coloured by kind: names, places, mood |
| Hover documentation `hover-documentation` | component | 24 | built | `code-navigation` | 2 of 3 | Meaning and type of the word under the pointer |
| AI music maker `music-generator` | screen | 24 | built | `ai-video-and-music` | 3 of 3 | Describe a song and hear versions of it |
| Network requests list `network-requests` | screen | 24 | built | `browser-dev-tools` | 1 of 2 | What a page loads, how big and how slow |
| Add a node `node-library` | component | 24 | built | `automation-steps` | 1 of 5 | Find the right block and put it in the right place |
| Pipeline runs grid `pipeline-runs-grid` | component | 24 | built | `relationship-charts` | 1 of 1 | Tasks down, runs across, colour for state |
| Prediction explorer `prediction-explorer` | component | 24 | built | `model-results` | 2 of 2 | Change inputs and see the guess change |
| Private address to copy `private-address-box` | component | 24 | built | `calendar-parts` | 2 of 3 | A secret link for feeds or incoming events, to renew |
| Quick fix menu `quick-fix-menu` | component | 24 | built | `code-hints-and-errors` | 1 of 3 | Offered repairs at the place of the fault |
| API response viewer `response-viewer` | component | 24 | built | `api-explorers` | 1 of 3 | State, time, size and content of an answer |
| Site search set-up `search-index-setup` | flow | 24 | built | `site-settings` | 1 of 3 | What is searched, and which results come first |
| Secrets vault `secrets-vault` | screen | 24 | built | `password-vaults` | 1 of 2 | Keep passwords and keys for systems, with access and change dates |
| Turn off one step of a flow `skip-flow-step` | element | 24 | built | `automation-steps` | 1 of 4 | Leave a step in place but let the work pass it by |
| Snippets manager `snippets-manager` | screen | 24 | built | `text-snippets` | 1 of 2 | Short words that grow into ready text or code |
| Source control panel `source-control-panel` | component | 24 | reviewed | `line-staging-diff` | 0 of 3 | Pick what goes into a commit and describe it |
| Split editor `split-editor` | layout | 24 | built | `windows-and-panels` | 1 of 4 | Several files side by side |
| What to do when a step fails `step-error-path` | component | 24 | built | `automation-steps` | 1 of 3 | Try again, skip, or take another way |
| Tab order editor `tab-order-editor` | component | 24 | built | `form-builders` | 1 of 3 | Set in which order the keyboard moves through a form |
| Voice agent builder `voice-agent-builder` | screen | 24 | built | `chatbot-builders` | 1 of 3 | Set up an AI that answers the phone, and call it to test |
| Webhook tester `webhook-tester` | screen | 24 | built | `api-explorers` | 1 of 2 | An address that shows what arrives |
| Mark where the AI shortened its memory `ai-memory-shortened-mark` | element | 23 | built | `ai-notices` | 1 of 1 | Line in a long talk or run: what came before is now only a summary; open it to see what was kept |
| Editor margin `editor-gutter` | component | 23 | built | `code-editors` | 1 of 2 | Line numbers, folds, changes and stop points beside the code |
| Flame graph `flame-graph` | component | 23 | reviewed | `flame-graph-zoom-search` | 0 of 6 | Which calls use the time |
| Model leaderboard `model-leaderboard` | component | 23 | built | `assistant-pickers` | 1 of 3 | Models by score, price and speed |
| Open data portal `open-data-portal` | screen | 23 | built | `data-catalogues` | 1 of 1 | Search, preview table, download, API |
| Row references panel `row-references-panel` | component | 23 | built | `database-browsers` | 1 of 1 | Follow keys to rows in other tables |
| AI crawler rules `ai-crawler-rules` | screen | 22 | built | `ai-training-opt-out` | 3 of 3 | Shows which AI crawlers read a site and lets, stops or charges each |
| Code security findings `code-findings` | screen | 22 | built | `security-vulnerabilities` | 1 of 1 | Rule, line and fix |
| Data quality scorecard `data-quality-scorecard` | screen | 22 | built | `data-catalogues` | 1 of 1 | Checks by table with score |
| Idea sifter `idea-sifter` | component | 22 | built | `ai-generators` | 1 of 1 | Give a seed and get a list of ideas; thumbs up keeps one, thumbs down clears it and makes room for more |
| Label tool for pictures `label-tool-for-pictures` | screen | 22 | built | `image-labelling` | 2 of 5 | Draw boxes, shapes or masks and name them |
| Network topology diagram `network-topology-diagram` | component | 22 | built | `servers-and-services` | 1 of 4 | Devices and cables and their state |
| No AI use of my published work `no-ai-mark` | component | 22 | built | `ai-training-opt-out` | 3 of 3 | Tells others not to train on a published work or copy its style, per work or for all |
| Prompt block in a document `prompt-block-in-a-document` | component | 22 | built | `prompt-libraries` | 1 of 1 | A ready request placed in a page; a reader presses it to start an AI chat about that page |
| Release health `release-health` | screen | 22 | built | `releases` | 1 of 5 | Is the new version better or worse than the last |
| Semantic model editor `semantic-model-editor` | screen | 22 | built | `report-builders` | 1 of 1 | Named measures and links for reports |
| Access policy editor `access-policy-editor` | screen | 21 | built | `permissions` | 1 of 4 | Who may do what to which thing |
| Zoom from summary to detail `answer-zoom` | component | 21 | reviewed | `pinch-to-fold-summary` | 0 of 3 | Slide between one line and the full story |
| Branches and tags list `branch-list` | screen | 21 | built | `code-history-and-branches` | 1 of 3 | Which branches live, which can go |
| Cloud workspace launcher `cloud-workspace-launcher` | screen | 21 | built | `cloud-workspaces` | 3 of 3 | Start, stop and size a ready work machine |
| Code that changes step by step `code-step-story` | component | 21 | reviewed | `code-blocks` `docs-pages` | 2 of 2 | Explain code by showing how it grows |
| Code coverage `coverage-view` | screen | 21 | built | `automated-tests` | 5 of 5 | Which lines no test touched |
| Data quality monitor `data-freshness-monitor` | screen | 21 | built | `data-catalogues` | 1 of 4 | Late, missing or odd data before people notice |
| Dependencies list `dependency-list` | screen | 21 | built | `security-vulnerabilities` | 1 of 3 | Parts a project uses, how old and how safe |
| Dependency update `dependency-update` | component | 21 | built | `code-package-pages` | 1 of 2 | What a newer part brings and what may break |
| Disk usage map `disk-usage-map` | component | 21 | built | `storage-and-backups` | 1 of 6 | Which folders take the room |
| Document database browser `document-database-browser` | screen | 21 | built | `database-browsers` | 1 of 1 | Records as folding trees with filter |
| Page inspector `element-inspector` | screen | 21 | built | `browser-dev-tools` | 1 of 4 | The page as a tree, with styles and sizes |
| Trail before an error `event-breadcrumbs` | component | 21 | built | `error-tracking` | 1 of 3 | What someone did just before it broke |
| Extension on a page `extension-page-overlay` | component | 21 | built | `extension-and-add-on-panels` | 3 of 3 | What an add-on shows inside another site |
| Firewall rules `firewall-rules` | screen | 21 | built | `firewall-and-bot-rules` | 4 of 4 | Who may reach what, in order |
| Function editor in the browser `function-editor` | screen | 21 | built | `code-editors` | 1 of 3 | Small code that runs on an event, with a test |
| Labelling queue `labelling-queue` | screen | 21 | built | `image-labelling` | 1 of 1 | Next task with keys, guide and progress |
| AI model on this device `local-model-download` | component | 21 | built | `ai-settings` | 1 of 2 | Fetch a model, see its size, and ask it offline |
| Migration list `migration-list` | screen | 21 | built | `infrastructure-changes` | 1 of 1 | Applied and waiting changes in order |
| New project form `new-repository` | flow | 21 | built | `repository-settings` | 3 of 3 | Name, who can see it and what it starts with |
| Risky command guard `paste-guard` | component | 21 | built | `dangerous-command-warnings` | 3 of 3 | Stop a harmful or many-line paste before it runs |
| Go to and peek at a definition `peek-definition` | component | 21 | built | `code-navigation` | 1 of 3 | Look at the source of a name without losing your place |
| Quality score list `quality-score-list` | component | 21 | built | `data-catalogues` | 1 of 1 | Check rows one by one |
| Query fields `query-parameters` | component | 21 | built | `code-editors` | 1 of 3 | Values readers can change without touching the query |
| SSH keys `ssh-keys` | screen | 21 | built | `cloud-workspaces` | 2 of 2 | Which computers may connect, and remove one |
| Input and output of a step `step-data-panes` | layout | 21 | built | `automation-steps` | 1 of 3 | Data in, settings, data out side by side |
| Send a review `submit-review` | component | 21 | built | `code-reviews` | 1 of 3 | One verdict and note for all remarks |
| Delivery figures of a team `team-delivery-metrics` | screen | 21 | built | `turnaround-reports` | 1 of 3 | How often and how safely changes go live |
| Test version for testers `test-build-invite` | page | 21 | built | `releases` | 1 of 2 | Get an early app version and report back |
| Read marks on changed files `viewed-files` | element | 21 | built | `code-reviews` | 1 of 3 | Tick files as you read and see what is left |
| AI companion `ai-companion` | screen | 20 | built | `ai-assistant-pages` | 1 of 3 | Talk with a made-up person that remembers |
| Node graph for AI media `ai-media-node-graph` | screen | 20 | built | `visual-programming` | 2 of 2 | Wire models, prompts and pictures into a repeatable recipe |
| Security alert triage `alert-triage` | screen | 20 | built | `triage-queues` | 0 of 0 | Alert, facts, then close or raise |
| Block coding `block-coding` | screen | 20 | built | `visual-programming` | 3 of 3 | Build a program from pieces that fit together |
| Bot traffic view `bot-traffic` | screen | 20 | built | `firewall-and-bot-rules` | 2 of 2 | Share of robots, and rules to block |
| Branch protection rules `branch-protection` | screen | 20 | built | `repository-settings` | 2 of 2 | What must be true before a change may go in |
| Status badge for a readme `build-badge` | element | 20 | built | `build-pipelines` | 2 of 2 | Small picture with build state or version |
| Cache purge and rules `cdn-cache` | screen | 20 | built | `storage-and-backups` | 1 of 1 | Clear by path and see the hit rate |
| Code minimap `code-minimap` | component | 20 | built | `code-navigation` | 1 of 2 | Tiny picture of the file with marks to jump to |
| Code owners and reviewers `code-owners` | component | 20 | built | `repository-settings` | 2 of 2 | Who must look at which files |
| Column masking rules `column-masking-rules` | component | 20 | built | `permissions` | 1 of 1 | Who sees full, part or none |
| Commit page `commit-page` | page | 20 | built | `code-history-and-branches` | 1 of 2 | One change with its message and files |
| Connection colour label `connection-colour-label` | element | 20 | built | `dangerous-command-warnings` | 1 of 1 | Colour that says live or test |
| Containers and pods `container-list` | screen | 20 | built | `servers-and-services` | 1 of 5 | What runs, how loaded and how often it restarted |
| Accepted exceptions with a reason `excluded-violations` | component | 20 | built | `security-vulnerabilities` | 1 of 4 | Mark a found fault as accepted, say why, and still see it in its own list |
| Fact check marks `fact-check-marks` | component | 20 | built | `writing-help` | 1 of 1 | Marks lines the data does not back |
| Files kept from an AI by label `files-kept-from-ai-by-label` | screen | 20 | built | `ai-settings` | 1 of 2 | Admin picks which secrecy labels an AI may not open; people see a notice instead of the content |
| Where a name is used `find-references` | component | 20 | built | `code-navigation` | 1 of 3 | Every place that uses it, and who calls whom |
| Input list `input-list` | component | 20 | mapped |  | 0 of 0 | Channel, source, mic |
| Label tool for documents `label-tool-for-documents` | screen | 20 | built | `data-cleaning` | 1 of 1 | Draw on a page and fill fields beside |
| Label tool for text `label-tool-for-text` | screen | 20 | built | `model-training` | 1 of 1 | Mark words and give them a kind; join them |
| Several cursors at once `multi-cursor` | component | 20 | reviewed | `next-match-multicursor` | 0 of 3 | Change many alike places in one go |
| Notebook cell `notebook-cell` | component | 20 | built | `code-editors` | 1 of 4 | One piece to run, with its output below |
| Outlier list `outlier-list` | component | 20 | built | `data-cleaning` | 1 of 1 | Points far from others to check |
| Put a service to sleep and wake it `pause-and-resume-service` | flow | 20 | built | `servers-and-services` | 1 of 3 | Stop an idle server or database, see what it still costs and cannot do, and start it again |
| Rename everywhere `rename-everywhere` | flow | 20 | built | `browser-ide` | 1 of 3 | Change a name in all places after a look |
| Sequence diagram `sequence-diagram` | component | 20 | built | `diagram-editors` | 1 of 4 | Who asks whom, in which order |
| Start from an existing website `site-from-address` | flow | 20 | built | `app-builders` | 1 of 3 | Give an address and get a rebuilt first version of that site to change |
| Pinned block heads `sticky-scroll` | element | 20 | built | `code-navigation` | 1 of 2 | The heads of the blocks you are in stay on top |
| Training runs dashboard `training-runs` | screen | 20 | built | `model-training` | 2 of 2 | Compare many runs by settings and result |
| Tuning widgets for makers `tuning-widgets-for-makers` | component | 20 | built | `design-value-fields` | 1 of 1 | Small controls for fine work with snap and reset |
| Rules file for coding agents `agent-rules-file` | component | 19 | built | `ai-settings` | 2 of 3 | Edit the notes an agent reads before it starts |
| Agent team map `agent-team-map` | component | 19 | built | `agent-controls` | 1 of 4 | Which agent hands work to which |
| Register of AI in use `ai-use-register` | screen | 19 | built | `risk-and-compliance` | 1 of 3 | Which AI is used where, its risk, tests and owner |
| API collections `api-collections` | component | 19 | built | `api-explorers` | 2 of 2 | Requests kept in folders, run one after another |
| Breakpoint `breakpoint` | element | 19 | built | `browser-dev-tools` | 1 of 4 | Mark where a program should stop, and when |
| Build files list `build-files` | component | 19 | built | `build-pipelines` | 1 of 1 | Things a build made, to fetch before they expire |
| Picture of code `code-screenshot` | component | 19 | built | `code-sharing` | 1 of 1 | Turn a snippet into a picture to share |
| Browser support table `compatibility-table` | component | 19 | built | `docs-pages` | 1 of 2 | Which versions support a feature |
| Configuration generator `config-generator` | page | 19 | built | `free-tool-pages` | 1 of 3 | Answer questions and get a ready settings file |
| Confusion matrix `confusion-matrix` | component | 19 | built | `pattern-charts` | 1 of 4 | Which classes a model mixes up |
| Make a release `create-release` | flow | 19 | built | `releases` | 1 of 2 | Name a version, write notes, attach files |
| Slow queries `database-monitoring` | screen | 19 | built | `performance-profiling` | 3 of 4 | Which queries cost the most time |
| Import from a design file `design-import` | flow | 19 | built | `app-builders` | 1 of 2 | Bring frames in and match parts |
| Differences between environments `environment-diff` | component | 19 | built | `infrastructure-changes` | 2 of 2 | What is set here and missing there |
| Event catalogue `event-catalogue` | page | 19 | built | `event-tracking` | 1 of 3 | Which events exist and what each contains |
| When this happens, do that `event-handlers-list` | component | 19 | built | `visual-programming` | 1 of 3 | Rows that connect a part to an act |
| Fine-tuning job `fine-tuning-job` | screen | 19 | built | `model-training` | 2 of 2 | Train a model on own examples and watch it |
| Replay on the canvas `flow-run-replay` | component | 19 | built | `automation-runs` | 1 of 2 | Watch a past run light up step by step |
| Index and constraint editor `index-and-constraint-editor` | component | 19 | built | `database-schema` | 1 of 1 | Add rules and indexes to a table |
| Infrastructure plan `infrastructure-plan` | screen | 19 | built | `infrastructure-changes` | 2 of 2 | What will be added, changed or destroyed |
| Notes inside the code `inline-code-notes` | element | 19 | built | `code-navigation` | 1 of 3 | Small grey facts beside a line: names, uses, last change |
| Key-value browser `key-value-browser` | screen | 19 | built | `database-browsers` | 1 of 1 | Keys as a folder tree with kind and life left |
| Log patterns `log-patterns` | component | 19 | built | `log-explorers` | 1 of 2 | Alike lines counted together |
| Loop in a flow `loop-step` | component | 19 | built | `automation-steps` | 1 of 2 | Do the same for each item |
| App preview on a phone `mobile-app-preview` | component | 19 | built | `app-builders` | 1 of 2 | See the app being built on a real phone |
| Ports and connecting lines `node-ports-edges` | element | 19 | built | `visual-programming` | 1 of 4 | Which outputs fit which inputs |
| Toolbar at a chosen box `node-toolbar` | component | 19 | built | `visual-programming` | 1 of 3 | Actions right where the box is |
| Shared coding room `pair-coding-room` | screen | 19 | built | `code-sharing` | 2 of 2 | Two people in one editor, with talk and a run button |
| Performance recording `performance-recording` | screen | 19 | built | `performance-profiling` | 3 of 3 | Lanes of work over time, to find the slow part |
| Pipeline editor `pipeline-editor` | screen | 19 | built | `build-pipelines` | 2 of 2 | Write build steps and see if they are right |
| Plug-in panel `plugin-panel` | component | 19 | built | `extension-and-add-on-panels` | 4 of 4 | An outside tool in a frame of the host |
| Remote machine picker `remote-connection-picker` | component | 19 | built | `cloud-workspaces` | 2 of 2 | Choose which machine to work on |
| Start a run with values `run-pipeline-form` | flow | 19 | built | `build-pipelines` | 2 of 2 | Choose branch and values, then run |
| Schema compare `schema-compare` | screen | 19 | built | `infrastructure-changes` | 1 of 1 | Differences of two databases with a script |
| Leaked keys list `secret-scan-results` | screen | 19 | built | `security-vulnerabilities` | 1 of 1 | Keys found where they should not be, and what to do |
| Snippet page `snippet-share-page` | page | 19 | built | `code-sharing` | 3 of 3 | One piece of code at an address to share |
| Scoring that learns from corrections `steerable-scoring` | component | 19 | built | `model-training` | 2 of 2 | Correct a few scores and the rest follow |
| Code colour theme picker `syntax-theme-picker` | component | 19 | reviewed | `colour-pickers` | 1 of 3 | Try colour sets on real code |
| Made-up data generator `synthetic-data` | screen | 19 | built | `test-data-generators` | 3 of 3 | Fill a table with believable test rows |
| Test data panel `test-cards-panel` | component | 19 | built | `test-data-generators` | 3 of 3 | Ready test cards, people and dates to try a flow |
| Test recorder `test-recorder` | screen | 19 | built | `automated-tests` | 2 of 2 | Click through once and get a repeatable test |
| Voice cloning set-up `voice-cloning` | flow | 19 | built | `sound-and-voice-settings` | 1 of 4 | Read some lines so a machine can speak in that voice |
| Web scraper set-up `web-scraper-setup` | flow | 19 | built | `imports-exports` | 1 of 3 | Point at a page and say what to collect |
| Trust this project `workspace-trust-prompt` | component | 19 | built | `dangerous-command-warnings` | 2 of 2 | Open strange files safely until trusted |
| Talking avatar video maker `avatar-video-maker` | screen | 18 | built | `ai-video-and-music` | 1 of 2 | A made-up speaker reads a script |
| Certificate details `certificate-viewer` | component | 18 | built | `domain-settings` | 1 of 2 | Who signed, for whom and until when |
| Needed command tools and their state `command-tools-status` | component | 18 | built | `local-development-setup` | 3 of 3 | Which outside command programs are found on this machine, their version, and how to install or update |
| Timeline of my computer work for an AI `computer-work-timeline-for-ai` | screen | 18 | built | `back-and-history` | 1 of 4 | Private record of apps and steps used, so an AI can find things again or say where you stopped |
| Copy live data to a test environment `copy-environment` | flow | 18 | built | `test-and-live-mode` | 1 of 4 | Refresh a test copy from the real one, choosing what comes along and what is masked |
| GraphQL explorer `graphql-explorer` | screen | 18 | built | `api-explorers` | 1 of 2 | Tick fields to build a question to an API |
| Job matrix `job-matrix` | component | 18 | built | `build-pipelines` | 1 of 2 | Same job over versions and systems |
| Model routing rules `model-routing` | screen | 18 | built | `ai-settings` | 1 of 2 | Which model answers which kind of request, and what if it fails |
| Operations notebook `operations-notebook` | component | 18 | built | `work-handovers` | 1 of 1 | Timed notes with pictures of what the screen showed |
| Open ports and tunnels `port-forwarding` | component | 18 | built | `local-development-setup` | 2 of 2 | Reach something that runs on another machine, or show yours |
| Query plan `query-plan` | component | 18 | built | `performance-profiling` | 1 of 4 | Why a query is slow |
| Release calendar and freeze `release-calendar` | screen | 18 | built | `release-planning` | 1 of 2 | When releases may go out and when not |
| Repository insights `repository-insights` | screen | 18 | built | `code-package-pages` | 1 of 1 | Who works on it, how much, and who visits |
| Database change review `schema-migration` | component | 18 | built | `database-schema` | 1 of 3 | What a change does to real data before it runs |
| Script library and run `script-library` | screen | 18 | built | `remote-device-management` | 1 of 1 | Pick a script and machines, see results |
| App store listing editor `store-listing-editor` | screen | 18 | built | `app-listings` | 1 of 3 | Texts, pictures and languages of an app page |
| Change that may have caused it `suspect-change` | component | 18 | built | `error-tracking` | 1 of 3 | Point from a fault to the likely change |
| Variables list `variables-explorer` | component | 18 | built | `data-notebooks` | 2 of 2 | Names, kinds and values right now |
| AI pointer on a shared page `ai-pointer-presence` | component | 17 | built | `agent-controls` | 1 of 3 | Show where an AI is working among people |
| Answer drawn as a map of ideas `answer-as-diagram` | component | 17 | built | `ai-answers` | 1 of 2 | See a long answer as linked points |
| Answer time and speed `answer-timing` | element | 17 | built | `ai-run-traces` | 1 of 3 | How long an answer took and how fast it came |
| Made-up API answers `api-mock-editor` | screen | 17 | built | `api-explorers` | 1 of 2 | Work before the real service is there |
| App size breakdown `app-size-breakdown` | screen | 17 | built | `performance-profiling` | 1 of 2 | What makes a download large |
| Autoscaling settings `autoscaling-settings` | component | 17 | built | `servers-and-services` | 1 of 2 | Lowest and highest size, against real load |
| Batch jobs for prompts `batch-prompt-jobs` | screen | 17 | built | `prompt-libraries` | 1 of 2 | Run thousands of requests cheaply and fetch the results later |
| Tidy a graph `canvas-tidy-tools` | component | 17 | built | `large-flowchart-tools` | 4 of 4 | Line boxes up, frame them and find one |
| Commit message helper `commit-message-help` | component | 17 | built | `pull-requests` | 1 of 2 | A short clear note about a change |
| Parts a comparison should ignore `comparison-ignore-parts` | component | 17 | built | `software-testing` | 1 of 1 | Leaves out values that differ on every run, such as times and numbers, so that only real changes show up |
| Component tree inspector `component-tree-inspector` | screen | 17 | built | `browser-dev-tools` | 1 of 2 | Parts of a running app with their values |
| Still there check `confirm-presence` | component | 17 | built | `agent-controls` | 1 of 2 | A long run stops unless a person confirms |
| A tool controls this window `debug-in-control-banner` | component | 17 | built | `agent-controls` | 1 of 3 | Say that something else steers the browser, and end it |
| Fact box from a public dataset `fact-box-from-a-public-dataset` | component | 17 | built | `live-values-in-documents` | 1 of 1 | Fills a list from a live feed |
| Say what a command will do `git-readback` | component | 17 | built | `dangerous-command-warnings` | 1 of 3 | The effect of a risky step in words before it runs |
| Graph database explorer `graph-database-explorer` | screen | 17 | built | `linked-data-explorers` | 3 of 3 | Query, then open nodes to follow links |
| JSON as a diagram `json-diagram` | component | 17 | built | `linked-data-explorers` | 2 of 2 | See nested data as boxes and lines |
| Set-up, run and clean-up scripts `lifecycle-scripts` | component | 17 | built | `local-development-setup` | 2 of 2 | Commands a project runs when a working copy is made, started and removed |
| Load test report `load-test-report` | screen | 17 | built | `reliability-reports` | 1 of 3 | How speed holds when many people come |
| Controls in a notebook `notebook-inputs` | component | 17 | built | `data-notebooks` | 2 of 2 | Move a slider and results follow |
| Prompt checker `prompt-linting` | component | 17 | built | `prompt-checks` | 1 of 2 | Mark unclear parts of a prompt before it is sent |
| Queries of an app `query-panel` | component | 17 | built | `code-editors` | 1 of 1 | Data calls an app makes, with test and result |
| Resources of an app `resource-tree` | component | 17 | built | `servers-and-services` | 1 of 1 | What belongs to an app and what is ill |
| Robot episode replay `robot-episode-replay` | screen | 17 | built | `media-players` | 1 of 3 | Plays one robot run: camera views, joints and commands on one time line, to find the fault |
| Install a shared set-up `shared-setup-install` | flow | 17 | built | `plugin-managers` | 1 of 3 | Read what a bundle of agents, skills and connections holds, approve risky parts, fill in secrets |
| Sketch to picture `sketch-to-picture` | component | 17 | built | `ai-generators` | 1 of 2 | Turn a rough drawing into finished art |
| Sub-flow `sub-flow` | component | 17 | built | `large-flowchart-tools` | 2 of 2 | Fold steps into one reusable box |
| Test playback `test-trace-player` | screen | 17 | built | `automated-tests` | 1 of 2 | Step through a failed test with pictures |
| Attack test for an AI `ai-red-team` | screen | 16 | mapped |  | 0 of 2 | Try harmful questions and mark bad answers |
| Cherry-pick a change `cherry-pick` | component | 16 | mapped |  | 0 of 3 | Copy one finished change to another branch |
| Mark that a customer's AI is writing `customer-ai-agent-mark` | element | 16 | mapped |  | 0 of 1 | Shows on a support talk that a visitor's own AI agent, not a person, probably started it |
| Wanted and actual state of a device `device-twin` | component | 16 | mapped |  | 0 of 2 | Has the device done what was asked |
| AI emoji maker `emoji-maker` | component | 16 | mapped |  | 0 of 2 | Describe an emoji and choose one |
| Unsteady tests list `flaky-tests` | screen | 16 | mapped |  | 0 of 1 | Tests that pass and fail at random |
| Rewrite commits `interactive-rebase` | screen | 16 | mapped |  | 0 of 2 | Reorder, join or drop commits before sharing |
| Label agreement view `label-agreement-view` | screen | 16 | mapped |  | 0 of 0 | Where people differ, and the final choice |
| Label tool for video `label-tool-for-video` | screen | 16 | mapped |  | 0 of 0 | Boxes that move with keys between |
| Live values beside code `live-values-in-code` | component | 16 | mapped |  | 0 of 2 | See results next to the line that made them |
| Message topic browser `message-topic-browser` | screen | 16 | mapped |  | 0 of 3 | Live topics as a tree or list with last value and rate, and a box to send one |
| Prompt canvas for pictures `prompt-canvas` | screen | 16 | mapped |  | 0 of 3 | Steer a result by placing and blending prompts on a board |
| Robot run console `robot-console` | screen | 16 | mapped |  | 0 of 0 | Bots, queue and failures |
| Versions as a tree `sketch-branches` | component | 16 | mapped |  | 0 of 1 | Each try grows from another; go back to any |
| Table size and partitions view `table-size-and-partitions-view` | component | 16 | mapped |  | 0 of 0 | Rows, size and parts by date |
| Unsaved database work `transaction-controls` | component | 16 | mapped |  | 0 of 1 | Keep or drop changes before they count |
| When a voice assistant stops and waits `voice-agent-turn-taking` | component | 16 | mapped |  | 0 of 2 | Set how easily callers can interrupt a speaking bot and how much background noise it ignores |
| AI 3D object maker `ai-3d-maker` | screen | 15 | mapped |  | 0 of 2 | Describe an object, turn it round, ask for changes |
| Animation inspector `animation-inspector` | component | 15 | mapped |  | 0 of 2 | Slow down motion and change its curve |
| Cloud misconfigurations `cloud-posture` | screen | 15 | mapped |  | 0 of 0 | What is set up unsafely, where and how to fix it |
| Same screen on many devices `device-farm-results` | screen | 15 | mapped |  | 0 of 1 | Find where a page breaks |
| WHOIS lookup `domain-owner-lookup` | component | 15 | mapped |  | 0 of 0 | Registrar, dates, servers and contact of a domain |
| Editor profiles `editor-profiles` | component | 15 | mapped |  | 0 of 2 | Switch whole sets of settings by kind of work |
| Merge queue `merge-queue` | screen | 15 | mapped |  | 0 of 3 | Changes wait in line and are tested together |
| Teach a movement from a video `motion-from-video` | flow | 15 | mapped |  | 0 of 2 | Upload a clip, check the chosen part beside the figure and its pace, then train on it |
| Network device scanner `network-device-scanner` | screen | 15 | mapped |  | 0 of 5 | Find everything connected to a network, with address, maker and what is new |
| Pinned test data `pinned-test-data` | element | 15 | mapped |  | 0 of 1 | Keep one result to go on building with |
| Rightsizing advice `resize-advice` | component | 15 | mapped |  | 0 of 2 | Machines that do little, a smaller size for each, and what that saves |
| Build machines list `runners-list` | screen | 15 | mapped |  | 0 of 1 | Which machines are free, busy or lost |
| Website security grade `server-security-grade` | page | 15 | mapped |  | 0 of 0 | Letter grade for a site's encryption or headers, with what to mend |
| Test with simulated users `simulated-user-test` | screen | 15 | mapped |  | 0 of 2 | Many pretend users try a page; see where they fail |
| Socket message log `socket-log` | component | 15 | mapped |  | 0 of 1 | Lines sent and received on an open connection |
| Stacked changes `stacked-changes` | component | 15 | mapped |  | 0 of 3 | Small changes that build on each other |
| Stored data inspector `storage-inspector` | screen | 15 | mapped |  | 0 of 1 | What a site keeps in the browser |
| Subnet calculator `subnet-calculator` | component | 15 | mapped |  | 0 of 2 | Type a network and see its range and size, and split or join it |
| System services manager `system-services-manager` | screen | 15 | mapped |  | 0 of 3 | Programs that run in the background: state, start with the machine, stop, restart |
| Vulnerability page (CVE) `vulnerability-page` | page | 15 | mapped |  | 0 of 0 | What it is, how bad, which versions, whether it is used, and the fix |
| Watch window for chosen values `watch-window` | component | 15 | mapped |  | 0 of 3 | Keep a few values picked from anywhere in view, to see and change them while you work |
| Attack surface list `attack-surface` | screen | 14 | mapped |  | 0 of 0 | Things found from outside |
| Database copies `database-branches` | screen | 14 | mapped |  | 0 of 1 | Try a change on a copy and compare |
| Open connections and locks `database-sessions` | screen | 14 | mapped |  | 0 of 2 | Who blocks whom, and end one |
| Messages passing through a flow `dataflow-debug` | component | 14 | mapped |  | 0 of 2 | See what passes, when and from where |
| Deprecate or withdraw a release `deprecate-release` | component | 14 | mapped |  | 0 of 3 | Warn users of a bad or old version, name a better one, or pull it |
| DNS propagation check `dns-check-worldwide` | component | 14 | mapped |  | 0 of 2 | Whether a changed domain record has arrived in each part of the world |
| Drive bay view `drive-bay-view` | component | 14 | mapped |  | 0 of 2 | Disks in their slots with health, role and which light to blink before you pull one |
| What an embedded page may do `embed-permissions` | component | 14 | mapped |  | 0 of 1 | Limit camera, pop-ups and forms of a framed page |
| Map of meaning `embedding-map` | component | 14 | mapped |  | 0 of 5 | Texts as points; near means alike |
| Export a model as code `export-model-as-code` | flow | 14 | mapped |  | 0 of 3 | Turn a thing built by hand on screen into source code that runs elsewhere |
| Function block editor `function-block-editor` | screen | 14 | mapped |  | 0 of 1 | Wire blocks that steer a machine |
| IP address plan `ip-plan` | screen | 14 | mapped |  | 0 of 0 | Used and free addresses |
| Engine picker `kernel-picker` | component | 14 | mapped |  | 0 of 1 | Choose, stop or restart what runs the code |
| Label tool for sound `label-tool-for-sound` | screen | 14 | mapped |  | 0 of 0 | Mark parts of a wave and name them |
| Ladder logic `ladder-logic` | screen | 14 | mapped |  | 0 of 2 | Rows of contacts and coils that steer a machine |
| Load balancer pool `load-balancer-pool` | screen | 14 | mapped |  | 0 of 2 | Servers in a pool with health, share and traffic; take one out gently |
| Memory view `memory-view` | screen | 14 | mapped |  | 0 of 3 | What takes the room, and who holds it |
| Notebook contents and order `notebook-contents` | component | 14 | mapped |  | 0 of 2 | Jump by heading and see which cell needs which |
| Traffic capture `packet-capture` | screen | 14 | mapped |  | 0 of 3 | See every message on the wire and open one |
| Keep the data of a step for testing `pin-step-data` | element | 14 | mapped |  | 0 of 2 | Holds the result of one step of a flow, so later steps can be tried without running it again |
| Response playbook canvas `response-playbook` | screen | 14 | mapped |  | 0 of 0 | Steps with checks and people |
| Traceroute view `route-hops-view` | component | 14 | mapped |  | 0 of 4 | Each step on the way with its delay and losses |
| Sampling and split tool `sampling-and-split-tool` | component | 14 | mapped |  | 0 of 0 | Share or count to take |
| Serial monitor `serial-monitor` | screen | 14 | mapped |  | 0 of 2 | Lines from a board, as text or curve |
| Visual analysis workflow `statistics-workflow` | screen | 14 | mapped |  | 0 of 1 | Wire loading, cleaning and models without code |
| Unsafe package stopped `unsafe-package-block` | component | 14 | mapped |  | 0 of 3 | Stops an install because the package is known as harmful or is too new, and says what to do |
| Commands from the address bar `address-bar-commands` | component | 13 | mapped |  | 0 of 1 | A keyword and text run an add-on |
| Notes that stay on moving code `annotations-that-survive` | component | 13 | mapped |  | 0 of 2 | A note keeps its place when the code changes |
| Array viewer `array-viewer` | component | 13 | mapped |  | 0 of 0 | Large grid of numbers with colours, and a picker for the slice of further dimensions |
| Benchmark result of a computer `computer-benchmark-result` | page | 13 | mapped |  | 0 of 0 | One score, its parts, and where it stands among similar machines |
| Classification threshold tuner `decision-threshold-tuner` | component | 13 | mapped |  | 0 of 0 | Slide the cut-off and see right and wrong cases and cost change |
| Take a server out of rotation `drain-server` | component | 13 | mapped |  | 0 of 3 | No new work goes to it, running work ends, then it is safe to stop |
| Hex viewer `hex-viewer` | screen | 13 | mapped |  | 0 of 4 | Bytes, text and place side by side |
| Label tool for time series `label-tool-for-time-series` | screen | 13 | mapped |  | 0 of 0 | Drag over a graph and name the part |
| Log parsing rule `log-parsing-rule` | component | 13 | mapped |  | 0 of 3 | Mark parts of a sample line or write a pattern and see which lines match |
| Work put aside `stash-list` | component | 13 | mapped |  | 0 of 1 | Unfinished changes to take up again |
| Threat model diagram `threat-model-diagram` | screen | 13 | mapped |  | 0 of 2 | Parts, data flows and trust borders of a system, with threats and answers on each |
| Other words the AI could have used `word-alternatives` | component | 13 | mapped |  | 0 of 2 | Open a word and see the runners-up |
| Attack path `attack-path-graph` | component | 12 | mapped |  | 0 of 2 | How a weak spot could reach the data |
| Cloud commitment planner `commitment-planner` | component | 12 | mapped |  | 0 of 0 | Slide a promise of steady use against past use and see saving and waste |
| Data drift report `data-drift-report` | page | 12 | mapped |  | 0 of 0 | Each input then and now, with how far it moved and an alarm level |
| Detection rule editor `detection-rule-editor` | screen | 12 | mapped |  | 0 of 2 | Say what counts as an attack, try it on past days, see false alarms |
| Encryption key rotation `key-rotation` | screen | 12 | mapped |  | 0 of 0 | Keys, age, replace and retire |
| Email header analyser `mail-header-reader` | component | 12 | mapped |  | 0 of 0 | Paste the raw head of a mail; see its way, delays and failed checks |
| Rolling restart `rolling-restart` | flow | 12 | mapped |  | 0 of 0 | Restarts machines in small batches and stops when one does not come back |
| Storage lifecycle rules `storage-age-rules` | component | 12 | mapped |  | 0 of 2 | After so many days move files to cheaper storage or delete them |
| CVSS calculator `vulnerability-severity-calculator` | component | 12 | mapped |  | 0 of 0 | Pick how it can be used and what it harms; a score from 0 to 10 follows |
| Scripts around a request `api-scripts` | component | 11 | mapped |  | 0 of 2 | Small code before and after a call |
| Attack technique matrix `attack-matrix` | screen | 11 | mapped |  | 0 of 0 | Which attack methods are covered |
| Mail blocklist check `blocklist-check` | component | 11 | mapped |  | 0 of 0 | Looks up an address or domain in many spam lists and how to get off |
| Chaos experiment `chaos-experiment` | flow | 11 | mapped |  | 0 of 2 | Pick a fault, where, how long and when to stop, then watch what happens |
| Compute job submission `compute-job-form` | flow | 11 | mapped |  | 0 of 2 | Script, cores, memory and hours for a job, with its likely start |
| Reshape data by hand `data-reshape-by-hand` | component | 11 | mapped |  | 0 of 2 | Drag and select; the code is written for you |
| Working circuit in a page `embedded-circuit` | component | 11 | mapped |  | 0 of 2 | Wires and parts that run beside the text |
| Typed call client `grpc-client` | screen | 11 | mapped |  | 0 of 1 | Choose a method and fill its fields |
| Hand and face tracking overlay `hand-and-face-tracking-overlay` | component | 11 | mapped |  | 0 of 0 | Points on a hand or face |
| Label tool for point clouds `label-tool-for-point-clouds` | screen | 11 | mapped |  | 0 of 0 | Boxes in space with top and side views |
| Site guide for AI readers `machine-readable-site-file` | page | 11 | mapped |  | 0 of 2 | A plain text page that tells AI crawlers what is where |
| Story keyframes `narrative-keyframes` | component | 11 | mapped |  | 0 of 1 | Fix the main moments and let the AI write between them |
| Malware sandbox report `sandbox-report` | page | 11 | mapped |  | 0 of 3 | A file is run in a safe place; verdict, screenshots, processes and contacts |
| Seed control `seed-control` | element | 11 | mapped |  | 0 of 1 | Same number, same picture; roll for another |
| Latency matrix `site-delay-matrix` | component | 11 | mapped |  | 0 of 0 | Grid of places by places with the delay and losses of each link |
| Camera calibration `camera-calibration` | flow | 10 | mapped |  | 0 of 2 | Show a printed pattern from several sides so software knows how a camera sees |
| Computing cluster queue and nodes `compute-cluster-map` | screen | 10 | mapped |  | 0 of 2 | Which nodes are free, which jobs hold them and what waits |
| Machine code view `disassembly-view` | screen | 10 | mapped |  | 0 of 1 | Machine code beside the source line that made it |
| Event storming board `event-storming-board` | screen | 10 | mapped |  | 0 of 0 | Sticky notes in time order: what happened, who asked, which rule, which part of the system |
| Forensic timeline `forensic-timeline` | screen | 10 | mapped |  | 0 of 0 | File, sign-in and network events in order |
| Metric cardinality explorer `metric-series-count` | screen | 10 | mapped |  | 0 of 0 | Measures ranked by how many series their labels make, and who uses them |
| Network policy matrix `network-matrix` | screen | 10 | mapped |  | 0 of 0 | Which group may reach which |
| Spectral or signal table with traces `spectral-or-signal-table-with-traces` | screen | 10 | mapped |  | 0 of 0 | Rows of signals each with a small graph |
| Speech viewer `speech-viewer` | component | 10 | mapped |  | 0 of 3 | Shows as text what a screen reader says, for testers and sighted helpers |
| Threat indicator lookup `threat-lookup` | screen | 10 | mapped |  | 0 of 0 | Address or file print to a verdict |
| Trace sampling rules `trace-sampling-rules` | component | 10 | mapped |  | 0 of 0 | Rules and shares that decide what is stored, with what that costs |
| Control flow graph `control-flow-graph` | component | 9 | mapped |  | 0 of 0 | Blocks of machine code with arrows for each jump |
| Crash decoding files `crash-symbols` | screen | 9 | mapped |  | 0 of 1 | Is the readable code there for each version |
| Open connections and ports list `open-connections-list` | screen | 9 | mapped |  | 0 of 2 | Which program talks to which address now, and end the connection |
| Pen marks on code `pen-edits-on-code` | component | 9 | mapped |  | 0 of 1 | Strike and circle code to change it |
| Chip pin picker `pin-assignment` | component | 9 | mapped |  | 0 of 2 | Decide what each leg of a chip does |
| Rules drawn as areas `policy-map` | component | 9 | mapped |  | 0 of 1 | See which cases a rule covers and which fall between |
| Threads of a stopped program `program-threads-list` | component | 9 | mapped |  | 0 of 2 | Every thread with its state and place, to pick the one to look at |
| Bits and registers `register-view` | component | 9 | mapped |  | 0 of 2 | Read a number bit by bit with names |
| Request fuzzing tool `request-value-trials` | screen | 9 | mapped |  | 0 of 0 | Mark places in a request, give lists of values, and sort the answers by odd ones |
| Wi-Fi channel graph `wifi-channel-graph` | component | 9 | mapped |  | 0 of 3 | Which networks nearby share a channel, and which channel is free |
| Binary structure view `binary-structure-view` | component | 8 | mapped |  | 0 of 0 | Named parts of a file with their bytes |
| Clock tree set-up `clock-tree-setup` | component | 8 | mapped |  | 0 of 0 | Sources, dividers and switches of a chip's clocks with the speed at each branch |
| Call a smart contract by hand `contract-read-write` | component | 8 | mapped |  | 0 of 2 | List of a contract's functions with fields, to read values or send a change |
| Data centre floor heat `data-centre-heat` | screen | 8 | mapped |  | 0 of 0 | Racks by heat and power |
| Read this data as `decode-as` | component | 8 | mapped |  | 0 of 2 | Tell a tool to read unknown data as a kind you choose, and keep the rule |
| BGP looking glass `looking-glass` | page | 8 | mapped |  | 0 of 0 | Ask a far router which way it would send traffic |
| Move where the program goes on `move-execution-point` | element | 8 | mapped |  | 0 of 2 | While a program is stopped, drag the arrow to another line and go on from there |
| Quantum circuit editor `quantum-circuit` | screen | 8 | mapped |  | 0 of 2 | Put gates on wires and see the chances |
| Static timing report `timing-path-report` | component | 8 | mapped |  | 0 of 0 | Paths through a chip that arrive too late, with each delay on the way |
| Folders to search for source files `source-folders` | component | 7 | mapped |  | 0 of 3 | List of places where a tool looks for the source of a program, in order |
| Open a crash dump `crash-dump-opener` | component | 6 | mapped |  | 0 of 2 | Loads the memory left by a crashed program to see where it stopped |
| What to do at each signal `signal-handling-table` | component | 5 | mapped |  | 0 of 2 | Per signal or fault: stop, only tell, or let the program have it |
| Same object shown twice `same-object-twice` | element | 4 | mapped |  | 0 of 0 | Finds that two shown values are one place in memory and draws them once |
