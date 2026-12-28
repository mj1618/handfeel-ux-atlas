# Handfeel

Working UI components for every form factor: watch, phone, foldable, tablet, desktop, car, TV, console, headset, kiosk, home device, e-ink, terminal and instrument panel. Each one records how it feels to use.

**Browse: https://mj1618.github.io/handfeel/**

<!-- stats:start --><!-- stats:end -->

The aim is to be useful for ordinary products first: page layouts, navigation, menus, core controls and calm business-app patterns should make up at least half of the library. Specialist pieces and new ideas are the other half.

Some components are documented patterns from real products, with links to where they were found and how they were used there. Others are original ideas, with the problem they try to solve. All of them are rebuilt here as small web demos, including the ones meant for a wrist or a dashboard, and they can be recoloured with 16 colour schemes.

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

Filter in the gallery, or search from the command line:

```
node scripts/find.mjs volume knob
node scripts/find.mjs --form car --category controls
```

AI agents should start at [AGENTS.md](AGENTS.md), or at [llms.txt](llms.txt) without a checkout.

## How components are tested

By AI agents, not by people. An agent that did not build the component uses it in a real browser engine with pointer, touch and keyboard input, looks at the screenshots, and fixes what feels wrong. A second, fresh agent then uses the finished version and records how it feels, what is easy, what is hard, and what is still open. Everyday pieces are also meant to pass a first-use test: a tester who sees only the screen is told what somebody wants, in words that are not on it, and the review records how often the first press was right. Target size, text contrast, console errors and keyboard access are measured by script.

This finds real problems, but it has limits. A browser cannot say how a physical crown clicks or how a screen reads at arm's length in a moving car. Treat the scores as a careful first opinion and test with your own users.

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md). The rules for a component are in [docs/component-spec.md](docs/component-spec.md), and the way the library is made is in [docs/PROCESS.md](docs/PROCESS.md).

## Licence

[MIT](LICENSE). Product names in the sources belong to their owners, who are not affiliated with this project.
