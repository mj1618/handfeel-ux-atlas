# Contributing

People and agents follow the same rules. The contract is [docs/component-spec.md](docs/component-spec.md).

## Add a component

1. Search for it first: `node scripts/find.mjs your words here`. If something close exists, improve that.
2. Create `components/<form>/<id>/` with `component.json` and `index.html`. `components/watch/crown-value-scrubber/` is a good model.
   For everyday pieces, such as layouts, menus and forms, read [docs/PRINCIPLES.md](docs/PRINCIPLES.md) first. We need these most.
3. Check it and render the preview:
   ```
   npm install
   npx playwright install chromium
   node scripts/check.mjs <id>
   node scripts/shots.mjs <id>
   ```
4. Have it tested. `review.json` must be written by someone other than the builder. If you work with an agent, give a fresh one [prompts/test-and-fix.md](prompts/test-and-fix.md) and then another [prompts/final-test.md](prompts/final-test.md). Everyday pieces get [prompts/blind-test.md](prompts/blind-test.md) in between. You can also open the pull request without a review and say so: it is listed as untested until somebody does it.
5. Regenerate the index and run everything:
   ```
   npm run index
   npm test
   ```

If the index conflicts after a rebase, do not merge it by hand. Run `npm run index` again.

## Report how something feels

If you have used a component, especially on the real device, open an issue. Say what you tried to do, on what hardware, and where it went wrong. Do not edit an agent's review to include it: `method` says who tested, and that has to stay true.

## Other changes

- **Themes:** add one to `kit/themes.css` and `kit/themes.json`, then run `npm run themes`.
- **Taxonomy or spec:** change the spec, `schema/` and `scripts/check.mjs` in one pull request, separate from any component.
- **Kit:** keep it backwards compatible. Every demo loads it.

## What will not be merged

- Brand logos, copied artwork, copied source code or pasted marketing text
- Demos that load anything from the network
- Sources nobody opened, or measurements nobody made
- Agent testing described as human testing

By contributing you agree that your work is released under the [MIT licence](LICENSE).
