# The kit: builder's reference

`kit/ui.css` is the look, `kit/ui.js` the behaviour. Everything is a class or a data attribute: write the markup, no set-up call.
Markup you add later with script works too. See it all: `kit/sheet.html` (every part, every state, all themes).
The contract for demos is `docs/webkit-spec.md`. Names in here are stable: things get added and fixed, not renamed.

Contents: [Start](#start) · [Rules](#rules) · [Tokens](#tokens) · [Text](#text) · [Icons](#icons-and-pictures) · [Buttons](#buttons) · [Fields](#fields) ·
[Pickers](#pickers) · [Choices](#choices) · [Forms](#forms) · [Labels and people](#labels-and-people) · [Moving around](#moving-around) · [App shells](#app-shells) ·
[Page layout](#page-layout) · [Tables](#tables) · [Lists and records](#lists-and-records) · [Figures and charts](#figures-and-charts) · [Menus](#menus) · [Dialogs](#dialogs-drawers-sheets) ·
[Command panel](#command-panel) · [Messages](#messages) · [Empty and loading](#empty-loading-progress) · [Talk and code](#talk-and-code) · [Sign-in and paper](#sign-in-and-paper) ·
[Demo states](#demo-states) · [Script](#script-windowui) · [Phone](#phone) · [Before you finish](#before-you-finish)

## Start

```html
<!doctype html>
<html lang="en-AU" data-theme="plain" data-today="2026-12-28">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Orders with a side panel</title>
<link rel="stylesheet" href="../../../kit/tokens.css">
<link rel="stylesheet" href="../../../kit/themes.css">
<link rel="stylesheet" href="../../../kit/ui.css">
<script src="../../../kit/demo.js"></script>
<script src="../../../kit/ui.js"></script>
<style>/* only what the kit does not have */</style>
</head>
<body>
...
<script>/* your demo; window.ui is ready, and markup is set up when the page has loaded */</script>
</body>
</html>
```

- Keep that order. Neither script is deferred: the theme must be set before the first paint.
- `data-theme="plain"` on `<html>` is the web look. `?theme=ink` in the address wins. The dark pair is `plain-dark`.
- `data-today` fixes the day for every calendar and date box, so a demo looks the same next year. Use `ui.date.today()`, never `new Date()`.
- Load nothing else: no fonts, images, requests or other files.

## Rules

**Colour only where something needs attention.** The normal case is black on white. If a list has 40 paid invoices and 2 late ones, the 2 late ones have colour and the 40 have none.

1. One filled button (`ui-btn--primary`) per view, on the thing people came to do. Everything else is the plain button.
2. `bad` means something is wrong, `warn` means it soon will be, `good` means it just came right. Never decoration, never categories. Colour always comes with words.
3. The accent marks what is selected, focused or the main action. It is not a heading colour.
4. Lines carry meaning: hairline = structure, stronger line = you can press it, strongest line = you can type in it.
5. Only things that float have a shadow. No shadow on cards, no gradient, no card inside a card. Try a heading and space before you draw a box.
6. Numbers are right-aligned, tabular (`ui-num`, `is-num`) and never wrap. Money in a table has two decimals.
7. Sentence case everywhere. A button says what it does: "Send invoice", not "Submit" or "OK". No exclamation marks.
8. No small capitals with wide spacing, no emoji, no icon before every heading, no coloured stripe on the side of a card.
9. An icon alone only when everybody knows it (search, close, more, back), always with a name.

**Type.** 14px is the working size. 13px supports it (help, second lines). 12px is the floor (badges, group labels). 16px for a section, 20px for a title, 24px for the page (22px on a phone), 32px only for marketing and big figures.
Two weights in one view: 400 and 600. 500 is for labels and buttons.

**Space.** 4px grid through `--sp-*`. Inside a control 8. Between things that belong together 8 to 12. Between fields 20. Between sections 24 to 32. Page edge 32, on a phone 16. When two groups look like one, add space, not a line.

**Do / do not**

| Do | Do not |
|---|---|
| Take every colour from a token, mix with `color-mix(in oklab, var(--accent) 12%, var(--surface))` | Write a colour as a hex value or a name: `check` warns |
| Hide with the `hidden` attribute | Fade content to grey with `opacity`: contrast breaks |
| Use the real element: `button`, `a`, `label`, `table`, `dialog` | `div` with a click handler |
| Show long names, 0, 1 and 200 rows | Show only the tidy case |
| Offer Undo in a toast | Ask "are you sure?" for something that can be undone |

## Tokens

Colours (each theme sets them): `--bg` behind the page, `--surface` page and cards, `--surface-2` tracks and quiet fills, `--text`, `--text-muted`, `--border`, `--accent` with `--on-accent`, `--accent-2` with `--on-accent-2`, `--good --warn --bad --info`, `--c1` to `--c6` for chart series only.

From the kit:

| Token | For |
|---|---|
| `--line`, `--line-press`, `--line-field` | structure, buttons, fields (3:1) |
| `--primary`, `--on-primary` | filled controls. Same as the accent, deeper in plain-dark |
| `--strong`, `--on-strong` | the inverted bar and tooltip |
| `--surface-float`, `--surface-raised` | menus and dialogs; the raised part in a track |
| `--wash-1`, `--wash-2`, `--wash-3`, `--wash-accent` | hover, selected, pressed, chosen row |
| `--fs-12 13 14 16 20 24 32`, `--lh-…` the same | type |
| `--fw-regular`, `--fw-medium`, `--fw-strong` | weight |
| `--sp-1 2 3 4 5 6 8 10 12 16` | space: the number times 4px |
| `--h-sm md lg xl` | control heights 28, 32, 36, 44; with a finger 36, 40, 44, 48 |
| `--r-sm`, `--r-md`, `--r-lg` | corners: badge, control, card |
| `--shadow`, `--scrim` | what floats; the shade over the page behind a dialog |
| `--bar-bottom` | set it on `html` to the height of your own bar at the bottom: focused fields scroll clear of it and toasts stand above it |
| `--toast-bottom`, `--toast-width` | where toasts stand (24px) and how wide they are (360px), see [Messages](#messages) |
| `--dur-1 2 3`, `--ease-out`, `--ease-spring` | 100, 180, 320 ms. Reduced motion is handled |
| `--font-ui`, `--font-mono`, `--font-display` | |

## Text

```html
<h2 class="ui-title">Invoices due this week</h2>
<div class="ui-heading"><h2>Contacts</h2><button class="ui-btn ui-btn--sm">Add</button></div>
<div class="ui-heading ui-heading--rule"><h2>What you are billing for</h2></div>
<p class="ui-small ui-muted">Saved 2:41 pm by Imogen. <a class="ui-link" href="#x">See changes</a></p>
<kbd class="ui-kbd" data-ui-kbd="mod+k"></kbd>
<hr class="ui-divider">
<div class="ui-divider ui-divider--label">or</div>
```

- `ui-title` 20px. `ui-heading` 16px with room for a button; `--rule` puts a firm line above, for the parts of a long page.
- `ui-muted`, `ui-small` (13px), `ui-strong`, `ui-num` (tabular, no wrap), `ui-mono`, `ui-truncate` (one line, dots), `ui-sr` (only for screen readers), `ui-link`, `ui-link--quiet` (no underline until hover), `<mark>` for search hits.
- `data-ui-kbd="mod+k"` writes the key as this computer does: ⌘K or Ctrl K. Parts: `mod alt shift enter backspace escape up down left right` and any letter.

## Icons and pictures

```html
<i data-ui-icon="search"></i>
<i data-ui-icon="chevron-down sm"></i>
<i data-ui-art="box"></i>
```

20px, or 16px with `sm`. Colour follows the text. The `<i>` is replaced by an `<svg class="ui-icon">`, hidden from screen readers. In script: `` `${ui.icon('check')}` ``, `ui.icon('check', 'sm')`. A name that does not exist is a console error, and `check` fails.

All 135: `search plus minus check x chevron-down chevron-up chevron-right chevron-left up-down arrow-up arrow-down arrow-right external more menu home inbox box tag user users chart settings bell calendar clock mail lock key eye eye-off filter sort columns download upload file receipt paperclip printer truck card bank edit trash copy link info alert check-circle x-circle help grip store globe refresh logout pause command arrow-left chevrons-right chevrons-left enter undo redo maximize sidebar grid board table list list-number list-check bold italic underline heading quote code image video mic play stop folder folder-plus archive history calendar-check star heart flag bookmark pin map-pin phone mobile laptop chat send at hash smile thumb-up thumb-down sparkle bolt bulb sun moon shield user-plus building briefcase cash percent cart gift barcode trend-up trend-down pie layers plug cloud offline wallet scissors gear circle bell-off tablet monitor apps`

Pictures (`data-ui-art`, `ui.art('box')`), 160 by 120, for empty states and first runs only, one per view: `box search done files calendar people offline money chat`, and `shelf` for the sign-in panel.
Need an icon that is missing? Draw it inline in your demo as `<svg class="ui-icon" viewBox="0 0 20 20" aria-hidden="true">` with stroke paths, and tell the kit's owner.

## Buttons

```html
<button class="ui-btn ui-btn--primary">Send invoice</button>
<button class="ui-btn"><i data-ui-icon="download"></i>Export</button>
<button class="ui-btn ui-btn--icon" data-ui-tip="Edit" data-ui-tip-key="e"><i data-ui-icon="edit"></i></button>
<button class="ui-btn ui-btn--primary" aria-busy="true">Send</button>
<button class="ui-btn ui-btn--primary ui-btn--spin" aria-busy="true">Sending</button>
<button class="ui-btn ui-btn--done" aria-disabled="true"><i data-ui-icon="check"></i>Sent</button>
<button class="ui-btn ui-btn--toggle" data-ui-press aria-pressed="true"><i data-ui-icon="star"></i>Following</button>

<span class="ui-btn-group" id="split">
  <button class="ui-btn ui-btn--primary">Approve</button>
  <button class="ui-btn ui-btn--primary ui-btn--icon" data-ui-menu="ways" data-ui-align="end" data-ui-anchor="split" aria-label="Other ways to approve"><i data-ui-icon="chevron-down sm"></i></button>
</span>
<div class="ui-menu" id="ways" popover><button class="ui-menu__item"><span>Approve only</span></button></div>

<span class="ui-btn-group" role="group" aria-label="Format">
  <button class="ui-btn ui-btn--icon" data-ui-press aria-pressed="true" aria-label="Bold"><i data-ui-icon="bold"></i></button>
  <button class="ui-btn ui-btn--icon" data-ui-press aria-pressed="false" aria-label="Italic"><i data-ui-icon="italic"></i></button>
</span>

<span class="ui-segment" role="group" aria-label="View"><button aria-pressed="true" data-value="list">List</button><button aria-pressed="false" data-value="board">Board</button></span>
```

- Kinds: none, `--primary`, `--soft` (filled grey), `--ghost` (no line), `--danger`, `--danger-quiet` (red words, for delete in a page), `--link`.
- Sizes: `--sm`, none, `--lg`, `--xl` (phone and sign-in), `--icon` (square), `--block` (full width).
- A label that comes from data (an email address, a name, a file) can be wider than its column on a phone. Add `ui-btn--wrap` and it goes on to a second line; `--block` does so by itself. Other buttons keep to one line.
- `aria-busy="true"` swaps the words for a spinner and keeps the width and the name. A busy button takes no second press. With `ui-btn--spin` the spinner stands beside the words.
- When a press brings up something else in the same place (the next step, a sheet, the row that moves up), call `ui.settle(part)` with the part that has just appeared. For half a second it takes no press and no Enter, so the second half of a double press does not choose there. The rest of the page still answers, and focus and typing are not touched. After a dialog closes: `ui.settle(theList)` for what was behind it.
- `ui-btn--done` is pale green, for "it worked". `ui-btn--toggle` shows `aria-pressed="true"` in the accent. A busy or done button may also have `aria-disabled="true"` and keeps its colour.
- Text to press: `ui-btn--link` when it stands alone (44px to a finger), `ui-link` in a sentence, as `<a>` or `<button>`. Beside a field use `ui-btn--lg`: a field is `--h-lg` high.
- An icon button needs `aria-label` or `data-ui-tip` (which names it too). The tooltip opens above; `data-ui-tip-side="right"` (`left`, `bottom`) for buttons that stand above each other, where it would cover the next one. It goes with the press and stays away until the pointer has left.
- A ghost button that unfolds something in the page (Show more, Hide) looks pressed while it is open. Add `ui-btn--fold` when its words already say so.
- `data-ui-press` turns `aria-pressed` on and off. `ui-segment` does it for you, one at a time, and sends `ui:change` from the pressed button, with `detail.value`: its `value`, else its `data-value`, else its words.
- `data-ui-copy="INV-2046"` or `data-ui-copy="#id"` copies, then says "Copied". `data-ui-toggle="id"` shows and hides an element.
- `data-ui-key="mod+k"` on a button presses it with that key; on an input it focuses it. Plain letters are ignored while someone types. The tooltip shows the key. The kit does the press, so do not listen for the same key yourself. A button hidden on this screen is not pressed, except one in a `ui-sidebar` or `ui-navbar` that is put away in a narrow window, when nothing in view has the key and it does not open a menu or popover. An item in a closed menu is pressed.

## Fields

```html
<div class="ui-field">
  <label class="ui-label" for="ref">Reference <span class="ui-label__hint">Optional</span></label>
  <input class="ui-input" id="ref" aria-describedby="ref-h">
  <p class="ui-help" id="ref-h">Printed at the top of the invoice.</p>
</div>

<div class="ui-field">
  <label class="ui-label" for="mail">Email</label>
  <input class="ui-input" id="mail" type="email" value="imogen@harrowstreet" aria-invalid="true" aria-describedby="mail-e">
  <p class="ui-error" id="mail-e"><i data-ui-icon="alert sm"></i><span>Add the ending, such as .com</span></p>
</div>

<div class="ui-field"><label class="ui-label" for="find">Search</label>
  <div class="ui-control"><i data-ui-icon="search"></i>
    <input class="ui-input" id="find" type="search" placeholder="Find an order" data-ui-key="/">
    <button class="ui-btn ui-btn--ghost ui-btn--icon" type="button" data-ui-clear hidden aria-label="Clear"><i data-ui-icon="x sm"></i></button>
    <kbd class="ui-kbd">/</kbd></div></div>

<div class="ui-field"><label class="ui-label" for="price">Price</label>
  <div class="ui-control"><span class="ui-control__affix">$</span><input class="ui-input ui-input--num" id="price" inputmode="decimal" value="2,850.00"><span class="ui-control__affix">AUD</span></div></div>

<div class="ui-field"><label class="ui-label" for="web">Web address</label>
  <div class="ui-control"><span class="ui-control__addon">https://</span><input class="ui-input" id="web"><span class="ui-control__addon ui-control__addon--end">.example</span></div></div>

<div class="ui-field"><label class="ui-label" for="pw">Password</label>
  <div class="ui-control"><input class="ui-input" id="pw" type="password" autocomplete="current-password"><button class="ui-btn ui-btn--ghost ui-btn--icon" type="button" data-ui-reveal="pw" aria-label="Show password"><i data-ui-icon="eye"></i></button></div></div>

<div class="ui-field"><label class="ui-label" for="terms">Terms</label><span class="ui-select"><select id="terms"><option>30 days</option><option>On receipt</option></select></span></div>
<div class="ui-field"><label class="ui-label" for="note">Note</label><textarea class="ui-textarea" id="note"></textarea></div>
<div class="ui-field"><label class="ui-label" for="code">Code</label><input class="ui-input ui-input--code" id="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6"></div>
```

- `ui-control` is one box around an input and what sits inside it: an icon, `__affix` (text), `__addon` (grey end piece), or a ghost icon button.
- Sizes: `ui-input--sm`, `ui-control--sm`, `ui-select--sm` for toolbars; `ui-input--xl`, `ui-control--xl` for sign-in.
- `disabled` = not now, `readonly` = here to read and copy.
- The label stays above the field. A placeholder is an example, never the label. Mark what is optional, not what is required.
- Check when a person leaves the field, not while they type. The error says how to fix it.

## Pickers

```html
<!-- one from many; types to filter, optional "add it" -->
<div class="ui-field"><label class="ui-label" for="cust">Customer</label>
  <div class="ui-combo" data-ui-combo data-ui-create="Add “{}” as a customer">
    <div class="ui-control"><input class="ui-input" id="cust" placeholder="Find or add"><button class="ui-btn ui-btn--ghost ui-btn--icon" type="button" tabindex="-1" aria-label="Show customers"><i data-ui-icon="up-down sm"></i></button></div>
    <div class="ui-listbox" role="listbox" aria-label="Customers">
      <div class="ui-listbox__label">Recent</div>
      <div class="ui-option" role="option" aria-selected="true" data-value="bell"><span class="ui-two"><span>Bellbird Primary School</span><small>Pays in 19 days</small></span><span class="ui-option__end">$4,290</span></div>
      <div class="ui-option" role="option" data-value="okaf"><span class="ui-option__text">Okafor and Daughters</span></div>
    </div></div></div>

<!-- several, shown as tokens; Backspace takes the last one off -->
<div class="ui-field"><label class="ui-label" for="tags">Tags</label>
  <div class="ui-combo" data-ui-combo data-ui-multi data-ui-create>
    <div class="ui-control"><input class="ui-input" id="tags" placeholder="Add a tag"></div>
    <div class="ui-listbox" role="listbox" aria-label="Tags"><div class="ui-option" role="option" aria-selected="true"><span>Trade</span><svg class="ui-icon ui-option__check" aria-hidden="true"><use href="#i-check"/></svg></div></div></div></div>

<!-- typed or picked: fri, +14, 3 feb, 31/1/27, in 2 weeks -->
<div class="ui-field"><label class="ui-label" for="due">Due</label>
  <div class="ui-control" data-ui-date><input class="ui-input" id="due" data-value="2027-01-27" data-min="2026-12-28"><button class="ui-btn ui-btn--ghost ui-btn--icon" type="button" aria-label="Open calendar"><i data-ui-icon="calendar"></i></button></div></div>
<div class="ui-field"><label class="ui-label" for="span">Period</label>
  <div class="ui-control" data-ui-date="range"><input class="ui-input" id="span" data-value="2026-12-07/2026-12-18"><button class="ui-btn ui-btn--ghost ui-btn--icon" type="button" aria-label="Open calendar"><i data-ui-icon="calendar"></i></button></div></div>
<div class="ui-cal" data-ui-calendar data-mode="range" data-months="2" data-value="2026-12-07/2026-12-18" data-disabled="2026-12-25"></div>

<!-- 9, 930p and 14:30 all work; the number is the step in minutes -->
<div class="ui-field"><label class="ui-label" for="at">Starts</label>
  <div class="ui-combo" data-ui-time="15" data-min="8am" data-max="6pm"><div class="ui-control"><i data-ui-icon="clock"></i><input class="ui-input" id="at" data-value="9:30 am"></div><div class="ui-listbox" role="listbox" aria-label="Times"></div></div></div>

<div class="ui-field"><label class="ui-label" for="qty">Quantity</label>
  <div class="ui-stepper"><button class="ui-btn ui-btn--ghost ui-btn--icon" type="button" data-ui-step="-1" aria-label="One fewer"><i data-ui-icon="minus sm"></i></button><input class="ui-input" id="qty" type="number" min="1" max="12" value="3"><button class="ui-btn ui-btn--ghost ui-btn--icon" type="button" data-ui-step="1" aria-label="One more"><i data-ui-icon="plus sm"></i></button></div></div>

<div class="ui-field"><label class="ui-label" for="dep">Deposit <output for="dep" data-text="{}%" class="ui-label__hint"></output></label><input class="ui-range" type="range" id="dep" value="30"></div>
<div class="ui-range2" data-ui-range2><input class="ui-range" type="range" id="lo" aria-label="Lowest price" max="500" value="80"><input class="ui-range" type="range" id="hi" aria-label="Highest price" max="500" value="320"></div>

<label class="ui-drop"><i data-ui-icon="upload"></i><b>Drop receipts here</b><span>or choose files, up to 20 MB each</span><input type="file" multiple aria-label="Choose receipts"></label>
```

- Up to about 7 choices that matter: show them (radio, segment). 5 to 15 plain ones: `ui-select`. More, or people know the name: combobox. A date near today: `data-ui-date`; a date in the past (a birthday): three fields or typing.
- **Every picker sends `ui:change`** from its outer element. Combobox: `detail.value`, `detail.chosen` (`[{ value, label, created }]`). Date box and calendar: `detail.value` as `2026-12-28` or `a/b`; the calendar also `from`, `to`, `done`.
- `ui-check--lg`, `ui-radio--lg` and `ui-switch--lg` for a row or a card that is all about one choice. A read-only input looks read-only in a `ui-control` too.
- The clear button and the fill of a slider follow `input.value = '...'` in your script.
- Read `el.uiValue`; set quietly with `el.uiSet(value)`. An option's value is `data-value`, or its label; `data-label` overrides the label. After you change the options yourself call `el.uiRefresh()`.
- Options from a slow search: `data-ui-remote`. You get `ui:query` with `detail.text`, put options in the listbox, call `el.uiRefresh()`.
- `march 2025` is its first day. In a range box `march`, `march 2025`, `march to may` and `2025` are the whole stretch, and one day is `a/a`.
- The first press in `ui-input--num`, a stepper or a date box marks what is in it, so typing replaces it; the second press puts the cursor. Do not add your own.
- `data-min`, `data-max`, `data-disabled="2026-12-25 2027-01-01"` limit a calendar; on a date box they go on the `<input>`. With `data-min`, a date typed without a year is the first one from that day on.
- **Text that cannot be read is no value.** A date or time box then has an empty `uiValue`, shows "Write it like ..." (in its `ui-field`, or hanging under the box when there is none and the page says nothing itself), keeps the text, and sends `ui:change` with `detail.bad`. Do not fall back to another day (`box.uiValue || today`) without looking: `aria-invalid="true"` on the input means stop. The kit holds back the submit of a form and puts the focus there; a plain button has to look itself.
- Tidying what someone typed (`1250` to `$1,250.00`)? Use `ui.write(input, text)`, not `input.value =`: Ctrl+Z and Ctrl+Shift+Z then still work. In a `change` listener for amounts and names; in an `input` listener for what is grouped at every key (card numbers, codes), in the same call as the event, and put the cursor back yourself after it. Undo sends `input` with `inputType: 'historyUndo'`: do not jump to the next field on that. Do not mix it with `execCommand('insertText')` in one field.
- `data-text="{}%"` on an `<output for>` writes the slider's value. `ui-drop` sends `ui:files` with `detail.files`; `ui-drop--sm` is one row, `is-over` is the look while files hover, `is-bad` (or `aria-invalid` on the input) after a file that cannot be used.
- `ui-token` outside a combobox: see [Labels](#labels-and-people). `ui-token--bad` for an address that is wrong.

## Choices

```html
<fieldset class="ui-choices"><legend>Send me</legend>
  <label class="ui-choice"><input class="ui-check" type="checkbox" checked><span class="ui-choice__text"><span>New orders</span><span class="ui-small ui-muted">As they arrive</span></span></label>
  <label class="ui-choice"><input class="ui-check" type="checkbox"><span>Refunds</span></label></fieldset>

<label class="ui-choice"><input class="ui-switch" type="checkbox" role="switch" checked><span>Bank transfer</span></label>

<div class="ui-choices ui-choices--list" role="radiogroup" aria-label="Delivery">
  <label class="ui-choice"><input class="ui-radio" type="radio" name="d" checked><span class="ui-choice__text"><span>Standard</span><span class="ui-small ui-muted">3 to 5 days</span></span></label>
  <label class="ui-choice"><input class="ui-radio" type="radio" name="d"><span class="ui-choice__text"><span>Express</span><span class="ui-small ui-muted">Tomorrow by 6 pm</span></span></label></div>

<div class="ui-cards" role="radiogroup" aria-label="Plan">
  <label class="ui-choice ui-choice--card"><input class="ui-radio" type="radio" name="p" checked><span class="ui-choice__text"><b>Studio</b><span class="ui-small ui-muted">5 people</span></span></label></div>
```

- A switch works at once. A checkbox waits for Save. Do not mix them up.
- `data-ui-some` starts a checkbox as "some of these". `aria-invalid="true"` for a box that must be ticked.

## Forms

```html
<form class="ui-form" data-ui-dirty="bar">
  <div class="ui-fields">
    <div class="ui-field"><label class="ui-label" for="a1">Street</label><input class="ui-input" id="a1"></div>
    <div class="ui-field is-half"><label class="ui-label" for="a2">Suburb</label><input class="ui-input" id="a2"></div>
    <div class="ui-field is-half is-keep"><label class="ui-label" for="a3">Postcode</label><input class="ui-input" id="a3"></div>
  </div>
  <div class="ui-form__actions"><button class="ui-btn ui-btn--primary">Save address</button><button class="ui-btn" type="reset">Cancel</button></div>
  <div class="ui-savebar" id="bar" hidden><p>You have changes that are not saved</p><button class="ui-btn" type="reset">Discard</button><button class="ui-btn ui-btn--primary">Save</button></div>
</form>

<section class="ui-section"><div class="ui-section__intro"><h2>Business details</h2><p>Shown on every invoice.</p></div><div class="ui-fields"></div></section>
```

- `ui-form` one column, at most 560px. `ui-form--side` puts labels on the left. `ui-fields` is a six-part grid: `is-half`, `is-third`; on a phone all full width except `is-keep`.
- `ui-section` is a settings row: explanation left, fields right.
- `data-ui-dirty="id"` on the form shows that save bar at the first change and hides it on submit or reset. The bar sticks to the bottom.

## Labels and people

```html
<span class="ui-badge">Draft</span> <span class="ui-badge ui-badge--bad">Overdue</span>
<span class="ui-status">To pack</span> <span class="ui-status ui-status--part">2 of 5 sent</span> <span class="ui-status ui-status--done">Sent</span>
<span class="ui-count">12</span>
<span class="ui-chip"><button type="button">Placed <b>Last 7 days</b></button><button type="button" data-ui-dismiss aria-label="Remove filter"><i data-ui-icon="x sm"></i></button></span>
<span class="ui-token">Trade<button type="button" data-ui-dismiss aria-label="Remove Trade"><i data-ui-icon="x sm"></i></button></span>
<span class="ui-person"><span class="ui-avatar ui-avatar--5">PR</span><span class="ui-two"><span>Priya Raghunathan</span><small>priya@pellrowe.example</small></span></span>
<span class="ui-avatars"><span class="ui-avatar ui-avatar--1">IK</span><span class="ui-avatar ui-avatar--2">MO</span><span class="ui-avatar">+4</span></span>
```

- **Status for progress, badge for a verdict.** `ui-status` is a mark that fills up: none, `--part`, `--done`, `--stopped`; add `--good --warn --bad --info` only when the colour says something new. Finished work goes grey by itself.
- `ui-badge`: none, `--good --warn --bad --info --accent`, `--outline`, `--plain`. At most one coloured badge per row.
- `ui-count`: none, `--accent` (unread), `--bad`.
- `ui-chip` is a filter with a value; `ui-token` a picked thing.
- `ui-avatar`: `--xs --sm --lg --xl`, `--1` to `--6` for the colour (take it from the name, so it stays), `--square` for a company, `--mark` for our own logo, `__dot` and `__dot--away` for presence. A photo goes over the initials: `<span class="ui-avatar">PR<img src="..." alt=""></span>`; when it does not load, the initials show. `--none` for nobody yet, with a `user sm` icon.
- **`ui-two` is the second quiet line** under a name: `<span class="ui-two"><span>Name</span><small>Detail</small></span>`. Both cut off with dots; `ui-two--wrap` lets them wrap. `ui-two__sub` where `<small>` does not fit.

## Moving around

```html
<div class="ui-tabs" role="tablist" aria-label="Customer">
  <button class="ui-tab" role="tab" aria-controls="t1">Overview</button>
  <button class="ui-tab" role="tab" aria-controls="t2">Invoices <span class="ui-tab__n">48</span></button></div>
<div id="t1">...</div><div id="t2">...</div>

<nav class="ui-tabs" aria-label="Sales"><a class="ui-tab" href="#x" aria-current="page">Orders</a><a class="ui-tab" href="#x">Quotes</a></nav>

<div class="ui-figs" role="tablist" aria-label="Orders">
  <button class="ui-fig" role="tab" data-value="all"><b>1,284</b><span>All orders</span></button>
  <button class="ui-fig ui-fig--bad" role="tab" data-value="late"><b>2</b><span>Late</span></button></div>

<ol class="ui-steps"><li class="is-done"><a href="#x">Basket</a></li><li aria-current="step">Payment</li><li>Done</li></ol>
<nav aria-label="Breadcrumb"><ol class="ui-crumbs"><li><a href="#x">Sales</a></li><li aria-current="page">INV-2046</li></ol></nav>

<nav class="ui-pages" aria-label="Pages"><button class="ui-btn ui-btn--ghost ui-btn--icon" aria-label="Page before"><i data-ui-icon="chevron-left"></i></button>
  <ul class="ui-pages__list"><li><a class="ui-btn ui-btn--ghost" href="#x">1</a></li><li><a class="ui-btn ui-btn--ghost" href="#x" aria-current="page">2</a></li><li class="ui-pages__gap">...</li><li><a class="ui-btn ui-btn--ghost" href="#x">92</a></li></ul>
  <button class="ui-btn ui-btn--ghost ui-btn--icon" aria-label="Next page"><i data-ui-icon="chevron-right"></i></button></nav> <!-- on a phone: Page 2 of 92 -->

<div class="ui-accordion"><details open><summary>When do you ship?</summary><p>Every weekday at 3 pm.</p></details><details><summary>Can I return it?</summary><p>Yes, for 30 days.</p></details></div>

<ul class="ui-tree" role="tree" aria-label="Files">
  <li role="treeitem" aria-expanded="true"><div class="ui-tree__row"><i data-ui-icon="folder"></i><span>Clients</span></div>
    <ul role="group"><li role="treeitem"><div class="ui-tree__row"><i data-ui-icon="file"></i><span>Quote.pdf</span><span class="ui-small ui-muted">62 KB</span></div></li></ul></li></ul>
```

- Tabs show their panel (`aria-controls`) and send `ui:change` with `detail.value` (`data-value` or the id). The first is chosen unless one has `aria-selected="true"`. Several tabs may name the same panel: it stays, and you fill it on `ui:change`. Left and right move between tabs, up and down only when they stand in a column. Too many for the width: the row scrolls, fades at that side and shows the chosen one. Links to other pages are `<a>` with `aria-current`, no `role`.
- `ui-figs`: **figures that are also the filter.** Use them instead of tabs when the number is the reason to press. They work as tabs do.
- `ui-steps`: `is-done`, `aria-current="step"`, `is-bad`; `--down` for a vertical list. On a phone only the current step keeps its words.
- The tree has arrow keys, opens and closes, and sends `ui:change` with the node's `data-value`.

## App shells

```html
<div class="ui-app">
  <aside class="ui-sidebar">
    <button class="ui-switcher" data-ui-menu="shops"><span class="ui-avatar ui-avatar--square ui-avatar--mark">H</span><span class="ui-switcher__text"><b>Harrow Street</b><small class="ui-muted">Fitzroy</small></span><i data-ui-icon="up-down sm"></i></button>
    <nav aria-label="Main"><ul class="ui-nav">
      <li><a class="ui-nav__item" href="#x"><i data-ui-icon="home"></i><span>Home</span></a></li>
      <li><a class="ui-nav__item" href="#x" aria-current="page"><i data-ui-icon="inbox"></i><span>Orders</span><span class="ui-count">12</span></a></li>
      <li><a class="ui-nav__item ui-nav__sub" href="#x"><span>Drafts</span></a></li></ul>
      <p class="ui-nav__label">Sales channels</p></nav>
    <div class="ui-sidebar__end"><button class="ui-btn ui-btn--ghost ui-btn--icon" data-ui-rail aria-label="Narrow the menu"><i data-ui-icon="sidebar"></i></button></div>
  </aside>
  <main class="ui-main">
    <div class="ui-topbar"><button class="ui-btn ui-btn--ghost ui-btn--icon" data-ui-dialog="nav" aria-label="Menu"><i data-ui-icon="menu"></i></button><span class="ui-truncate">Orders</span></div>
    <div class="ui-page">...</div>
  </main>
</div>
<div class="ui-menu" id="shops" popover><button class="ui-menu__item"><span>Brunswick</span></button></div>
<dialog class="ui-dialog ui-dialog--drawer ui-dialog--left" id="nav" aria-label="Menu"><div class="ui-dialog__body">the same ui-nav</div></dialog>
<nav class="ui-tabbar" aria-label="Main on a phone"><a href="#x" aria-current="page"><i data-ui-icon="home"></i><span>Home</span></a><a href="#x"><i data-ui-icon="inbox"></i><span>Orders</span></a></nav>
```

```html
<header class="ui-navbar"><a class="ui-navbar__brand" href="#x">Harrow</a><nav class="ui-navbar__links" aria-label="Main"><a class="ui-tab" href="#x" aria-current="page">Orders</a><a class="ui-tab" href="#x">Products</a></nav><div class="ui-navbar__end"><button class="ui-btn ui-btn--ghost ui-btn--icon" aria-label="Search"><i data-ui-icon="search"></i></button></div></header>
```

- Under 860px the sidebar and the navbar go away, and `ui-topbar` and `ui-tabbar` appear. **You supply the phone way in**: a drawer from the top bar, or a tab bar of 3 to 5. With a tab bar, give the page 72px of room at the bottom.
- `ui-app--rail` is the narrow sidebar with icons only; `data-ui-rail` switches it. Give the links a `data-ui-tip` then; it opens at their side.
- `ui-app--fit` keeps the shell at the height of the window and scrolls `ui-main`: for mail, chat, boards.
- A demo about a table does not need a sidebar. Show the shell only when it is part of the UX.

## Page layout

```html
<div class="ui-page ui-page--wide">
  <header class="ui-pagehead">
    <nav aria-label="Breadcrumb"><ol class="ui-crumbs"><li><a href="#x">Sales</a></li></ol></nav>
    <div class="ui-pagehead__title"><h1>Orders</h1><span class="ui-badge">Draft</span></div>
    <div class="ui-pagehead__actions"><button class="ui-btn">Export</button><button class="ui-btn ui-btn--primary">New order</button></div>
    <p class="ui-pagehead__lead">Everything placed in the last 90 days.</p>
  </header>
  <div class="ui-toolbar"><div class="ui-control"><i data-ui-icon="search"></i><input class="ui-input" type="search" aria-label="Find an order"></div><button class="ui-btn">Filter</button><div class="ui-toolbar__end"><button class="ui-btn">Columns</button></div></div>
  <div class="ui-with-aside"><div class="ui-stack">main</div><aside class="ui-aside">side</aside></div>
</div>
```

| Class | Does |
|---|---|
| `ui-page` | page edge and 24px between parts; `--narrow` 760px, `--wide` 1280px |
| `ui-stack` | 16px between children; `--sm` 8, `--lg` 24 |
| `ui-row` | in a row, centred, 8px; `ui-row--wrap` lets it wrap |
| `ui-spread` | both ends, wraps |
| `ui-cols` | as many equal columns as fit: `style="--min:320px;--gap:32px"` |
| `ui-with-aside`, `ui-aside` | content and a 320px side column |
| `ui-panes` | list and detail, each with its own scroll: `style="--list:360px"` |
| `ui-toolbar`, `__end` | search, filters, view options |

`ui-with-aside` and `ui-panes` become one column under 860px. For panes, show the list *or* the detail there, with a way back.

## Tables

```html
<div class="ui-bulk" id="bulk" hidden><input class="ui-check" type="checkbox" data-ui-all aria-label="Select all"><b data-ui-count></b><span class="ui-bulk__sep"></span><button class="ui-btn ui-btn--sm">Mark as packed</button></div>
<div class="ui-tablewrap">
<table class="ui-table ui-table--reflow" data-ui-select="bulk" data-ui-sort>
  <thead><tr><th class="is-check"><input class="ui-check" type="checkbox" data-ui-all aria-label="Select all"></th>
    <th aria-sort="none"><button class="ui-sort">Customer<i data-ui-icon="arrow-down"></i></button></th><th>Progress</th><th class="is-num">Total</th></tr></thead>
  <tbody>
    <tr class="ui-table__group"><td colspan="4"><b>Today</b> 2 orders</td></tr>
    <tr><td class="is-check" data-m="check"><input class="ui-check" type="checkbox" aria-label="Select order 4182"></td>
      <td data-m="title"><span class="ui-two"><span>Margaux Oyelaran</span><small>#4182, 2:14 pm</small></span></td>
      <td data-m="status"><span class="ui-status">To pack</span></td>
      <td class="is-num" data-m="end">$412.50</td></tr>
  </tbody>
</table></div>

<div class="ui-tablewrap ui-tablewrap--scroll" style="--max:480px" tabindex="0" role="region" aria-label="Ledger">
  <table class="ui-table ui-table--compact ui-table--sticky"><thead><tr><th class="is-pin">Date</th><th class="is-num">Debit</th></tr></thead><tbody><tr><td class="is-pin">28 Dec</td><td class="is-num">360.00</td></tr></tbody></table></div>

<div class="ui-cells"><div class="ui-cells__row ui-cells__head" style="grid-template-columns:1fr 100px"><span>Description</span><span>Price</span></div>
  <div class="ui-cells__row" style="grid-template-columns:1fr 100px"><div><input class="ui-cell" aria-label="Description"></div><div><input class="ui-cell ui-cell--num" aria-label="Price"></div></div></div>
```

- Rows: `--compact` 36px, none 44px, `--roomy` 56px. Rows with a second line grow to 52px. `ui-table--card` inside a `ui-card`.
- **On a phone** (`ui-table--reflow`, in a `ui-tablewrap`, when the wrap is under 640px) each row becomes a card. Say where each cell goes: `data-m="check|title|meta|end|meta-end|status|status-end"`. A cell without `data-m` is not shown. 640px is the width of the wrap, not of the window: in a narrow column a table reflows on a desktop too. For a table that must stay a table use `ui-tablewrap--scroll` with `is-pin` on the first column.
- **Group by day** with `ui-table__group` rows. Sorting hides the groups; the third press brings them back.
- `data-ui-select="bulkbar-id"` runs the check boxes, Shift-click and the bar, and sends `ui:select` with `detail.rows`. `data-ui-cover` on the bar hides the table head under it. `data-ui-sort` sorts on what a cell shows, or on its `data-value`.
- `ui-table__expand` is a row that opens under another: `<tr class="ui-table__expand" id="x1" hidden><td colspan="4">`, opened by a button with `data-ui-toggle="x1"`.
- `ui-cells` is a grid to type in (invoice lines): give head and rows the same `grid-template-columns`. The kit does no arrow keys between cells: add them if your UX is about that.
- The kit does not reorder rows by dragging, resize columns or page: build those in the demo.

## Lists and records

```html
<div class="ui-card">
  <h3 class="ui-list__group"><b>Today</b> 2 payments <span class="ui-num">$1,204.00</span></h3>
  <ul class="ui-list">
    <li><a class="ui-list__row" href="#x"><span class="ui-avatar ui-avatar--1">AM</span><span class="ui-two"><span>Ailsa McKinnon</span><small>Card ending 4471</small></span><span class="ui-list__end"><span class="ui-num">$318.40</span><i data-ui-icon="chevron-right sm"></i></span></a></li></ul></div>

<dl class="ui-dl"><dt>Owes now</dt><dd class="ui-num">$4,290.00</dd></dl>
<dl class="ui-dl ui-dl--rows"><div><dt>Email</dt><dd>office@bellbird.example</dd></div></dl>
<dl class="ui-totals"><dt>Subtotal</dt><dd>12,587.30</dd><div class="ui-totals__sum"><dt>Total AUD</dt><dd>13,777.61</dd></div></dl>

<div class="ui-card"><div class="ui-card__head"><h3 class="ui-card__title">Business account</h3><button class="ui-btn ui-btn--sm">Match 6</button></div><div class="ui-card__body">$48,210.66</div><div class="ui-card__foot">Updated 9:02 am</div></div>

<ol class="ui-timeline"><li class="is-done"><span>Ordered</span><time>Mon 28 Dec, 2:14 pm</time></li><li class="is-now"><b>Packed</b><time>Today, 4:40 pm</time></li><li class="is-next"><span>With the courier</span></li></ol>
```

- The chosen row has `aria-current="true"` or `aria-selected="true"`. A row that is not one link: `ui-list__row--link` for the hover, `ui-list__main` for the part that grows. `ui-list--flush` drops the side padding.
- `ui-dl` label left, value right; `--start` keeps values left; `--rows` has lines and room for a button as a third child.
- `ui-totals__sum` has the double rule: only under a final figure.

## Figures and charts

```html
<dl class="ui-stats"><div class="ui-stat"><dt>Orders today</dt><dd>38 <span class="ui-delta">31 last Monday</span></dd></div><div class="ui-stat"><dt>To pack</dt><dd>12</dd></div></dl>

<figure class="ui-chart" data-ui-chart='{"type":"bar","format":"money","labels":["Oct","Nov","Dec"],"series":[{"name":"Sales","values":[24100,26900,31200]},{"name":"Costs","values":[14700,16100,17400]}]}'><figcaption>Sales and costs</figcaption></figure>

<div class="ui-shares" role="img" aria-label="Online 62%, shop 38%"><span class="ui-s1" style="--v:62"></span><span class="ui-s2" style="--v:38"></span></div>
<ul class="ui-legend"><li class="ui-s1">Online <b>62%</b></li><li class="ui-s2">Shop <b>38%</b></li></ul>
```

- A figure says what it is compared with ("31 last Monday"), not only "+22%". Figures share one ruled strip, not a card each.
- Chart: `type` `bar`, `line` or `area`; `labels`; `series` (`name`, `values`, `colour` 1 to 6 to keep a colour when a series goes away); `format` `money`, `percent` or `number`; `stacked`; `height` (220); `zero: false` for a line that need not start at 0; `ahead: 3` draws the last points as a forecast. You get the axis, legend, hover values and a table for screen readers. In script: `ui.chart(figure, spec)`.
- Classes for your own SVG: `ui-chart__grid __base __tick __label __bar __line (is-ahead) __area __dot __hit __tip`, each with `ui-s1` to `ui-s6`; `ui-s0` is grey, for "everything else".
- One axis. Up to 4 series; more goes into "Other" or small charts. Series colours never mean good or bad.

## Menus

```html
<button class="ui-btn" data-ui-menu="more">More<i data-ui-icon="chevron-down sm"></i></button>
<div class="ui-menu ui-menu--sheet" id="more" popover>
  <div class="ui-menu__label">INV-2046</div>
  <button class="ui-menu__item"><i data-ui-icon="edit"></i><span>Edit</span><kbd>E</kbd></button>
  <button class="ui-menu__item" data-ui-menu="move"><i data-ui-icon="folder"></i><span>Move to</span></button>
  <button class="ui-menu__item" role="menuitemcheckbox" aria-checked="true"><i data-ui-icon="check"></i><span>Show discount</span></button>
  <div class="ui-menu__sep"></div>
  <button class="ui-menu__item ui-menu__item--danger" data-ui-dialog="del"><i data-ui-icon="trash"></i><span>Delete draft</span></button>
</div>
<div class="ui-menu" id="move" popover><button class="ui-menu__item"><span>Archive</span></button></div>

<!-- the button shows the choice -->
<button class="ui-btn" data-ui-menu="st"><span data-ui-label>Any status</span><i data-ui-icon="chevron-down sm"></i></button>
<div class="ui-menu" id="st" popover><button class="ui-menu__item" role="menuitemradio" aria-checked="true"><i data-ui-icon="check"></i><span>Any status</span></button><button class="ui-menu__item" role="menuitemradio" aria-checked="false"><i data-ui-icon="check"></i><span>Sent</span></button></div>

<!-- with a search box -->
<button class="ui-btn" data-ui-menu="who">Assign</button>
<div class="ui-menu" id="who" popover aria-label="Assign to"><label class="ui-menu__search"><i data-ui-icon="search sm"></i><input type="search" placeholder="Find a person" aria-label="Find a person"></label>
  <div role="menu" aria-label="People"><button class="ui-menu__item"><span>Malik Osei</span></button></div><p class="ui-menu__none" hidden>Nobody by that name</p></div>

<div class="ui-card" data-ui-context="more" tabindex="0">Right-click me</div>

<button class="ui-btn" data-ui-popover="share">Share</button>
<div class="ui-popover" id="share" popover><div class="ui-field"><label class="ui-label" for="s1">Share by email</label><input class="ui-input" id="s1"></div><button class="ui-btn" data-ui-close>Send invitation</button></div>
```

- A menu holds actions, a popover holds anything else. They find their place, close on Escape and outside, and give the focus back. `data-ui-align="end"` lines up the right edges; `data-ui-anchor="id"` lines up with something larger than the button, such as its `ui-btn-group`; `ui-popover--flush` has no padding.
- Several buttons may share one menu or popover: it moves to the button that is pressed. When the content changes while it is open, it finds its place again.
- The focus goes to the first control of a popover, or to the chosen one when that is a radio, option or link of a set, or to what has `autofocus`. If that control pays or sends something, put `autofocus` on the popover itself.
- `ui-menu__end` is for a time, a price or a count at the end of an item. `data-words="invoice bill"` on an item adds words that its search finds.
- Arrow keys, Home, End, first letter, submenus (right and left) all work. Listen with a plain `click` on the item. A handler that draws the items again keeps the menu open, as a menu that goes a level deeper needs; when the choice is final, call `ui.hide(menu)` first.
- `ui-menu--sheet` and `ui-popover--sheet` come up from the bottom on a phone. Use the first for menus with 4 or more actions, the second for a calendar or a small form.
- What right-click offers must also be reachable from a visible button.

## Dialogs, drawers, sheets

```html
<button class="ui-btn" data-ui-dialog="del">Delete</button>
<dialog class="ui-dialog" id="del">
  <div class="ui-dialog__head"><h2 class="ui-dialog__title">Delete this draft?</h2><button class="ui-btn ui-btn--ghost ui-btn--icon" data-ui-close aria-label="Close"><i data-ui-icon="x"></i></button></div>
  <div class="ui-dialog__body"><p>INV-2046 for $13,777.61 has not been sent. You cannot get it back.</p></div>
  <div class="ui-dialog__foot"><button class="ui-btn" data-ui-close autofocus>Keep it</button><button class="ui-btn ui-btn--danger" data-ui-close="delete">Delete draft</button></div>
</dialog>
<dialog class="ui-dialog ui-dialog--sheet" id="pay"><button class="ui-sheet__grip" type="button"></button><div class="ui-dialog__head"><h2 class="ui-dialog__title">Take a payment</h2></div><div class="ui-dialog__body">...</div></dialog>
```

- Sizes: `--sm` 400, none 480, `--lg` 720, `--xl` 1040. `--drawer` from the right, with `--left` from the left. `--sheet` is a dialog on a desktop and a bottom sheet on a phone, pulled down by its `ui-sheet__grip`. `--full` fills a phone.
- `data-ui-close="delete"` closes with that answer: `dialog.addEventListener('close', () => dialog.returnValue === 'delete')`. Escape, the cross and a press outside give `''`.
- `data-ui-strict`: a press outside does not close it. Use it when typed work would be lost. To ask first instead: `ui:dismiss` is sent before a press outside or on the handle closes it, and `e.preventDefault()` keeps it open. Escape sends the browser's own `cancel`.
- After closing, the focus goes back to the button that opened it, or to its new copy if you drew it again (same id, or same `data-` attributes and words), or to its neighbour. If you move the focus yourself, yours counts.
- In script: `ui.open('del')`, `ui.close('del')`. `ui:open` is sent when it opens: fill it then. In the foot `is-start` pushes a button to the left.
- `autofocus` goes on the safe button of a dangerous question, and on the first field of a form.

## Command panel

```html
<dialog class="ui-dialog ui-dialog--command" id="cmd" aria-label="Go to or do">
  <div class="ui-command">
    <div class="ui-command__head"><i data-ui-icon="search"></i><input class="ui-command__input" id="cmd-in" type="search" role="combobox" aria-expanded="true" aria-controls="cmd-list" aria-label="Search" placeholder="Search or type a command" autocomplete="off" autofocus></div>
    <div class="ui-listbox" id="cmd-list" role="listbox" aria-label="Results"><div class="ui-listbox__label">Recent</div><div class="ui-option" role="option"><i data-ui-icon="receipt"></i><span class="ui-option__text">INV-2046</span><span class="ui-option__end">Invoice</span></div></div>
    <div class="ui-command__foot">Enter to open</div>
  </div>
</dialog>
```

You draw the options, `ui.listbox()` moves through them while the focus stays in the text box:

```js
const nav = ui.listbox(input, list, { pick(option, event) { }, first: true });
input.oninput = () => { list.innerHTML = rows(input.value); nav.refresh(); };
```

`pick` runs on Enter and click. `first: false` starts with nothing chosen; `follow: true` also moves `aria-selected`. `nav.active`, `nav.set(option)`, `nav.all()`. The list sends `ui:active`. It works for search boxes, mentions and slash menus as well. `web/navigation/launchers/` shows it in use.

## Messages

```html
<div class="ui-alert ui-alert--bad"><i data-ui-icon="x-circle"></i><div class="ui-alert__body"><p class="ui-alert__title">3 invoices could not be sent</p><p>The email addresses bounced.</p></div><button class="ui-btn ui-btn--sm">Review</button></div>
<div class="ui-banner"><p>Bank feeds pause this Sunday, 2:00 to 3:30 am.</p><a class="ui-link" href="#x">What this means</a></div>
<button class="ui-btn" onclick="ui.toast('3 orders packed', { action: 'Undo', onAction() {} })">Pack</button>
```

- Next to a field: `ui-error`. About a part of the page: `ui-alert` (`--info --good --warn --bad`; `ui-alert--banner` runs edge to edge). About the whole app: `ui-banner` (`--bad`). Something just happened: toast.
- `data-ui-dismiss` closes the alert, banner, toast, chip or token it is in.
- A toast stays 6 seconds, waits while the pointer or the focus is on it, and is read out. Never the only place for an error that needs work. Kinds `good`, `bad`, `warn`, `info`; `ms: 10000` for an Undo that matters; `ms: 0` keeps it until it is closed.
- **Only the newest Undo stays.** A toast with an `action` takes away the earlier ones with an action, because they would bring back a state that is gone. `replace: false` keeps them side by side (each undoes its own thing), `replace: true` clears all earlier toasts, `replace: 'saved'` only the earlier one with that name. `ui.toast.clear()` clears all.
- **Toasts keep off what stands at the bottom**: `ui-savebar`, `ui-tabbar`, the foot of a sheet or drawer, anything fixed or sticky there, a reply box in a page that does not scroll. Your own bar in the flow: give it `data-ui-foot`, or set `--bar-bottom` to its height. They can still cover the last rows of a list: leave room under it.
- Elsewhere: `at: 'top'`, `'left'`, `'center'` or two of them (`'top center'`) for one toast, `<html data-ui-toasts="left">` for all, `--toast-bottom: 84px` for the distance, `width: 280` or `--toast-width` for the width.
- Where toasts live is itself an open popover. To ask "is something open?" test `.ui-menu:popover-open, .ui-popover:popover-open`, not every `:popover-open`.

## Empty, loading, progress

```html
<div class="ui-empty"><i data-ui-art="money"></i><h3>No bills yet</h3><p>Forward them to bills@harrow.example and they turn up here.</p><div class="ui-empty__actions"><button class="ui-btn ui-btn--primary">Add a bill</button></div></div>
<span class="ui-skel" style="width:60%"></span> <span class="ui-skel ui-skel--circle"></span>
<progress class="ui-progress" max="480" value="312" aria-label="Importing contacts"></progress>
<span class="ui-spinner" role="img" aria-label="Loading"></span>
```

- First run: a picture, what belongs here, the one way to start. No results: say what was searched, offer to clear it, and no picture (a 24px icon at most).
- `ui-spinner--sm` stands in a line of help text. Under 1 second show nothing, then a skeleton in the shape of what comes, and a progress bar with numbers above 10 seconds. `ui-progress--thick`, `--warn`, `--bad` for limits.

## Talk and code

```html
<div class="ui-chat"><span class="ui-chat__day">Today</span><div class="ui-bubble">Is the blue bowl back in stock?</div><span class="ui-chat__meta">Rosa, 9:12 am</span><div class="ui-bubble ui-bubble--me">It arrives on Thursday.</div><span class="ui-chat__meta ui-chat__meta--me">Read 9:15 am</span></div>
<div class="ui-comment"><span class="ui-avatar ui-avatar--2">MO</span><div class="ui-comment__head"><b>Malik Osei</b><time>2:41 pm</time></div><p class="ui-comment__body">Can you check the freight, <span class="ui-mention">@Imogen</span>?</p><div class="ui-comment__foot"><button class="ui-btn ui-btn--ghost ui-btn--sm">Reply</button></div></div>
<div class="ui-code"><div class="ui-code__head">Request<button class="ui-btn ui-btn--ghost ui-btn--sm" data-ui-copy="#snip">Copy</button></div><pre id="snip" tabindex="0"><code>GET /v1/orders
<span class="is-del">limit=10</span><span class="is-add">limit=50</span></code></pre></div>
```

`ui-bubble--note` is a note only the team sees.

## Sign-in and paper

```html
<main class="ui-signin"><form class="ui-signin__form ui-stack"><h1 class="ui-title">Sign in</h1></form><div class="ui-signin__pic"><i data-ui-art="shelf"></i></div></main>
<article class="ui-paper"><h1 class="ui-title">Tax invoice</h1></article>
```

- The picture becomes a strip on top on a phone. Leave `ui-signin__pic` out when the form needs no company.
- `ui-paper` is a sheet that is always light, for anything that gets printed. Printing leaves out the shell, bars and `ui-noprint`.

## Demo states

Each entry in `states` after the first opens with `?state=`, and must look different from the default.

```html
<div data-ui-when="default many">the list</div>
<div data-ui-when="empty" hidden>the empty state</div>
```

`ui.state` is the name (`default` without one). `ui.setState('empty')` switches, and `ui:state` is sent on `document`. It is also sent once at the start, before pickers and menus are set up: apply your state there or from `ui.state`, not both. Calls such as `el.uiSet()` go in `queueMicrotask(() => ...)`. Put `hidden` on what is not in the default, so nothing flashes.

## Script: window.ui

| | |
|---|---|
| `icon(name, 'sm')`, `art(name)`, `icons` | markup of an icon or picture; all icon names |
| `escape(text)` | for anything you put into `innerHTML` |
| `matches(text, query)`, `mark(text, query)` | every word of the query is in the text; the text with `<mark>` around hits, already escaped |
| `keyText('mod+k')`, `isKey(event, 'mod+k')` | write a key, test for a key |
| `open(id, by)`, `close(id, value)` | dialog |
| `show(el, by, { align, side, width, at: { x, y }, from, manual })`, `hide(el)`, `place(el, by, o)` | float any element beside another, or at a point (a text cursor); `from` is another element to line up with |
| `listbox(input, list, options)` | see [Command panel](#command-panel) |
| `toast(text, { kind, action, onAction, ms, replace, at, width })`, `toast.clear()` | gives you the element; `.remove()` takes it away |
| `chart(figure, spec)` | |
| `money(1234.5)`, `money(n, '')` | `$1,234.50`, with a real minus sign |
| `date.today() .parse(text, from) .parseSpan(text, from) .text(d) .iso(d) .fromIso(s) .addDays(d, n) .addMonths(d, n) .MONTHS .DAYS` | days, without the time zone traps |
| `write(input, text)` | sets a field, on leaving it or at every key, and undo keeps working |
| `settle(el, ms)` | what has just opened takes no press and no Enter for `ms` (500), see [Buttons](#buttons) |
| `say(text)` | read out by a screen reader |
| `emit(el, type, detail)`, `enhance(el)` | your own event; set up markup outside the page body's reach (rarely needed) |
| `state`, `setState(name)` | demo states |

Events, all bubbling, all with `detail`: `ui:change` `ui:select` `ui:query` `ui:files` `ui:active` `ui:open` `ui:dismiss` `ui:state`.
An element with an id is not a safe global when the name is taken (`name`, `status`, `top`): use `document.getElementById`.

In a frame on another page `focus()` and `scrollIntoView()` scroll only the demo, never the page around it: `demo.js` does that. `hf.on('theme', fn)` tells you when the theme changes (a canvas needs it), `hf.paused` and `hf.on('pause')` when to stop moving, `hf.announce()` is `ui.say()`.

## Phone

The same file has to be right at 360 to 1600px. With a finger or under 640px the kit gives every control 40px or more, with a 44px target, and 16px text in fields, so the phone does not zoom. You do the rest:

- Under 860px: no sidebar, one column. Under 640px: tables turn into cards, menus and dialogs into sheets, if you asked for it.
- Own small buttons: `min-height: 44px` under 640px.
- Nothing may need hover. Nothing may scroll sideways except a strip that shows it does (tabs, a pinned table).
- The main action near the thumb: a sticky bar at the bottom, or a sheet foot. With `ui-savebar` a focused field scrolls clear of it; for your own bar, or a higher one, set `--bar-bottom: 96px` on `html`. Your own `scroll-padding` on `html` wins over the kit's.

## Traps that builders met again and again

- **Phone tables (`ui-table--reflow`):** use each `data-m` value once per row; two cells with the same value lie on top of each other. The tick-all box goes with the table head, so give phones a button.
- **Grids:** `ui-segment`, `ui-stepper` and `span`s inside `ui-menu__item` stretch. Set `justify-self: start`, or `flex: none` with a width.
- **`ui-segment`:** every button needs `aria-pressed`. An empty `data-value` sends the words: use `data-value="all"`.
- **`ui-tabs`:** `margin-inline`, never `padding-inline`, or the page scrolls sideways on a phone.
- **Buttons that lose their click:** if a `change` or `blur` handler rewrites or moves a button while it is being pressed, the browser drops the click. Write its text only when it differs, and show errors after blur about 250 ms later.
- **Popovers** never send `ui:open` (dialogs do): listen to `beforetoggle`.
- **Values set by script:** `uiSet()` works from the window's `load` event on. After setting the `value` of a stepper's box, send a bubbling `input` event.
- **`<output for="slider">`** is overwritten with the bare number: leave out `for` if you format it yourself.
- **`data-ui-date`** needs its calendar button. `ui.date.DAYS` starts on Sunday.
- **`data-today`** may be another date when the page is about school or working days: 28 December is a holiday.

## Before you finish

1. `node scripts/check.mjs <type>`, `shots.mjs`, `measure.mjs`, `drive.mjs`: see `scripts/README.md`.
2. Look at 1280 and 390, in `plain`, `plain-dark` and one loud theme (`?theme=blueprint`).
3. Once with the keyboard only. Is the focus always visible, and back where it was after closing?
4. Long names, nothing, one, two hundred, an error.
5. Count the filled buttons (one) and the colours that are not black, grey or the accent (is each one an exception?).

For the kit itself: icons live in `icons.svg` and pictures in `art.svg`; after an edit run `node kit/sync-icons.mjs`. Themes: `node scripts/check-themes.mjs`.
