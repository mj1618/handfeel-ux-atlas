# Give something back

handfeel-ui-library is open: everybody's agents use what is added. Repo: <https://github.com/mj1618/handfeel-ui-library>, MIT.

## Worth sharing

- **A new option or type:** a way to do a page, layout or component that the library does not have, that works differently, and that would help other products too.
- **A better answer:** your tests showed that a "Choose" line, a trade-off or a described behaviour is wrong or incomplete.
- **A piece from the list:** [index/status.md](https://mj1618.github.io/handfeel-ui-library/index/status.md) shows what is mapped but not built, and what is built but not reviewed. Take one, and open a draft pull request `Build: <piece id>` or `Review: <piece id>` first, so nobody does it twice. The method for reviews is [docs/REVIEWING.md](https://mj1618.github.io/handfeel-ui-library/docs/REVIEWING.md).
- **A piece missing from the map:** one entry in `map/<area>.json` with its name, its job and a link.
- **Not:** another look, something that only makes sense in this product, or an option that lost its tests.

Search first: `https://mj1618.github.io/handfeel-ui-library/index/catalog.jsonl`, and the open pull requests.

## Ask first, every time

A pull request is public and comes from the user's GitHub account. No saved answer covers it. Look at the line "Contributing back" in the project's `AGENTS.md` or `CLAUDE.md`:

- **suggest it:** you may ask the question below. It is not a yes to any pull request.
- **no:** do not ask, unless the user brings it up.
- **no such line:** ask the question below, and with it whether you may suggest such things in future. Save that second answer in the block, in the words of the [skill](../SKILL.md).

Ask once, when the task is done, and only if there is something worth sharing:

> This {thing} is not in handfeel-ui-library and could help others. Shall I share it as a public pull request from your GitHub account? I rebuild the idea with invented content. Nothing from your product goes in: no code, names, data or screenshots.

The pull request shows the user's GitHub name, so readers can connect the idea with them. No answer or a no: leave it. If the idea may belong to an employer or a client, say so in the question.

## Do it

1. **Is it new?** Search `index/catalog.jsonl` as above, and the open pull requests:
   ```
   gh pr list --repo mj1618/handfeel-ui-library --search "<words>"
   ```
2. **Work outside the user's project,** in a copy of the library, with the private address GitHub offers for commits:
   ```
   gh repo fork mj1618/handfeel-ui-library --clone && cd handfeel-ui-library
   git config user.name "$(gh api user -q .login)"
   git config user.email "$(gh api user -q '"\(.id)+\(.login)@users.noreply.github.com"')"
   git switch -c add-<type>-<option>
   npm install && npx playwright install chromium
   ```
3. **Read** `AGENTS.md`, `docs/webkit-spec.md`, `kit/ui.md`, and one finished type close to yours. An option goes into the type whose job it does; a new type only when no job fits.
4. **Rebuild, do not copy.** Write the demo new, with the library's own kit and invented content from **another trade** than the user's. Describe the behaviour in `type.json` so exactly that somebody can rebuild it without the demo. Set `origin`: `sourced` with the pages you opened, or `original` with `newIdea`. Steps 2 to 4 of `prompts/web-build.md` say how good it has to be.
5. **Test it** with a fresh agent that has only the goals: your option and the two closest to it. If the type has a `review.json`, use its goals and add your option's results. If it has none, put the results in the pull request. Leave the other options as they are, and mention what is wrong with them. Not tested? Say so; it is then listed as built and not reviewed, and the check only warns.
   From the user's product, at most a general sentence: "won against a filter menu in one product, 4 fresh agents".
6. **Check:** `node scripts/check.mjs <type>` and `node scripts/shots.mjs <type>/<option>`. It must show no FAIL; warnings about types that do not exist yet, or about other options, are not yours.
7. **Add only your own files,** then read everything that will be public: the diff, the pictures, the commit message and the text of the pull request. Look for names, addresses, prices, keys, paths and anything else of the user's.
   ```
   git add web/<section>/<type>/type.json web/<section>/<type>/<option>.html web/<section>/<type>/previews/<option>*
   git diff --cached
   ```
   Also `review.json` if you changed it. Not `index/`, `llms.txt` or `llms-full.txt`: they are generated after the merge.
8. **Push and open it.** The text follows `.github/pull_request_template.md`. One option or type for each pull request.
   ```
   git commit -m "Add <option> to <type>" && git push -u origin HEAD
   gh pr create --repo mj1618/handfeel-ui-library --title "Add <option> to <type>" --body-file <file>
   ```
9. **Give the user the link.** Answer review comments only if the user wants you to.

The files in `prompts/` were written for the library's own batches. Where they differ from this page, such as "no git" or fixing every option of a type, this page counts.

**Less work:** without `gh`, or for an idea you do not want to build, open an issue with the job, how it works, and why the options that exist do not fit. The same question comes first.
