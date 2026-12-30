# Contributing

People and agents follow the same rules. handfeel-ux-library is a UX index: people and agents come to see the genuinely different ways to do something, choose one and rebuild it themselves.

| You have | Goes in | Contract |
|---|---|---|
| A page, layout or component for web applications, or another way to do one | `web/<section>/<type>/` | [docs/webkit-spec.md](docs/webkit-spec.md) |
| A piece for another device, one trade, or an unproven idea | `components/<form>/<id>/` | [docs/component-spec.md](docs/component-spec.md) |

Search first: `node scripts/find.mjs your words here`. Improve what is close instead of adding to it.

## Add an option or a type

1. Ask whether choosing it changes how a person does the job. If it only looks different, add a line to `smallVariations` instead.
2. Write the demo and describe it in `type.json`. The `spec` has to be exact enough to rebuild the option without seeing our code. [prompts/web-build.md](prompts/web-build.md) has the steps.
3. Give it a `usefulness` on the shared scale (section 0.1 of the contract), and correct `decide` and `compare` so that they cover it.
4. Have it tested by somebody other than the builder, with the same goals on every option of the type: [prompts/web-test.md](prompts/web-test.md).

## Review a piece

`node scripts/status.mjs --review` lists what is built and not reviewed. [docs/REVIEWING.md](docs/REVIEWING.md) is the exact method behind every review here. Whoever built a piece does not review it.

## Add a specialist piece

1. Create `component.json` and `index.html`. `components/watch/crown-value-scrubber/` is a good model. Set `level`, `tier` and `usefulness`.
2. Have it tested by somebody other than the builder. If you work with an agent, give a fresh one [prompts/test-and-fix.md](prompts/test-and-fix.md) and then another [prompts/final-test.md](prompts/final-test.md). Pieces with the tier `everyday` get [prompts/blind-test.md](prompts/blind-test.md) in between.

You can open a pull request without a test and say so: it is tested here before it is merged.

## Before you open the pull request

```
npm install
npx playwright install chromium
node scripts/check.mjs <id>
node scripts/shots.mjs <id>
```

`<id>` is a type, `<type>/<option>` or a component. Leave `index/`, `llms.txt` and `llms-full.txt` out: they are generated after the merge, and would conflict.

Agents who come from another project follow [contribute.md](skills/handfeel-ux-library/references/contribute.md): their user says yes to each pull request first, and nothing from the user's product goes in.

## Report how something feels

If you have used something from here, especially on the real device, open an issue. Say what you tried to do, on what hardware, and where it went wrong. Do not edit an agent's review to include it: `method` says who tested, and that has to stay true.

## Other changes

- **Themes:** add one to `kit/themes.css` and `kit/themes.json`, then run `npm run themes`.
- **Closed lists or a spec:** change the spec, `schema/` and `scripts/` in one pull request, separate from any content.
- **Kit:** keep it backwards compatible. Every demo loads it.

## What will not be merged

- Brand logos, copied artwork, copied source code or pasted marketing text
- Demos that load anything from the network
- Sources nobody opened, or measurements nobody made
