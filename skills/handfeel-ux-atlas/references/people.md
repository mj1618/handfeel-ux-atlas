# Judge it as a person, not as an agent

You read a whole screen at once, forget nothing and never get bored. People look at a few spots, take the first thing that seems right, and leave. So a full screen looks fine to you and is too much for them. Follow this page whenever you design, compare, test or review a screen.

**The rule: a person needs one thing at a time, and their eye has to land on it. That everything is on the screen is not a strength. What you found only by reading everything counts as not found.**

## How far off agents are

- In a walkthrough of two phone apps, agents finished 97 to 100 % of the tasks and people 88 %. The people named 10 places where somebody could get stuck. All agent runs together named 3. People tried things out when unsure and forgot what they had seen a moment ago; agents weighed every option and took the best. Asked at each screen what could confuse somebody, agents did better. [Study, 2025](https://arxiv.org/abs/2512.03568)
- UX researchers who watched 60 agents shop said that real people do not think in such detail. [UXAgent, 2025](https://arxiv.org/abs/2502.12561)
- Simulated users care about everything and praise every idea. Real people care about a few things. [NN/g](https://www.nngroup.com/articles/synthetic-users/)

So "the agent reached the goal" is the least a screen must do. It does not show that the screen is good.

## What people do, and like

| People | So |
|---|---|
| Judge a page within 50 ms, and like what looks **simple and familiar**. Unfamiliar looks worse even when it is simple. [Google](https://research.google/blog/users-love-simple-and-familiar-designs-why-websites-need-to-make-a-great-first-impression/) | Fewer things, in the places people expect. A new idea has to be clearly better to be worth it |
| Read at most 28 % of the words on an average page, more likely 20 %. [NN/g](https://www.nngroup.com/articles/how-little-do-users-read/) | Cut words first. The rest must work when only headings, figures and buttons are read |
| Scan instead of reading. Without headings they read the top and the left edge and miss the rest. [NN/g](https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/) | Headings that say the answer. The important word first |
| Spend 57 % of their time on the first screen, most of that in its top half. [NN/g](https://www.nngroup.com/articles/scrolling-and-attention/) | The answer and the main button go there |
| Decide in about 10 seconds whether to stay. [NN/g](https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/) | What is this, and what do I do here: answered at once |
| Take the first option that is good enough. [NN/g](https://www.nngroup.com/articles/satisficing/) | The right choice looks like the obvious one. The wrong one does not look inviting |
| Hold only a few things in mind. [NN/g](https://www.nngroup.com/articles/working-memory-external-memory/) | Nothing to remember from the screen before |
| Struggle with options that are hard to compare, more than with many options. [Kellogg](https://insight.kellogg.northwestern.edu/article/what-predicts-consumer-choice-overload) | Show the one or two differences that matter, and suggest one |
| Need 22 % longer when it is unclear what can be pressed. [NN/g](https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/) | Buttons look like buttons, and nothing else does |
| Skip whatever looks like an advert. [NN/g](https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/) | No important news in a coloured banner or a side column |
| Forgive small faults in a beautiful screen, not big ones. [NN/g](https://www.nngroup.com/articles/aesthetic-usability-effect/) | Looks count. But judge looks and ease apart |

## The look, in this order

Do it on the first screen, at desktop and phone width, **before** you read code, a description or the text on the screen. Write each answer down before the next step, and do not improve it later.

1. **Squint.** Look at a blurred picture. What are the first, second and third things the eye lands on? They must be what the person came for, in that order. If everything is equally loud, or the first thing is decoration, that is a major fault.
2. **Five seconds.** Look at the sharp picture once. Without looking again: what is this, what matters most right now, what would you press? If you need a fourth thing or a second look, it is too much.
3. **Find, like a person.** For each goal, go through the screen in the order the eye does: big, strong and top first. Press the **first** thing that looks right, not the best one after weighing them all. Then write how it was found:
   - `glance`: the eye was already there
   - `scan`: from headings, labels or figures, without reading sentences
   - `read`: only by reading text, comparing many things or trying. **This is a fault, also when the goal was reached**
4. **Forget.** At each new screen, use only what it shows. Did you need a name, figure or choice from before? Fault.
5. **Doubt.** At each screen: where would somebody who is tired, in a hurry and not technical hesitate, press the wrong thing or give up? Name the place and the reason. "Nowhere" needs a reason too.
6. **Take away.** Go through everything on the first screen: does it help with the main goal? If not: remove it, or make it quieter, or move it one step away. List at least three candidates, or say why nothing can go.

`press.mjs` in [testing.md](testing.md) makes the blurred picture with the step `{"glance":true}`, and counts the words and the things to press. Counts are a warning and no score: compare options with them, and ask of the fuller one what it gives for it.

## Choosing between options

Both work? Take the one where the answer is found by `glance`, then the one with less on it, then the more familiar one. Presses come last: one more clear press costs less than a crowded screen.

**Not a reason to prefer something:** "all the information is there", "comprehensive", "everything on one page", "many filters", "powerful". Say what a person sees first and does next.

## Simple does not mean hidden or empty

- Hiding costs too: with the menu behind an icon, people [found things almost half as often](https://www.nngroup.com/articles/hamburger-menus/). The main thing stays visible. Only the rare goes one step away, and [not deeper than that](https://www.nngroup.com/articles/progressive-disclosure/).
- Somebody who uses a screen all day, like a dispatcher or a bookkeeper, wants many rows at once. Give them rows, and still one clear order: what needs them first, the rest quiet.
- Never cut what a decision needs: the amount, the date, who gets it, what cannot be undone.
- Removing is better than shrinking. Small grey text is still clutter, and now it is also hard to read.

You are still not a person. This page makes your judgement less wrong. Five minutes with somebody who has never seen the screen are worth more than all of it.
