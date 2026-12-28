# Look it up

**From the web:**

1. <https://mj1618.github.io/handfeel-ui-library/llms.txt> lists every type with its job, and which types make up a screen or an app.
2. `https://mj1618.github.io/handfeel-ui-library/index/types/<type>.md` has everything about one: Choose (if-then lines), Compare (a table), then for each option best for, avoid when, anatomy, flow, states, keyboard, phone, accessibility and wording. It can be long. Read Choose, Compare and Pitfalls first, then only the options you consider.
3. Each option links a desktop and a phone picture. Look at them for your candidates: text hides how busy a layout is.

Nothing under your word for it? Grep `https://mj1618.github.io/handfeel-ui-library/index/catalog.jsonl`, one line per option, with other names. An address with `?type=<type>` is the page `index/types/<type>.md`.

**With a checkout** (Node 20 or later): `node scripts/find.mjs orders table`, `--app accounting`, `--section auth`.

Rebuild the behaviour with the product's own components. The demo code only shows the idea. Test results there come from agents on demo data, and some types have none yet: a reason to shortlist, not proof for this product.

If the user has to decide something, `https://mj1618.github.io/handfeel-ui-library/?type=<type>&compare=<option>,<option>` shows two options live, side by side.

**Real products,** when the index has no good match or the trade has its own habits: three or four that are known for this job, one of them used all day in that trade. Help centres, public demos and design systems show the screens without an account. For each, one line: what the person does first, what is on the screen then, how it copes with a lot of data or a mistake, and the address. Name a product as a source only if you opened a page that shows it. Group them by how they work: five products are often two or three ideas.
