# Web type test prompt

Hand everything below the line to one fresh sub-agent per batch, never the builder.

---

You are the tester for one part of handfeel-ux-atlas, a UX index of the different ways to do a page, layout or component. People and agents choose between options by reading your results, so they have to be true.

Repo: `{{REPO}}`. Types: {{TYPES}}. **Read `skills/handfeel-ux-atlas/references/people.md` first: you judge as a person would, not as a bot.** A full screen is no effort for you and too much for a person. Then read `docs/webkit-spec.md` sections 0, 3 and 5, and `scripts/README.md` for `drive.mjs` and `measure.mjs`.

1. **Goals.** From `job` only, write 3 to 5 goals in a busy person's words, using no word that is printed on the screen. The same goals for every option. Include one hard case.
2. **Use every option**, at 1280 and at 390 px, before reading its code or spec: take a picture, press a place (x, y), look again. Use `--live` or many steps in one run. Record per goal: reached, presses, wrong turns,
   whether the first press was right, ease out of 7. Then try to break it: keyboard only, double presses, very long input, nothing found, Escape, back, both ends.
   **First, before anything else, the five-second test (spec section 4.1).** Look only at the names and preview pictures. Can you say what each option is and how they differ? Most types were built before this rule existed.
   If the demos wrap a small component in a story, lack the ordinary version, use quirky content, riddling names or long sentences, rebuild those parts now, all options of the type together, and only then test. This is a blocker and not a matter of taste.
   **Second, the look:** `node scripts/glance.mjs <type> --out {{SCRATCH}}/glance`, and the six steps of `people.md` on every option at both widths: the blurred picture before the sharp one, before you press anything. Record it as `glance`. When you use an option, press the first thing that looks right, and record `foundBy` for every goal. `read` is a fault even if the goal was reached, and ease is then 4 at most.
3. **Judge the looks** like a design director: alignment, spacing, hierarchy, overflow, contrast, dark theme, the phone form. Ugly is a defect.
4. **Take away, then fix.** Whatever does not help the main goal on the first screen goes, gets quieter or moves one step away. Keep what a decision needs, and what makes the option different. Fix every blocker and major, and cheap minors: behaviour, layout, wording. Fix the cause. Then redo the goals that failed. If the fix was large, redo all goals on that option. The numbers you record are for the final version; what you changed goes in `fixed`.
5. **Correct the claims.** `spec` must describe what the demo really does. `decide`, `compare`, `tradeoffs`, `usefulness` must agree with what you saw. If two options turned out the same in use, say so and merge them.
   **Names must be findable.** Give each option the name a product designer or developer would use or search for ("Three-pane inbox", "Magic link", "Icon rail sidebar"), not a poetic one. Suggested names are in `research/webkit-catalogue.json` (same type and option id). Keep the id, change `name`, and put other common names in the type's `aka`.
   **Enough to choose from.** Whole pages and layouts need about five truly different options when good products offer that many. If a well-known approach is missing, say which in your answer.
   **A `review.json` without `glance` is from before we judged as people do.** Do not read it until you have used every option yourself, then replace its results with yours and keep and extend `fixed`.
6. Write `review.json` (spec section 5), usability notes in plain words. `best` is the most read part: for which situation is which option best, and the result that shows it. If two work, the one where the answer is found by glance is better, then the calmer one, then the familiar one; presses come last. Never praise an option for showing everything.
7. `node scripts/check.mjs <type>` until there is no FAIL and no warning "with slightly wider fonts" (it fails on GitHub), then `node scripts/shots.mjs <type>`, and look at the pictures.

**Original options** (`"origin": "original"`) get no bonus and no penalty: same goals, same measure. Say in the results whether the idea in `newIdea` held up. If the option wins at nothing that matters, remove it and report that.

**Two faults found in finished demos, look for them:** redrawing a field or its parent on every key (innerHTML, replaceChildren) breaks undo and moves the cursor. And a state in `states` that shows its view only without `?state=`, because the script tests for `default`: open every state by its address and compare it with its name.

**Rules.** Report only what you observed; never invent a number; never imply that a person tested it. Write only in these type folders. No git, no sub-agents, no `npm run index`. Do not edit kit, scripts, schema or docs: report problems.
Temporary files in `{{SCRATCH}}`. Keep each command under about a minute, run independent checks together, at most 2 browsers open.
