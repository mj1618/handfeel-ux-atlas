# Handfeel

A UX index for web applications. Pick a page, a layout or a component and see the genuinely different ways to do it, side by side and live: when each is the right one, what it costs, how it behaves in detail, and how it felt in tests.

**Browse: https://mj1618.github.io/handfeel/**

<!-- stats:start --><!-- stats:end -->

You take the idea, not the code. Every type has a "Copy for my agent" button with a short prompt, and a page of plain text that says how each option works, so that an agent can rebuild it in your own stack.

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

Search on the site, start from the kind of app or screen you are building, or use the command line:

```
node scripts/find.mjs command palette
node scripts/find.mjs table --app accounting
node scripts/find.mjs volume knob --form car
```

AI agents should start at [AGENTS.md](AGENTS.md), or at [llms.txt](llms.txt) without a checkout.

## How it is tested

By AI agents, not by people. For the web index, an agent that did not build the options does the same few goals on every option of a type, in a real browser engine, on a wide and a narrow screen. It records what it reached, how many presses that took, whether the first press was right, and how it felt. The advice on how to choose is then corrected to match.

The specialist pieces are used and repaired by one agent, then reviewed by a second one that has not seen them before. Target size, text contrast, console errors and keyboard access are measured by script.

This finds real problems, but it has limits. A browser cannot say how a physical crown clicks or how a screen reads at arm's length in a moving car. Treat the scores as a careful first opinion and test with your own users.

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md). The rules for the web index are in [docs/webkit-spec.md](docs/webkit-spec.md), those for the specialist pieces in [docs/component-spec.md](docs/component-spec.md).

## Licence

[MIT](LICENSE). Product names in the sources belong to their owners, who are not affiliated with this project.
