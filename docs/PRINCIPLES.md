# Principles for calm product UI

Read this before you build anything everyday: a layout, a menu, a form, a list, a business screen. Picture somebody busy who is not technical, has never seen this screen, and has something else to get back to.

**1. Show what they came for, and nothing else.**
Name the one question this screen answers. Anything that does not help to answer it goes to another screen, or goes away. Counts, tips, badges and "last synced" lines all have to earn their place.

A person looks at two or three spots and reads about a fifth of the words. Decide what those spots are: one thing is the loudest, and it is what they came for. How people look, with the research: [people.md](../skills/handfeel-ux-library/references/people.md).

**2. Different kinds of thing look different at a glance.**
Something to do, something to know and something finished should not share one card style. A button never looks like a label. Test it by squinting: you should still see which is which.

**3. Title, reason, button. In that order.**
The title is the thing to do, or the answer. One line below says why, with a real date or amount. Then the button that does it, named after what it does.

| Instead of | Write |
|---|---|
| Invoice status: action required | **Pay Harbour Bakery $420** |
| This invoice is approaching its due date. | Due Friday 14 March. |
| Continue | Pay $420 |

**4. Proof sits beside the decision.**
If somebody has to say yes, show what they need to be sure on the same screen: the photo, the line that changed, the two figures that disagree. Do not send them away to check.

**5. Never claim more than is known.**
"Sent" is not "delivered", and "no reply yet" is not "declined". If a figure is an estimate, or old, say so next to it. If loading failed, do not show the empty state: "You have no orders" is then a lie.

**6. After an answer, say what happened.**
Say it where they pressed, in the past tense, with a way back: "Paid $420. Undo." Then leave the screen still. Never slide a new button to where the pointer already is, because the second press of a double-click will land on it.

**7. Nothing important hides behind something less important.**
A deadline does not belong in a tooltip, an error does not belong under a banner, and the main action does not belong in a "more" menu. When the screen gets narrow, the least important thing goes first.

## Before you call it done

- Blur it (`node scripts/glance.mjs <id> --out <dir>`). Is the first thing the eye lands on what the person came for?
- Can a stranger say what the screen is for after two seconds?
- Read only the titles and the buttons. Do they make sense without the rest?
- Look at it with nothing in it, one thing, two hundred things, and a name that is sixty characters long.
- Look at it while it loads and after it fails. Does it say what to do next?
- Take one thing away. If nobody would miss it, leave it out.

[prompts/blind-test.md](../prompts/blind-test.md) checks most of this with somebody who has never seen the screen.
