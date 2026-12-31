# Status: forms-access

Generated from `map/forms-access.json` and the files. Mapped: we know it exists. Built: it is live here. Reviewed: agents tested it. Back to [all areas](../status.md).

| Piece | Kind | Usefulness | Status | Where | Ways built | What it is for |
|---|---|---|---|---|---|---|
| Sign-in `sign-in` | page | 97 | reviewed | `sign-in` | 10 of 17 | Let a known person into their account |
| Form layout `form-layouts` | layout | 94 | reviewed | `form-layouts` | 10 of 13 | Arrange labels, fields, groups and buttons so that a form is easy to fill |
| Form validation `form-validation` | flow | 90 | reviewed | `form-validation` | 8 of 10 | Tell people what is wrong, when it helps them and where they can fix it |
| Sign-up `sign-up` | flow | 90 | reviewed | `sign-up` | 9 of 14 | Make a new account with as few questions as possible |
| Form field with label, help and error `form-field` | component | 88 | reviewed | `text-fields` `field-labels` | 6 of 6 | Label, input, hint and error as one unit that belongs together |
| Error message on a field `field-error` | element | 86 | reviewed | `form-validation` | 2 of 4 | Say what is wrong with one field and how to mend it |
| Multi-step form `multi-step-forms` | flow | 82 | reviewed | `multi-step-forms` | 7 of 8 | Split a long form into ordered parts with a clear way back |
| Password reset `account-recovery` | flow | 80 | reviewed | `account-recovery` | 2 of 5 | Get back in with a new password when the old one is forgotten |
| Saving changes `saving-changes` | flow | 79 | reviewed | `saving-changes` `sync-presence` | 8 of 10 | Keep what was edited, and show that it was kept |
| Verify your email address `email-verification` | flow | 78 | built | `connect-and-verify` | 2 of 5 | Prove that an email address belongs to the person |
| Two-factor check `extra-checks` | flow | 78 | reviewed | `extra-checks` | 5 of 8 | Ask for a second proof after the password |
| Line items and repeating rows `line-items` | section | 78 | reviewed | `line-items` | 7 of 7 | Enter several similar lines, such as products on an invoice, and see the total |
| Setup checklist `setup-checklists` | component | 77 | reviewed | `setup-checklists` | 5 of 5 | List what is left to do before the product is useful |
| Social sign-in button `social-sign-in-button` | component | 77 | built | `sign-in` | 0 of 4 | Button that names an outside account |
| Create or edit page `edit-page` | page | 74 | reviewed | `form-layouts` | 4 of 7 | A form or full page to make or change one record |
| Form buttons `form-actions` | component | 74 | reviewed | `saving-changes` `buttons` | 3 of 4 | Save, cancel and other actions at the end of a form or always in view |
| Form sent confirmation `form-sent` | page | 74 | built | `form-sent-pages` | 5 of 5 | Say that it arrived, give a reference and tell what happens next |
| Sign-in page design `sign-in-page-designs` | screen | 73 | built | `sign-in-page-designs` | 5 of 5 | The look of the page around the sign-in form |
| Accept an invitation `invitation-acceptance` | flow | 72 | reviewed | `sign-up` | 2 of 3 | See who invited you and to what, then join |
| Payment details form `payment-fields` | flow | 72 | reviewed | `payment-fields` | 9 of 10 | Enter or choose how to pay: card, wallet or bank account |
| Required and optional marks `required-optional-marks` | element | 72 | built | `field-labels` | 4 of 4 | Show which fields must be filled and which can stay empty |
| Sign-in dialog over the page `sign-in-dialog` | component | 72 | built | `sign-in-walls` | 3 of 5 | Sign in or join without losing the page you were on |
| Conditional fields `conditional-fields` | component | 70 | reviewed | `choice-lists` `read-only-forms` | 5 of 5 | Show a question only when an earlier answer makes it needed |
| Error summary `error-summary` | component | 70 | reviewed | `form-validation` `banners` | 3 of 5 | List all mistakes at the top of a form, with links to the fields |
| First-run questions and set-up `first-run` | flow | 70 | reviewed | `first-run` | 7 of 9 | Ask a few things at the start and shape the product to the answers |
| Form in a side panel `form-in-side-panel` | component | 70 | reviewed | `form-layouts` `drawers` | 2 of 5 | Edit one item while the list behind stays in view |
| Form section or fieldset `form-section` | section | 70 | reviewed | `form-layouts` | 2 of 4 | Group related fields under one title inside a longer form |
| Sign out `sign-out` | flow | 70 | reviewed | `switchers` | 2 of 5 | Leave the account here or on every device, without losing work |
| Account switcher `account-switcher` | component | 68 | reviewed | `switchers` | 3 of 6 | Change to another signed-in account without signing out |
| Read-only and disabled form `read-only-forms` | section | 68 | built | `read-only-forms` | 7 of 7 | Show the values of a form to someone who may not, or not yet, change them |
| Add another (repeating group) `repeating-group` | component | 68 | reviewed | `line-items` | 4 of 10 | Enter the same set of fields for as many items as needed |
| Session timeout warning `session-timeout` | component | 68 | reviewed | `account-recovery` | 2 of 6 | Warns before signing someone out and lets them stay |
| Set up two-factor sign-in `two-factor-setup` | flow | 68 | reviewed | `extra-checks` | 1 of 4 | Add a second proof to an account and prove that it works |
| Check your answers page `review-answers` | page | 66 | reviewed | `multi-step-forms` | 2 of 3 | Show every answer with a change link before it is sent |
| Unsaved changes warning `leave-page-warning` | component | 64 | reviewed | `saving-changes` | 1 of 5 | Stop people losing edits when they leave or close |
| Set-up wizard `setup-wizard` | flow | 64 | reviewed | `multi-step-forms` `setup-checklists` | 3 of 5 | Lead through the settings a product needs before it can run |
| Create a workspace `create-workspace` | flow | 62 | built | `workspace-setup` | 4 of 6 | Name a shared space, choose its address and invite the first people |
| Focus mark `focus-ring` | element | 62 | built | `keyboard-focus` | 5 of 6 | Shows where the keyboard is |
| Language and region picker `language-region-pickers` | component | 62 | reviewed | `language-region-pickers` | 5 of 5 | Choose language, country, currency or time zone |
| Rule and condition builder `rule-builders` | component | 62 | reviewed | `rule-builders` | 7 of 7 | Say when something should count or happen, without code |
| Session expired `session-expired` | screen | 62 | reviewed | `account-recovery` | 1 of 2 | Say that the sign-in ended, and carry on at the same place after signing in |
| Survey form `survey` | flow | 62 | reviewed | `surveys` `choice-lists` | 7 of 7 | Ask a longer set of questions, with sections and paths that depend on answers |
| Welcome screen `welcome-screen` | screen | 62 | built | `first-run` | 0 of 5 | Greet a new person and offer one good first step |
| Workspace chooser after sign-in `workspace-chooser` | screen | 62 | reviewed | `switchers` | 2 of 3 | Pick which organisation to enter, or find and join one |
| Bot check (CAPTCHA) `bot-check` | component | 60 | built | `bot-checks` | 7 of 8 | Keep robots out of a form without making people prove much |
| Asking for a device permission `device-permission-prompts` | flow | 60 | reviewed | `device-permission-prompts` | 6 of 7 | Ask for camera, place, microphone or messages at the right moment |
| Enquiry and quote request form `enquiry-form` | flow | 60 | built | `enquiry-forms` | 5 of 5 | Tell a business what is wanted and learn what happens next and when |
| Focus trap `focus-trap` | component | 60 | built | `keyboard-focus` | 0 of 0 | Keeps keyboard focus inside an open layer |
| Sign in to continue (login wall) `login-wall` | screen | 60 | built | `sign-in-walls` | 3 of 4 | Hold content or an action back until people sign in, and say why |
| Form on a phone `mobile-form` | flow | 60 | reviewed | `text-fields-on-phone` | 1 of 3 | Fill a form with the right keyboard, a next key and the field always in view |
| Request access `request-access` | flow | 59 | reviewed | `share-dialogs` `error-pages` | 3 of 6 | Ask the owner to let you in, and hear the answer |
| Change password `change-password` | flow | 58 | reviewed | `profile-security` | 1 of 4 | Set a new password while signed in |
| Check your email screen `check-your-email` | screen | 58 | built | `sign-in-messages` | 4 of 4 | Say where the link went, and what if nothing arrives |
| Hidden text for screen readers `hidden-text-for-screen-readers` | component | 58 | built | `screen-reader-text` | 1 of 1 | Text only assistive technology reads |
| Save and come back later `save-and-return` | flow | 58 | reviewed | `multi-step-forms` | 4 of 4 | Leave a long form half done and carry on another day or device |
| Confirm it is you before a risky step `step-up-check` | flow | 58 | reviewed | `extra-checks` | 1 of 3 | Ask for a fresh proof just before money, secrets or deletion |
| Task list page for a long application `task-list-form` | page | 58 | reviewed | `multi-step-forms` | 2 of 3 | Show the parts of a long form with their state, done in any order |
| Allow an app to use your account `app-authorisation` | screen | 57 | built | `app-authorisation` | 8 of 8 | Say what another app may see and do, then allow or refuse it |
| Form builder `form-builders` | flow | 57 | built | `form-builders` | 7 of 10 | Make a form from questions, order and rules without code |
| Verify a phone number `phone-verification` | flow | 57 | built | `connect-and-verify` | 3 of 4 | Prove that a phone number belongs to the person |
| Create a passkey `passkey-setup` | flow | 56 | built | `sign-in` | 2 of 4 | Offer a passkey and store it |
| Password-protected page `password-protected-page` | page | 56 | built | `shared-item-pages` | 1 of 4 | Open one page, file or site with a shared password or code |
| Product tour `product-tours` | component | 56 | built | `product-tours` | 7 of 9 | Show new people where things are, in the product itself |
| Permission explanation before the prompt `permission-priming` | component | 55 | reviewed | `device-permission-prompts` | 2 of 5 | Explain why access is needed before the system asks |
| Recovery codes `recovery-codes` | component | 55 | reviewed | `extra-checks` | 2 of 4 | Give codes to keep for the day the phone is lost |
| Account locked or suspended `account-locked` | screen | 54 | built | `sign-in-messages` | 3 of 4 | Say why sign-in is blocked, for how long and what to do |
| Role or account type choice `account-type-choice` | component | 54 | built | `sign-up` | 2 of 3 | Ask who someone is, so that the right path and fields follow |
| Create a missing item inside a form `create-within-a-form` | flow | 54 | reviewed | `comboboxes` | 1 of 3 | Make the customer or product that is missing without losing the form |
| Duplicate record warning `duplicate-warning` | component | 54 | reviewed | `form-validation` | 2 of 4 | Say that this may exist already before a second one is made |
| Link expired or used already `link-expired` | page | 54 | built | `sign-in-messages` | 3 of 6 | Say that a sign-in, reset or invite link no longer works, and send a new one |
| Prefilled form `prefilled-form` | component | 54 | reviewed | `form-layouts` | 1 of 4 | Show what is already known, to confirm or correct |
| Start from a template `template-choice` | section | 54 | reviewed | `first-run` `template-gallery-pages` | 2 of 3 | Begin with a ready set-up instead of an empty page |
| Address block `address-block` | component | 52 | built | `text-links` | 0 of 0 | Address shown by country rules, with a map link |
| Card number field `card-number-field` | component | 52 | built | `payment-fields` | 0 of 3 | Type card, date and code without mistakes |
| Browser autofill and saved logins `field-autofill` | component | 52 | built | `field-helpers` | 1 of 5 | Offer saved names, addresses, cards and passwords at the field |
| Import error review `import-errors` | section | 52 | reviewed | `imports-exports` | 2 of 3 | Show the rows that did not fit, to fix or skip |
| Account recovery without the usual proof `lost-access-recovery` | flow | 52 | built | `account-recovery` | 1 of 6 | Get back in when phone, email or passkey is gone |
| Keep me signed in and trust this device `remember-device` | component | 52 | reviewed | `sign-in` | 3 of 3 | Choose how long to stay signed in on this device |
| Sample data or demo workspace `sample-data` | flow | 52 | reviewed | `first-run` | 2 of 4 | See the product full before adding your own things |
| Was this you? Sign-in alert `suspicious-sign-in` | flow | 52 | built | `sign-in-messages` | 4 of 7 | Find out if a sign-in was mine, and make the account safe if not |
| Checker or calculator `checkers-calculators` | flow | 51 | reviewed | `checkers-calculators` | 7 of 8 | Answer a few questions and get a number or an answer at once |
| Company details step `business-details-setup` | flow | 50 | built | `workspace-setup` | 2 of 3 | Collect name, tax number and address of a firm |
| Sign in a TV or terminal with a code `device-code-sign-in` | flow | 50 | reviewed | `sign-in-on-tv` `sign-in-on-terminal` `app-authorisation` | 3 of 7 | The device shows a code or QR, and you finish signing in on your phone |
| Identity verification (ID and selfie) `identity-checks` | flow | 50 | built | `identity-checks` | 10 of 13 | Prove who someone is with a document, a face or official records |
| Signed out page `signed-out-page` | page | 50 | built | `sign-in-messages` | 1 of 3 | Confirm that the account was left, and offer a way back |
| Application status page `application-status` | page | 48 | reviewed | `sign-up` `status-trackers` | 3 of 7 | Follow something you applied for until it is decided |
| Create your first project `create-first-project` | flow | 48 | reviewed | `first-run` `empty-states` | 3 of 4 | Make the first real thing with a little help |
| Developer quickstart `developer-quickstart` | flow | 48 | built | `first-run` | 1 of 9 | Get the first event or request from my own code in minutes |
| Start a free trial `free-trial-start` | flow | 48 | built | `trial-status` | 3 of 4 | Begin a trial knowing when it ends and what happens then |
| Fill a form from text or a file `paste-to-fill` | flow | 48 | built | `paste-to-fill` | 4 of 5 | Turn an email, a document or spoken words into filled fields |
| Sign-in failed or refused `sign-in-failed` | page | 48 | built | `sign-in-messages` | 1 of 4 | Say why a sign-in at a provider or company did not work, and what else is possible |
| Warning that lets you go on `soft-warning` | component | 48 | reviewed | `form-validation` | 1 of 1 | Something looks odd but you may go on |
| Voice input `voice-input-fields` | component | 48 | reviewed | `voice-input-fields` `prompt-boxes` | 4 of 9 | Speak instead of typing |
| Account already exists `account-exists-already` | flow | 46 | built | `sign-in-messages` | 1 of 3 | Say that this email has an account that signs in another way |
| Connect your data during set-up `connect-data-step` | component | 46 | reviewed | `first-run` `integrations` `imports-exports` | 3 of 4 | Link the outside account that makes the product useful |
| Double submit guard `double-submit-guard` | component | 46 | reviewed | `buttons` | 1 of 3 | Stop the same form from being sent twice |
| Introduction slides `intro-carousel` | section | 46 | reviewed | `first-run` | 2 of 4 | A few swipe pages that say what an app does |
| PIN entry `pin-field` | component | 46 | built | `id-number-fields` | 1 of 3 | Enter a secret number you know, on a keypad |
| Choose which service to sign in to `sign-in-destination-chooser` | page | 46 | built | `entry-gates` | 2 of 3 | Lists separate systems of one firm, so people reach the right sign-in |
| Age check `age-gate` | component | 45 | built | `entry-gates` | 4 of 6 | Ask for age, or proof of it, before showing something |
| Interest picker `interest-picker` | component | 45 | reviewed | `first-run` | 1 of 6 | Press topics or teams you like, to shape the start |
| One-tap sign-in card `one-tap-sign-in` | component | 45 | built | `sign-in` | 1 of 3 | Offer the account the browser already has, in a small card |
| Who is using it? `profile-picker` | screen | 45 | built | `entry-gates` | 1 of 6 | Choose a person at the start of a shared app or device |
| Application form `application-form` | flow | 44 | reviewed | `sign-up` `multi-step-forms` | 2 of 4 | Apply for a place, grant, loan or licence |
| Fingerprint or face prompt `biometric-prompt` | component | 44 | reviewed | `extra-checks` `sign-in` | 2 of 4 | Confirm a person with the device's own check |
| Calculator `calculator` | screen | 44 | reviewed | `checkers-calculators` | 7 of 21 | Keys and display with history |
| Getting started page `getting-started-page` | page | 44 | reviewed | `setup-checklists` | 1 of 3 | One page with first steps, short lessons and help, open as long as needed |
| Import result `import-result` | section | 44 | built | `imports-exports` | 1 of 4 | Say how many rows came in, were skipped or failed, and how to undo it |
| Members-only content `members-only-content` | section | 44 | built | `sign-in-walls` | 3 of 3 | Show part of a page only to some people, and tell the others how to get it |
| Why we ask this `privacy-note` | section | 44 | built | `form-layouts` | 3 of 3 | Say beside a field why it is needed and how it is kept |
| Backdate an entry `backdate-entry` | component | 42 | built | `date-time-fields` | 1 of 2 | Records something now that happened earlier, keeping both times |
| Form logic editor `form-logic` | component | 42 | built | `form-builders` | 2 of 3 | Set which question follows which answer |
| Quiz or test `quizzes` | flow | 42 | built | `quizzes` | 6 of 9 | Answer questions and learn how well you did |
| Too many tries `rate-limit-notice` | component | 42 | built | `sign-in-messages` | 3 of 5 | Say when to try again after too many attempts |
| App or screen lock `screen-lock` | flow | 41 | reviewed | `account-recovery` `pattern-unlock-grid` | 1 of 7 | Hide a session until a code or face opens it |
| Sign in through the browser `browser-sign-in-handoff` | flow | 40 | built | `app-authorisation` | 1 of 3 | A desktop or phone app opens a web page to sign in, then takes the person back |
| Activate an account made for you `claim-account` | flow | 40 | built | `sign-up` | 1 of 3 | First sign-in for a customer or employee whose record exists already |
| Declaration of truth `declaration` | component | 40 | built | `signature-fields` | 2 of 3 | Confirm that the answers are true before sending |
| Form embedded in another site `embedded-form` | section | 40 | built | `form-builders` | 1 of 3 | Put a form made elsewhere into a page |
| Forgotten user name `forgot-username` | flow | 40 | built | `account-recovery` | 1 of 3 | Find which name or email an account uses |
| Form drawn from a schema `form-from-schema` | flow | 40 | built | `form-builders` | 1 of 3 | Show a usable form from a description of the data |
| Publish and share a form `form-publish-settings` | component | 40 | built | `form-builders` | 1 of 4 | Open a form to people: link, embed, dates and limits |
| Last used sign-in method `last-used-method` | component | 40 | reviewed | `sign-in` | 1 of 2 | Mark how someone signed in last time |
| Offer at the end of onboarding `onboarding-offer` | screen | 40 | reviewed | `first-run` `plan-pickers` | 2 of 3 | Show a plan once people have said what they want |
| Profile completeness `profile-completeness` | component | 40 | reviewed | `setup-checklists` | 2 of 8 | Show how much of a profile is filled in, and what is next |
| Staff sign-in on a shared device `shared-device-sign-in` | flow | 40 | reviewed | `account-recovery` `sign-in-on-tablet` `sign-in-on-panel` | 2 of 3 | Change the person quickly on a till, tablet or kiosk |
| Trouble signing in `sign-in-help` | page | 40 | built | `sign-in-messages` | 1 of 3 | Sort out why someone cannot get in, and send them to the right fix |
| Language choice at the start `start-language` | screen | 40 | built | `entry-gates` | 2 of 3 | Pick a language before anything else |
| Lead capture form builder `lead-capture-form-builder` | screen | 39 | built | `form-builders` | 0 of 0 | Makes a form that feeds leads |
| Security step demanded by the company `company-policy-enrolment` | flow | 38 | built | `extra-checks` | 1 of 3 | Set up what an employer requires before going on |
| Type it twice to confirm `confirm-field` | section | 38 | built | `field-helpers` | 2 of 3 | Ask for an email or account number again to catch typing mistakes |
| Contact details section `contact-details-section` | section | 38 | built | `field-helpers` | 3 of 4 | Name, email, phone and how to be reached, as one group |
| ID document scanner `id-document-scanner` | component | 38 | built | `camera-capture` | 1 of 1 | Photograph an identity document |
| Example file for an import `import-sample-file` | element | 38 | reviewed | `imports-exports` | 1 of 4 | Give a file with the right columns to fill in |
| Faces scale `mood-scale` | component | 38 | built | `health-diaries` | 1 of 6 | Say how you feel with a face |
| Accessibility issue report `accessibility-issue-report` | screen | 37 | built | `reading-settings` | 2 of 2 | Problem, place, fix |
| Continue on another device `device-handoff` | flow | 37 | reviewed | `identity-checks` `uploads` `signature-fields` | 3 of 8 | Carry on the same task on the phone or the computer |
| Pair a device `device-pairing` | flow | 37 | built | `device-pairing` | 0 of 8 | Connect a new accessory or gadget by code, camera or nearness |
| Join two accounts `account-linking` | flow | 36 | built | `account-changes` | 2 of 3 | Bring two sign-ins of one person together, with nothing lost |
| Get in with an invite code `beta-access` | flow | 36 | built | `releases` | 2 of 3 | Open a closed product with a code or as a tester |
| Child account set-up `child-account` | flow | 36 | built | `parental-controls` | 1 of 3 | Make and supervise an account for a child |
| Copy of what was sent `copy-of-answers` | component | 36 | built | `form-sent-pages` | 0 of 3 | Keep a record of a sent form |
| Correct and send again `correct-and-resubmit` | flow | 36 | built | `problem-reports` | 3 of 3 | Fix what was refused in a sent form |
| Submit a post or listing `front-end-submission` | flow | 36 | built | `content-moderation` | 1 of 4 | Let visitors send something to be checked before it is shown |
| Interactive tutorial `interactive-tutorial` | flow | 36 | built | `product-tours` | 3 of 5 | Learn by doing the real thing once; steps beside the work check what you did |
| Request for missing papers `missing-documents-request` | flow | 36 | reviewed | `uploads` | 1 of 2 | Ask for a document later, and take the upload |
| Form that works offline `offline-form` | flow | 36 | built | `sync-presence` | 2 of 3 | Fill a form without a connection and send it later |
| Report a problem in a place `report-problem` | flow | 36 | built | `problem-reports` | 4 of 6 | Tell those responsible about a fault, and see it get fixed |
| Welcome back after a long time `returning-user-welcome` | flow | 36 | built | `coming-back` | 3 of 3 | Help someone who comes back after months to find the thread |
| Skip the introduction `skip-onboarding` | component | 36 | built | `coming-back` | 2 of 3 | Let people pass the first steps and find them again later |
| Where to find a number `where-to-find-a-number` | component | 36 | built | `field-helpers` | 1 of 3 | Shows where on a letter or card a number is printed |
| Decision table `rule-table` | component | 35 | reviewed | `rule-builders` | 1 of 2 | Conditions and results as rows |
| Card scanner `card-scanner` | component | 34 | built | `payment-fields` | 1 of 1 | Read a payment card with the camera |
| Reason for a change `change-reason` | component | 34 | built | `saving-changes` | 2 of 4 | Ask why before a sensitive change is saved |
| Embedded calculator `embedded-calculator` | component | 34 | reviewed | `checkers-calculators` | 1 of 1 | Sums on the reader's own figures inside a page |
| Form closed or full `form-closed` | page | 34 | built | `closed-or-not-eligible-pages` | 4 of 4 | Say that a form takes no more answers, and what to do instead |
| Other ways than the online form `offer-another-route` | flow | 34 | built | `rebooking` | 2 of 3 | Offer phone, post, paper or in person to those who cannot use a form |
| Parental consent `parental-consent` | flow | 34 | built | `parental-controls` | 2 of 6 | Let a child ask, and a parent prove who they are and agree |
| Pause motion `pause-motion` | component | 34 | built | `single-job-buttons` | 1 of 1 | Stops moving things |
| Restore a closed account `reactivate-account` | flow | 34 | built | `coming-back` | 3 of 4 | Come back after closing or pausing an account |
| Form filled by several people `second-signer` | flow | 34 | reviewed | `multi-step-forms` | 2 of 4 | Each person fills and confirms a part of one form |
| Choose or change a PIN `set-pin` | flow | 34 | built | `id-number-fields` | 1 of 4 | Set a short code for a device, card or till, and repeat it once |
| You are all set `setup-finished` | section | 34 | built | `result-messages` | 2 of 4 | Close the set-up with a clear first thing to do |
| Touch gestures `touch-gestures` | component | 34 | built | `touch-gestures` | 4 of 4 | Finger moves as input |
| Tell us about a change `update-details-everywhere` | flow | 34 | built | `account-changes` | 1 of 1 | Change a detail once for several bodies |
| Complaint form `complaint-form` | flow | 33 | reviewed | `contact-pages` `form-layouts` | 2 of 3 | Send a formal complaint and get a number and a date |
| Join with a code `join-with-code` | flow | 33 | built | `polls` | 2 of 4 | Type a short code or scan to get into a room, class or game |
| Survey question step `survey-question-step` | screen | 33 | built | `multi-step-forms` | 0 of 0 | One question or test per screen |
| Client onboarding portal `client-onboarding` | flow | 32 | reviewed | `setup-checklists` `client-portal-pages` | 2 of 2 | Bring a new client through papers, signature, payment and first meeting |
| Family and household questions `family-relationships-question` | flow | 32 | built | `household-and-work-questions` | 4 of 4 | Say who lives together, children, and how they are related |
| Occupation and work history `occupation-question` | component | 32 | built | `household-and-work-questions` | 3 of 3 | Say what work someone does or did, with dates |
| Signed in somewhere else `signed-in-elsewhere` | screen | 32 | reviewed | `sign-in-messages` `profile-security` | 2 of 3 | Say that the account is in use on another device, and choose where to go on |
| Guided answer (decision tree) `smart-answer` | flow | 32 | reviewed | `help-centres` | 2 of 4 | Lead through questions to one answer that fits |
| Choose the look at the start `theme-choice-step` | component | 32 | reviewed | `profile-security` | 1 of 2 | Pick light, dark or colours during set-up |
| Move to a new version `upgrade-wizard` | flow | 32 | built | `about-and-version` | 1 of 4 | Prepare, check and move to a new version or plan with little risk |
| Tick each statement `acknowledgement-checklist` | component | 30 | built | `terms-consent` | 1 of 2 | Make sure that every point was seen before going on |
| Claim a business page `claim-listing` | flow | 30 | built | `business-profiles` | 2 of 8 | Prove that a listed business or profile is yours, and take it over |
| Sign in with a national identity `national-id-sign-in` | element | 30 | built | `sign-in` | 1 of 3 | Use the state's or bank's login for official services |
| Override a calculated value `override-calculated-value` | element | 30 | built | `dependent-fields` | 0 of 2 | Unlock a worked-out amount and type your own; lock it again and the rule fills it in |
| Preparing your plan screen `preparing-your-plan` | screen | 30 | built | `first-run` | 1 of 5 | Fill the wait after the questions by showing how the answers are used |
| Install an app or program `software-install` | section | 30 | built | `app-listings` | 1 of 6 | Choose place and options, then put a program on the device |
| Work email needed `work-email-required` | component | 30 | built | `personal-details-fields` | 1 of 2 | Ask for a company address and offer a way on without one |
| Screen reader announcement `screen-reader-announcement` | element | 29 | built | `screen-reader-text` | 5 of 6 | Says a change aloud to people who cannot see it |
| Wi-Fi sign-in page `captive-portal` | page | 28 | built | `entry-gates` | 1 of 4 | Get online in a hotel, café or office after agreeing or signing in |
| Add a fingerprint or face `fingerprint-enrolment` | flow | 28 | mapped |  | 0 of 3 | Scan a finger or face until the device knows it |
| Support needs and language `other-support-needs` | flow | 28 | built | `field-helpers` | 1 of 3 | Ask what help, format or interpreter someone needs to take part |
| Grown-up check `parental-gate` | component | 28 | built | `entry-gates` | 1 of 3 | A small task only adults manage before leaving a children's app |
| Placement test `placement-test` | flow | 28 | built | `quizzes` | 1 of 5 | Find the right level to start from, in a few minutes |
| Private details warning `private-data-warning` | component | 28 | built | `prompt-checks` | 2 of 4 | Notice card or identity numbers typed into open text |
| Reduced distraction mode `reduced-distraction` | component | 28 | reviewed | `app-shells` | 1 of 1 | Hides extras so people can focus |
| Confirm that a value is missing `confirm-value-missing` | element | 27 | built | `form-validation` | 1 of 1 | A required field may stay empty once someone says so and gives the reason |
| Unit converter `unit-converter` | component | 27 | built | `free-tool-pages` | 1 of 1 | Change one measure into another |
| Computer sign-in screen `computer-sign-in` | screen | 26 | mapped |  | 0 of 3 | Choose a person and get into the computer |
| Questions on a field `field-queries` | section | 26 | built | `problem-reports` | 2 of 3 | Ask and settle a doubt about one answer in a form |
| Book a set-up call `kickoff-call-step` | flow | 26 | reviewed | `calls-to-action` | 1 of 4 | Offer help from a person during set-up |
| What changed since last time `previous-answer-compare` | component | 26 | built | `form-layouts` | 2 of 3 | Show last answers beside the new ones in a yearly or repeated form |
| One question at a time over weeks `progressive-profiling` | component | 26 | built | `setup-checklists` | 1 of 2 | Ask for a detail only when it is of use, not at sign-up |
| Trusted recovery contacts `recovery-contact` | flow | 26 | built | `account-recovery` | 1 of 4 | Name people who can help you back in or take over later |
| Call script with form `scripted-call-form` | screen | 26 | built | `call-centre` | 1 of 4 | Say the right words and note the answers during a call |
| Prove your profile photo is you `selfie-badge` | flow | 26 | built | `identity-checks` | 1 of 4 | Copy a pose to earn a verified mark on a profile |
| Take back a sent form `recall-submitted-form` | flow | 25 | built | `withdraw-after-sending` | 1 of 1 | Recall what was sent while the other side has not received it yet, to change and send again |
| Connect a crypto wallet `wallet-connect` | flow | 25 | built | `sign-in` | 1 of 3 | Sign in or act with a wallet, and see to what it is linked |
| Register a business `company-registration` | flow | 24 | built | `document-makers` | 3 of 4 | Check a name, give owners and address, found a firm |
| Withdraw from a contract `contract-withdrawal` | flow | 24 | built | `withdraw-after-sending` | 1 of 2 | Undo an online order or contract within the legal time |
| Personal data request `data-rights-request` | flow | 24 | reviewed | `privacy-choices` | 2 of 3 | Ask to see, correct or delete personal data |
| Try it with a demo account `demo-sign-in` | flow | 24 | reviewed | `sign-in` `first-run` | 2 of 3 | Look at a real product without signing up |
| New device set-up `device-setup-assistant` | flow | 24 | built | `device-setup-assistant` | 0 of 5 | Language, network, account and choices when a device is first switched on |
| NFC tap prompt `nfc-tap-prompt` | component | 24 | built | `field-helpers` | 1 of 1 | Hold the phone near a tag |
| This or that question `pairwise-question` | component | 24 | built | `ratings` | 1 of 7 | Show two at a time to find out what people prefer |
| Passport and travel paper details `passport-details` | flow | 24 | built | `traveller-details` | 2 of 4 | Enter number, dates and nationality of a travel paper |
| Apply to sell or teach `seller-application` | flow | 24 | reviewed | `sign-up` | 1 of 2 | Apply for a place on a marketplace, and learn what is missing |
| Volunteer or pledge sign-up `volunteer-signup` | flow | 24 | built | `group-bookings` | 1 of 4 | Offer time, money or help to a cause |
| Hide answers from reviewers `hide-answers-from-reviewers` | component | 23 | built | `form-responses` | 1 of 4 | Mark form answers as hidden, pick the roles that may see them, and say if a decision reveals them |
| Recovery phrase backup `seed-phrase-backup` | flow | 23 | built | `account-recovery` | 1 of 5 | Write down secret words and prove it was done |
| Administrator approval prompt `admin-elevation-prompt` | component | 22 | built | `setting-changes` | 1 of 4 | Ask an administrator to allow one change to the system |
| Authenticator code list `authenticator-codes` | screen | 22 | built | `password-vaults` | 1 of 3 | Read the changing codes for many accounts |
| Claim the account of someone who died `claim-account-after-death` | flow | 22 | built | `account-changes` | 1 of 2 | A relative reports a death, proves the tie, and asks for the money or data in the account |
| Digital identity wallet `digital-identity-wallet` | screen | 22 | built | `identity-checks` | 1 of 3 | Show only what is asked, by code |
| Set a goal and reminder `goal-reminder-step` | flow | 22 | built | `first-run` | 1 of 3 | Choose how much and when, and be reminded |
| Handwriting input `handwriting-input` | component | 22 | built | `on-screen-keyboards` | 1 of 2 | Write by hand and get typed text |
| Extra check away from known places `known-places-check` | flow | 22 | built | `extra-checks` | 1 of 4 | Large payments need more proof unless you are at home or another saved place |
| Best and worst question `best-worst-question` | component | 20 | built | `surveys` | 1 of 1 | Choose the most and least liked of a few |
| Braille or screen reader route `braille-or-screen-reader-route` | layout | 20 | mapped |  | 0 of 0 | Page heard or felt in order |
| Career interest test `career-interest-test` | flow | 20 | built | `career-and-aptitude-tests` | 3 of 3 | Like or dislike many tasks; shows your types and jobs that fit |
| Guest mode on a device `guest-mode-device` | flow | 20 | built | `entry-gates` | 1 of 2 | Let someone use a device for now and wipe it after |
| Tree of forms `hierarchical-form` | section | 20 | built | `form-layouts` | 1 of 2 | Move through a tree of parts, each with its own form |
| Browser login box `http-auth-box` | component | 20 | built | `sign-in` | 1 of 2 | Plain system box that asks for a name and password |
| Rounding rule for results `result-rounding-rule` | element | 20 | built | `numbers-as-text` | 1 of 1 | Set how many decimals a result keeps and whether it goes half, up or down, with examples |
| Aptitude test `aptitude-test` | flow | 19 | built | `career-and-aptitude-tests` | 3 of 3 | Timed puzzles with shapes, numbers and words, with a practice round first |
| Card sorting `card-sort-question` | component | 18 | built | `surveys` | 1 of 3 | Let people put cards into groups to learn how they think |
| Typed in twice by two people `double-data-entry` | flow | 18 | built | `form-validation` | 1 of 2 | Catch typing mistakes in important records by entering them twice |
| Emergency access `emergency-access` | flow | 18 | built | `permissions` | 1 of 3 | Get into a system or record in an emergency, with a reason and a trace |
| Limited photo access `limited-photo-access` | component | 18 | built | `photo-libraries` | 1 of 3 | Let an app see only the pictures you choose |
| One more press to go on `link-scanner-check` | page | 18 | built | `sign-in-messages` | 1 of 2 | Stop mail scanners from using up a sign-in link |
| Live scene description `live-scene-description` | screen | 18 | built | `augmented-reality` | 1 of 1 | The camera names doors, people and text aloud |
| Move to a new phone or computer `move-to-new-device` | flow | 18 | built | `account-changes` | 1 of 3 | Copy apps, chats and settings from the old device |
| Paste button without a permission question `paste-button-without-a-permission-question` | component | 18 | built | `device-permission-prompts` | 1 of 1 | System paste button that needs no extra permission question |
| Search old records for a person `person-search-old-records` | page | 18 | built | `library-catalogues` | 1 of 3 | Names that sound alike, years give or take, and places near by |
| Reading mask and line guide `reading-mask` | element | 18 | built | `reading-settings` | 1 of 3 | Shows one line or band at a time and dims or tints the rest |
| Features that open as you go `unlock-by-use` | flow | 18 | built | `product-tours` | 1 of 3 | Keep advanced things away until the basics were used |
| Value from a measuring device `measuring-device-entry` | component | 17 | built | `field-helpers` | 1 of 1 | A paired laser measure or gauge sends its reading straight into the chosen field or line |
| Find the pointer `pointer-finder` | element | 17 | built | `keyboard-focus` | 1 of 3 | Rings or growth that show where the pointer is |
| Use without a name `anonymous-mode` | flow | 16 | mapped |  | 0 of 3 | Use a sensitive app with no name or email attached |
| Client certificate chooser `certificate-chooser` | component | 16 | mapped |  | 0 of 2 | Pick a certificate or smart card to sign in with |
| Bring settings from another tool `settings-from-other-app` | flow | 16 | mapped |  | 0 of 2 | Take over keys, themes and settings from the tool used before |
| People without a fixed address `no-fixed-address` | component | 15 | mapped |  | 0 of 2 | Let people without a home still be reached |
| Previous and preferred names `previous-names` | component | 15 | mapped |  | 0 of 2 | Ask for names used before, or the name someone wants to be called |
| Unlock data after a password reset `unlock-data-after-reset` | flow | 15 | mapped |  | 0 of 5 | Signed in again, but old encrypted data is still locked: open it with an old password, phrase or file |
| Prove your address by posted code `address-proof-by-posted-code` | flow | 14 | mapped |  | 0 of 3 | A letter brings a code that shows you live or trade there |
| Bluetooth device chooser `bluetooth-device-chooser` | component | 14 | mapped |  | 0 of 0 | Browser list of devices nearby |
| Official form notice `form-burden-statement` | section | 14 | mapped |  | 0 of 2 | Show form number, expiry date and time needed |
| Accident statement by two drivers `joint-accident-statement` | flow | 14 | mapped |  | 0 of 3 | Both drivers fill in their side, draw the crash and sign one report |
| Unlock with a nearby device `nearby-device-unlock` | flow | 14 | mapped |  | 0 of 2 | Open the computer because your watch or phone is close |
| Picture password `picture-password` | flow | 14 | mapped |  | 0 of 2 | Sign in with pictures instead of letters |
| Security questions `security-questions` | flow | 14 | mapped |  | 0 of 2 | Answer questions chosen earlier to prove who you are |
| Do you still know your PIN? `pin-memory-check` | component | 13 | mapped |  | 0 of 0 | Asks for a PIN nobody can reset from time to time, so that it is not forgotten; rarer when it goes well |
| Accept a changed form version `accept-changed-form-version` | flow | 12 | mapped |  | 0 of 2 | A form was changed after answers were saved: see what differs, accept, and the record moves on |
| Eye tracking pointer `eye-tracking-pointer` | component | 12 | mapped |  | 0 of 0 | Look to move, wait to press |
| Hold to commit `goal-commitment` | component | 12 | mapped |  | 0 of 2 | Press and hold to promise yourself a goal |
| Turn on an added keyboard `keyboard-app-setup` | flow | 12 | mapped |  | 1 of 2 | Lead through system settings to switch on a keyboard or helper |
| Who did what on this work `contributor-roles` | component | 11 | mapped |  | 0 of 2 | Tick the parts each author played, from a fixed list |
| Legal level of a signature `signature-level-picker` | component | 11 | mapped |  | 0 of 3 | Choose a simple, advanced or qualified signature by what the law asks and its cost |
| Birth date, time and place `birth-time-entry` | flow | 10 | mapped |  | 0 of 2 | Enter an exact time and town, or say it is not known |
| I can list `can-do-self-check` | component | 10 | mapped |  | 0 of 2 | Rate yourself against short I can sentences to find your level |
| Describe a person `describe-a-person` | component | 10 | mapped |  | 0 of 3 | Height, build, hair, clothes and marks, by pressing on a figure or short lists |
| Hunting harvest report `game-harvest-report` | flow | 10 | mapped |  | 0 of 2 | Tag number, animal, sex and place reported on the day, with a number as proof |
| Calculation method and its settings `calculation-method-settings` | section | 9 | mapped |  | 0 of 3 | Pick a method and get the table of settings that belong to it, with defaults |
| Probability elicitation `draw-your-belief` | component | 9 | mapped |  | 0 of 2 | Place chips in bins or shape a curve to say what you believe and how surely |
| Face gestures control `face-gestures-control` | flow | 9 | mapped |  | 0 of 0 | Smile, blink or tilt the head to act |
| System question on connecting `system-connection-question` | component | 9 | mapped |  | 0 of 3 | Ask what a cable, headset or key catcher may do |
| Touchpad gestures practice `touchpad-gestures-practice` | flow | 9 | mapped |  | 0 of 0 | Try each gesture and see it recognised |
| Network ticket sign-in `network-ticket-sign-in` | flow | 8 | mapped |  | 0 of 2 | Add a work account that gets and renews tickets |
| Report in numbered lines `numbered-line-report` | component | 8 | mapped |  | 0 of 2 | Fixed lines in a fixed order, filled in, then read out over the radio |
| Weather and place for a calculation `site-conditions` | section | 6 | mapped |  | 0 of 3 | Air heat, pressure, wind, sun and height that a whole calculation uses |
| Starting guess for a calculation `starting-guess` | element | 5 | mapped |  | 0 of 4 | Give a search or solver a first value to begin from, and bring it back after a failed run |
