# The process

How a wave of pieces for `components/` gets made. Types and options for the web index follow [webkit-spec.md](webkit-spec.md) instead: its sections 4 and 5 say how demos are built and how all options of a type are tested side by side with the same goals. The prompts are [web-build.md](../prompts/web-build.md) and [web-test.md](../prompts/web-test.md). The rules below about staying out of each other's way hold for both.

For components: Read [BRIEF.md](BRIEF.md) for the intent, [component-spec.md](component-spec.md) for the rules and [PRINCIPLES.md](PRINCIPLES.md) for how everyday screens should behave.

```
research ─┐
          ├─> curate ─> build ─> test and fix ─> blind test ─> final test ─> integrate
invent  ──┘                                      (everyday)
```

An orchestrator hands out the prompts and reads the replies. It does not build, test or fix.

| Step | Prompt | One agent takes | Writes only |
|---|---|---|---|
| Research | [research.md](../prompts/research.md) | one territory, 6 to 10 candidates | `research/<territory>.json` |
| Invent | [invent.md](../prompts/invent.md) | one theme, 6 to 10 candidates | `research/original-<theme>.json` |
| Curate | [curate.md](../prompts/curate.md) | the whole wave | `research/backlog-<wave>.json` |
| Build | [build.md](../prompts/build.md) | one batch, about 3 components | its component folders |
| Test and fix | [test-and-fix.md](../prompts/test-and-fix.md) | one batch it did not build | the same folders |
| Blind test | [blind-test.md](../prompts/blind-test.md) | one everyday component, seen for the first time | one result file in scratch |
| Final test | [final-test.md](../prompts/final-test.md) | one batch it has never touched | `review.json` in those folders |
| Integrate | [integrate.md](../prompts/integrate.md) | the whole wave | generated files, README counts, small repairs |

The sizes are starting points. The first wave planned 60 batches of 2 or 3 components. An agent with too many starts to repeat itself, and the last ones get less care. Put components that share a device, an input or a problem in the same batch, so the agent can make them differ on purpose.

## Run a wave

**0. Look at what is there.**

```
npm install && npx playwright install chromium
npm test
node scripts/find.mjs --list category
```

`index/facets.json` has the counts per form factor, category, domain, style and interaction. Choose territories where they are low.

**Most useful first.** Ordinary web work belongs in the web index, so look there before you propose a component. Score every candidate for `usefulness` ([webkit-spec.md](webkit-spec.md), section 0.1) and start with the highest.

**1. Research and invent, in parallel.** Give every agent a different territory: a form factor, a domain, or a kind of problem. Overlap costs little here, because the curator removes it.

**2. Curate, one agent.** It scores usefulness and reads all candidates of the wave and the existing library, drops near-duplicates, and cuts the rest into batches. `research/backlog.json` is the first wave's result and shows the format. It needs the whole picture, so do not split this step.

**3. Build, in parallel.** One agent per batch.

**4. Test and fix, in parallel.** A batch can start as soon as it is built. Do not wait for the others.

**5. Blind test, for every everyday component.** The orchestrator writes a situation and five goals, using no word that is on the screen, and hands them to an agent that knows nothing about the component. It works from screenshots and presses positions. The bar: every goal reached, the first press right in at least 4 of 5, mean ease 6 or more out of 7. Below the bar, the component goes back to step 4 with the result, and then to another new blind tester. Nobody can be blind twice.

**6. Final test, in parallel.** A new agent for every batch, with no history of building or fixing it. It receives the blind results and copies them into `final.blind`.

**7. Repair loop.** If the verdict is `needs-work`, send that component back to step 4 with the review, then to another fresh final tester. An everyday piece whose behaviour changed also needs a new blind test first. If a blocker is still open after the second loop, leave the component out of the wave and say why in the backlog's `dropped` list.

**8. Integrate, one agent, after everyone has stopped writing.**

## Placeholders in the prompts

| Placeholder | Value |
|---|---|
| `{{REPO}}` | Absolute path of the checkout |
| `{{SCRATCH}}` | Directory for temporary files, outside the repo and unique to this agent |
| `{{DATE}}` | Today, `YYYY-MM-DD` |
| `{{WAVE}}` | Short name of the wave, such as `2027-01-kitchens` |
| `{{BACKLOG}}` | The backlog file, such as `research/backlog-2027-01-kitchens.json` |
| `{{TERRITORY}}` | What to cover, in a sentence |
| `{{FILE}}` | The research file to write, such as `research/marine.json`. Invent files start with `original-` |
| `{{FILES}}` | All research files of the wave, for the curator |
| `{{COUNT}}` | How many candidates |
| `{{BATCH}}` | Batch `key` in the backlog |
| `{{IDS}}` | The component ids in the batch |
| `{{ID}}`, `{{DEVICE}}`, `{{SCREEN}}`, `{{TOUCH}}`, `{{SITUATION}}`, `{{GOALS}}` | One blind test. See the top of [blind-test.md](../prompts/blind-test.md) for how to write them |
| `{{BLIND}}` | The blind result files for a final test, or `none` |

Fill in all of them, and give the agent the whole prompt. It cannot see your conversation.

## Staying out of each other's way

- **A batch owns its folders.** For each step, exactly one agent may write to a component folder.
- **Only the integrator regenerates `index/`, `llms.txt` and `llms-full.txt`.** If every builder did it, they would overwrite each other's results.
- **Nobody edits `kit/`, `schema/`, `scripts/` or the spec during a wave.** Report the problem. The orchestrator pauses, one agent changes it, and the wave goes on.
- **Only the integrator commits.**
- **Check your own ids:** `node scripts/check.mjs <id>`. A full run also reports other agents' half-finished work.
- Browser scripts choose their own port and browser, so they can run side by side. If the machine struggles, set `HF_JOBS=2` or run fewer agents.

## Quality bar

A component is ready when all of this is true:

- `node scripts/check.mjs <id>` reports no `FAIL`. Every `warn` is fixed, or is explained in `openIssues`.
- It works with mouse, touch and keyboard, and with the gallery's hardware buttons if it uses hardware input.
- Everyday pieces: every state exists (none, one, many, long names, loading, error), they follow [PRINCIPLES.md](PRINCIPLES.md), and they passed the blind test.
- Layouts: they have been looked at narrow, medium and wide, and there is a visible way to change the width.
- It looks like a real product screen and fills its viewport. The content is believable.
- The card preview shows it mid-use, and somebody has looked at `preview.jpg`.
- A real source, opened by the researcher, or a stated problem and hypothesis for an original.
- `whenNotToUse` and `hard` say something a reader could act on.
- `review.json` was finished by an agent that did not build or fix it.

Contrast, target size and text size are warnings, so CI does not stop on them. That makes them the tester's job.

**Verdicts**

- `ship`: every task can be done, and nothing major is open.
- `ship-with-caveats`: useful, but a stated condition or a major issue goes with it.
- `needs-work`: a blocker, or a task that cannot be done.

**Scores:** 3 is ordinary and 5 is rare. If a wave averages above 4, the testers are being polite. Ask for the evidence.

## What agent testing can and cannot show

It finds broken states, dead ends, lost focus, unclear labels, slow or missing feedback, small targets and bad contrast. It cannot tell you about haptics, grip, glare, reach, fatigue or how a screen reads from the sofa. Reviews describe what was observed in the browser and name the rest as unknown.

## Improving this process

After a wave, collect what the agents said was unclear or kept going wrong. If the same problem came up more than once, change the prompt, the spec or `check.mjs`, in that order of effort. A rule that a script can check should not depend on being remembered.
