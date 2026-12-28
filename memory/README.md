# Memory

What an agent working **on** handfeel-ui-library needs and cannot find in the docs, the code or git history. (Agents that only use the library start at `llms.txt`.) The goal and the rules are in [docs/BRIEF.md](../docs/BRIEF.md) and the two specs.

| File | Read it for |
|---|---|
| [state.md](state.md) | What is finished and what is open right now. Read this first |
| [decisions.md](decisions.md) | What the owner decided, and why. Do not reopen these |
| [lessons.md](lessons.md) | What went wrong in running the work, and what to do instead |
| [next.md](next.md) | What to build next, ranked. [waiting.json](waiting.json) holds finished texts for some of it |

- Update `state.md` before you stop, also in the middle of something: what is half done, in which files.
- The owner decides or corrects something: write it in `decisions.md` the same day, with the reason.
- Correct or delete what is no longer true. A rule for demos or formats belongs in `docs/`, not here.
- This repo is public: no names, emails, paths of somebody's computer, keys, or anything about the owner's other projects.
