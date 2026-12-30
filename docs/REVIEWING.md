# Reviewing a piece

How a piece gets from **built** to **reviewed**, step by step, so that every review in this repo is made the same way and the results can be compared. The details an agent needs while testing are in the prompts named below; this page is the way through them.

A review answers four questions: does a person see at once what matters, can somebody who has only a goal reach it, how does it feel, and is what we say about the piece true? It ends with a better demo, corrected advice and a test record, not only with a list of complaints.

## The rules that make it worth something

1. **Judge as a person, not as a bot.** This comes before everything else. Agents take in a full screen without effort; people look at two or three spots, read a fifth of the words and take the first thing that seems right. Read [people.md](../skills/handfeel-ux-library/references/people.md) first and do its look before you use the piece. That a goal was reached is the least it must do. What was found only by reading everything counts as a fault, and "all the information is there" is never a strength.
2. **Fresh eyes.** The reviewer has not built the piece, and uses it before reading its code, its spec or an earlier review. With agents: a new agent that gets the prompt and nothing else.
3. **Goals, not instructions.** A goal is what a busy person wants, in words that are not on the screen. "Send the plumber his money", not "press Pay invoice".
4. **Real use.** Pictures of the screen and real pointer, touch and key events in a real browser (`scripts/drive.mjs`). Never set state by script.
5. **Only what was seen.** Never invent or estimate a number. What was not measured is `null` or is said to be missing. Agents test here, so never write or suggest that a person did. If a person did test, say so in `tester`, without a name.
6. **Fix, then test again.** The numbers in the record belong to the final version. What was wrong goes into `fixed` or `findings`.

## Take one

```
node scripts/status.mjs --review      built and not reviewed, most useful first
gh pr list --repo mj1618/handfeel-ux-library --search "Review:"
```

Open a draft pull request `Review: <piece id>` before you start, so nobody does it twice. Set up once: `npm install && npx playwright install chromium`.

## A type of the web index (`web/`)

Prompt: [prompts/web-test.md](../prompts/web-test.md). Format of the record: [webkit-spec.md](webkit-spec.md), section 5. One reviewer takes all options of a type, because they are compared.

| Step | What you do | Done when |
|---|---|---|
| 1. Names and pictures | Look only at names and preview pictures | You can say what each option is and how it differs. If not, that is a blocker |
| 1b. The look | `node scripts/glance.mjs <type> --out <dir>`, then the six steps of [people.md](../skills/handfeel-ux-library/references/people.md) for every option: blurred picture first, then the sharp one, before any text or code | Written down for each: what the eye lands on first, second and third, whether that answers the main goal, and what can go |
| 2. Goals | From `job` alone, write 3 to 5 goals, one of them a hard case. The same for every option | No goal uses a word from the screen |
| 3. Use | Every goal on every option, at 1280 and 390 px | Per goal: reached, found by glance, scan or read, presses, wrong turns, first press right, ease out of 7 (at most 4 when found by reading) |
| 4. Break | Keyboard only, double presses, very long text, nothing found, Escape, back, both ends, 360 px, dark theme | Every fault is written down before anything is repaired |
| 5. Looks | Alignment, spacing, hierarchy, overflow, contrast, as a design director | Ugly counts as a fault |
| 6. Fix | Every blocker and major, and cheap minors, at the cause. Too much on the screen is fixed by taking away, not by adding a hint | The failed goals were done again; after a large fix, all of them |
| 7. Correct the claims | `spec`, `decide`, `compare`, `tradeoffs`, names, `usefulness` | They say what you saw. Two options that turned out the same are merged |
| 8. Record | `review.json`, with `best`: which option for which situation, and the result that shows it | `check` has no FAIL, `shots` are new |

**Adding one option to a type that has been reviewed:** the goals of the type on your option, up to three goals of its own, and those also on its two nearest neighbours. Leave the other results alone.

**Visual designs** (`-designs`): the same, plus one goal: name in three words what kind of business the look suggests, and whether it is that business.

## A piece for another device (`components/`)

Three passes, each by somebody new. How they hang together: [PROCESS.md](PROCESS.md). Format: [component-spec.md](component-spec.md).

| Pass | Prompt | Writes |
|---|---|---|
| 1. Test and fix | [test-and-fix.md](../prompts/test-and-fix.md): do the tasks as somebody in that situation, break it, measure, write findings, fix, do it again | `rounds` in `review.json` |
| 2. First use without help, for everyday pieces | [blind-test.md](../prompts/blind-test.md): five goals from pictures alone, by an agent that may read nothing. The bar: all reached, first press right in 4 of 5, mean ease 6 | a result file, copied into `final.blind` |
| 3. Final test | [final-test.md](../prompts/final-test.md): all tasks again, scores, measurements, what is easy and hard | `final` in `review.json` |

It counts as reviewed when `final` is there.

## Words for the result

| Word | Meaning |
|---|---|
| `blocker` | A task cannot be done, or something is lost |
| `major` | People will go wrong or give up. The eye lands on the wrong thing, or the answer is found only by reading everything. Also: shut out by keyboard, touch or contrast |
| `minor` | Rough, but it works |
| `ship` | Nothing major is open |
| `ship-with-caveats` | Works; the open issue is named and somebody choosing it should know |
| `needs-work` | Goes back to fixing, then to a new reviewer |

Ease runs from 1 to 7, scores from 1 to 5 with 3 as ordinary. Most good pieces are a 3 or 4 somewhere. An original idea gets no bonus: same goals, same measure, and if it wins at nothing that matters it is removed. People like the familiar, so a new idea has to be clearly better.

Reviews from before 31 December 2026 did not look this way. They have no `glance` in the record, the page of the type in `index/types/` says so, and `node scripts/status.mjs --again` lists them. They show that a piece works, not that it is easy for a person.

## Finish

```
node scripts/check.mjs <id>           no FAIL, and no warning "with slightly wider fonts"
node scripts/shots.mjs <id>           only if the picture changed
node scripts/status.mjs <id>          now says reviewed
```

Do not commit `index/`, `llms.txt` or `llms-full.txt`; they are generated after the merge. In the pull request say what you tested, what you changed, what is still open, and which agent or model tested.

**With an agent:** "Review the piece `<id>` in this repo. Follow docs/REVIEWING.md exactly." For many types at once, `.claude/workflows/build-web.js` hands out the same prompts.
