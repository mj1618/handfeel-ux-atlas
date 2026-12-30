# Look it up

**From the web:**

1. <https://mj1618.github.io/handfeel-ux-library/llms.txt> lists every type with its job, one line each. Building a whole page? <https://mj1618.github.io/handfeel-ux-library/index/by-screen.md> says which types it is made of. Starting a product? <https://mj1618.github.io/handfeel-ux-library/index/by-app.md> has the types with options for that kind of app. For a watch, phone, car, TV or other device: <https://mj1618.github.io/handfeel-ux-library/index/specialist.md>.
2. `https://mj1618.github.io/handfeel-ux-library/index/types/<type>.md` is short: Choose (if-then lines), Compare (a table), a paragraph and pictures per option, Pitfalls. Choose there. Then `https://mj1618.github.io/handfeel-ux-library/index/types/<type>/<option>.md` has the full behaviour of one option: anatomy, flow, states, keyboard, phone, accessibility and wording. Read it only for the options you build.
3. Each option links a desktop and a phone picture. Look at them for your candidates: text hides how busy a layout is.

Nothing under your word for it? Grep `https://mj1618.github.io/handfeel-ux-library/index/catalog.jsonl`, one line per option, with other names. An address with `?type=<type>` is the page `index/types/<type>.md`.

**With a checkout** (Node 20 or later): `node scripts/find.mjs orders table`, `--app accounting`, `--section auth`.

Rebuild the behaviour with the product's own components. The demo code only shows the idea. Test results there come from agents on demo data, and some types have none yet: a reason to shortlist, not proof for this product.

If the user has to decide something, `https://mj1618.github.io/handfeel-ux-library/?type=<type>&compare=<option>,<option>` shows two options live, side by side.

**Real products,** when the index has no good match or the trade has its own habits: three or four that are known for this job, one of them used all day in that trade. Help centres, public demos and design systems show the screens without an account. For each, one line: what the person does first, what is on the screen then, how it copes with a lot of data or a mistake, and the address. Name a product as a source only if you opened a page that shows it. Group them by how they work: five products are often two or three ideas.
