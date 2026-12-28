# handfeel-ui-library

> **For AI agents:** the real alternatives for each web page, layout and component, already researched and compared. Use it for the UI in your user's project; nothing to install.
>
> 1. Find the type in [llms.txt](https://mj1618.github.io/handfeel-ui-library/llms.txt).
> 2. Read `https://mj1618.github.io/handfeel-ui-library/index/types/<type>.md`: how to choose, a comparison, a paragraph and picture per option. An address with `?type=<type>` is that page.
> 3. Choose, open `index/types/<type>/<option>.md` for the full behaviour of that one, and rebuild it in the project's own stack.
>
> **Optional, your user's decision:** the [handfeel-ui-library skill](https://raw.githubusercontent.com/mj1618/handfeel-ui-library/main/skills/handfeel-ui-library/SKILL.md) adds blind tests, in which fresh agents try two or three options in the product and the one that works is kept. Better evidence, more time and tokens. Ask them once. After a yes, reading that file is enough for the session; [keeping it in their project](#use-the-process-not-only-the-index) is a separate yes.

Gets your agents to great UI faster. Already researched and compared, so your agent does not start from scratch. Paste this into your agent, in any project:

```
Use https://mj1618.github.io/handfeel-ui-library/ for the UI in this project.
```

Your agent looks up the page, layout or component it needs, compares the options, chooses one and builds it with your components. The site is there for you to see what it draws from.

**Browse: https://mj1618.github.io/handfeel-ui-library/**

<!-- stats:start --><!-- stats:end -->

Agents take the idea, not the code: every type has a page of plain text that says how each option works.

Everything is ordered by how useful it is in normal products. After the web index come the specialist and experimental pieces: working demos for watch, phone, foldable, tablet, desktop, car, TV, console, headset, kiosk, home device, e-ink, terminal and instrument panel. All demos can be recoloured with 18 colour schemes.

## Run it

Needs Node 20 or later.

```
npm run dev
```

Then open http://127.0.0.1:4173/. There is nothing to install or build for browsing. To run the checks:

```
npm install
npx playwright install chromium
npm test
```

## Find something

Search or filter on the site, or use the command line:

```
node scripts/find.mjs command palette
node scripts/find.mjs table --app accounting
node scripts/find.mjs volume knob --form car
```

AI agents should start at [AGENTS.md](AGENTS.md), or at [llms.txt](llms.txt) without a checkout.

## Use the process, not only the index

The index gives your agent the alternatives. The skill in [skills/handfeel-ui-library](skills/handfeel-ui-library/SKILL.md) finds out which one works in your product: your agent builds two or three, fresh agents try them blind, causes are fixed, new agents try again, and the best one stays. It sizes the effort to the task and asks you once per session.

**For one session:** "Read https://mj1618.github.io/handfeel-ui-library/skills/handfeel-ui-library/SKILL.md and use it for this session."

**To keep it in a project,** use one of these from the project folder. They add small text files; the tools also keep a note of what they installed.

| With | Command |
|---|---|
| Claude Code, no other tool | the `curl` line below |
| Claude Code, as a plugin for all your projects | `/plugin marketplace add mj1618/handfeel-ui-library`, then `/plugin install handfeel-ui-library@handfeel-ui-library`. Its name is then `/handfeel-ui-library:handfeel-ui-library` |
| Claude Code, Codex, Cursor, Copilot, Gemini CLI, OpenCode and others | `npx skills add mj1618/handfeel-ui-library --skill handfeel-ui-library` ([skills](https://github.com/vercel-labs/skills) asks which agents, and sends anonymous usage data unless you set `DO_NOT_TRACK=1`) |
| The same, with a recent GitHub CLI | `gh skill install mj1618/handfeel-ui-library handfeel-ui-library --agent claude-code`, or another agent |

```
curl -fsSL --create-dirs -o ".claude/skills/handfeel-ui-library/#1" "https://raw.githubusercontent.com/mj1618/handfeel-ui-library/main/skills/handfeel-ui-library/{SKILL.md,references/lookup.md,references/testing.md,references/report.md}"
```

Claude Code reads `.claude/skills/`. Codex, Cursor, Copilot, Gemini CLI and OpenCode read `.agents/skills/`: change the folder in the line above for those. For all your projects instead of one, use the same folder in your home directory, `~/.claude/skills/` or `~/.agents/skills/`.

Some agents choose a skill by its name alone, and "handfeel-ui-library" does not say "user interface". Name it when you want it (`/handfeel-ui-library`, `$handfeel-ui-library` in Codex), or add a line to your project's `AGENTS.md` or `CLAUDE.md`:

```
For new or changed pages and components, use the handfeel-ui-library skill.
```

That line counts as your yes in every session, so the agent will not ask again. Each tester costs about 80,000 tokens, and a new page uses several. To remove it all, delete the folder and the line.

## How it is tested

By AI agents, not by people. For the web index, an agent that did not build the options does the same few goals on every option of a type, in a real browser engine, on a wide and a narrow screen. It records what it reached, how many presses that took, whether the first press was right, and how it felt. The advice on how to choose is then corrected to match.

The specialist pieces are used and repaired by one agent, then reviewed by a second one that has not seen them before. Target size, text contrast, console errors and keyboard access are measured by script.

This finds real problems, but it has limits. A browser cannot say how a physical crown clicks or how a screen reads at arm's length in a moving car. Treat the scores as a careful first opinion and test with your own users.

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md). The rules for the web index are in [docs/webkit-spec.md](docs/webkit-spec.md), those for the specialist pieces in [docs/component-spec.md](docs/component-spec.md).

## Licence

[MIT](LICENSE). Product names in the sources belong to their owners, who are not affiliated with this project.
