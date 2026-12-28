# Give something back

handfeel-ui-library is open: everybody's agents use what is added. Repo: <https://github.com/mj1618/handfeel-ui-library>, MIT.

## Worth sharing

- **A new option or type:** a way to do a page, layout or component that the library does not have, that works differently, and that would help other products too.
- **A better answer:** your tests showed that a "Choose" line, a trade-off or a described behaviour is wrong or incomplete.
- **Not:** another look, something that only makes sense in this product, or an option that lost its tests.

Search first: `https://mj1618.github.io/handfeel-ui-library/index/catalog.jsonl`, and the open pull requests.

## Ask first, every time

A pull request is public and comes from the user's GitHub account. A saved yes to using the library does not cover it. Ask once, when the task is done, and only if there is something worth sharing:

> This {thing} is not in handfeel-ui-library and could help others. Shall I share it as a public pull request from your GitHub account? I rebuild the idea with invented content. Nothing from your product goes in: no code, names, data or screenshots.

No answer or a no: leave it. If the idea may belong to an employer or a client, say so in the question.

## Do it

1. **Work outside the user's project,** in a copy of the library:
   ```
   gh repo fork mj1618/handfeel-ui-library --clone
   cd handfeel-ui-library && git switch -c add-<type>-<option>
   npm install && npx playwright install chromium
   ```
2. **Read** `AGENTS.md`, `CONTRIBUTING.md`, `docs/webkit-spec.md`, and one finished type close to yours. The steps are in `prompts/web-build.md`.
3. **Rebuild, do not copy.** Write the demo new, with the library's own kit and everyday invented content. Describe the behaviour in `type.json` so exactly that somebody can rebuild it without the demo. Set `origin`: `sourced` with the pages you opened, or `original` with `newIdea`.
4. **Test side by side.** A fresh agent does the same goals on every option of the type, with `prompts/web-test.md`. Not possible? Leave `review.json` alone and say "not tested". Results from the user's product stay out, apart from a general sentence such as "won against a filter menu in one product, 4 fresh agents".
5. **Check:** `node scripts/check.mjs <type>` and `node scripts/shots.mjs <type>`. Do not commit `index/`, `llms.txt` or `llms-full.txt`: they are generated after the merge.
6. **Look at the whole diff** for anything of the user's: names, addresses, prices, keys, paths, screenshots, comments. The commit shows the name and email set in git; if the user wants that private, use GitHub's noreply address.
7. **Push and open it:**
   ```
   git add web/<section>/<type> && git commit -m "Add <option> to <type>"
   git push -u origin HEAD
   gh pr create --repo mj1618/handfeel-ui-library --title "Add <option> to <type>" --body-file <file>
   ```
   The body follows `.github/pull_request_template.md`. One type or option for each pull request.
8. **Give the user the link.** Answer review comments only if the user wants you to.

**Less work:** without `gh`, or for an idea you do not want to build, open an issue with the job, how it works, and why the options that exist do not fit. The same question comes first.
