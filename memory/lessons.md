# Lessons from running the work

**Stops and limits**
- About 85 agents at once used up a week's allowance in one day, and some 150 steps were cut off together. Finish before you start: tests before new builds. Commit finished work often.
- To find what was cut off: `node scripts/check.mjs --static`. "No results for ..." is an option that was built and not tested, `missing "final"` a component that was tested once and not finished. A type without `review.json` was never tested, and the check does not complain about that.
- The repo folder was moved while agents were running, and all their absolute paths broke. Stop the runs first.

**Agents**
- Two testers in one type at the same time happened because new options were started before the first test was over. Look who is still working on a type before you give it to somebody.
- An added option does not need the whole type tested again: the goals already in `review.json`, on the new option and its two closest neighbours.
- Ask researchers for "surprising patterns" and you get an atlas without buttons. Plan the ordinary pieces first.
- Agents misread limits as targets: "at most 6 lines" in the spec left 43 options without a reason to choose them.
- Options that look alike confuse a fresh agent. A search for such pairs found 88. After a wave, look for new ones and add a line on when to take which.
- Test the way in from time to time: give a fresh agent only the address of the repo or the site and one UI task.

- A builder cleaned up with a broad `pkill` and stopped a server that was not its own (2026-12-31). The build workflow now says: stop only what you started, by its number.
- Before a wave, compare the new briefs with the ids and names of all existing options, not only of the same type. `shop-home-pages/marketplace-home` was planned although `selling-forms/marketplace-home` was there.

**Publishing**
- Build the index from exactly what is committed. Pages of an unfinished type in `index/` make GitHub report "stale".
- Every push used to cancel the check that was running, so none ever finished. That is why only pull requests cancel now.
- Agents that start scripts in the repo folder leave `*.err`, `*.log` and `goals.json` in the root. They are rubbish: do not commit them.

- A Pages run that failed at "deploy" fails again when it is run again, because it then finds two uploads. Start a new run: `gh workflow run pages.yml`.
- GitHub forwards the old address of a renamed repo, but not its Pages address. After a rename follow the old links in a browser at once.
- Publish a wave from its own git worktree: copy finished folders in, check, index, commit, push to `main`. Half-built types of other agents then stay out.

**The machine**
- With load above about twice the number of cores, tests give wrong timings. Start nothing new and find the cause.
