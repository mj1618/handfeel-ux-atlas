export const SITE = 'https://mj1618.github.io/handfeel-ui-library';

/** What gets pasted to an agent. The page it points to has every option, when to use each, and exact behaviour. */
export function agentPrompt(t, v) {
  return [
    v ? `Build this in my project: ${t.name}, done the "${v.name}" way.` : `I need this in my project: ${t.name}.`,
    '', `Read this first. It is one page with every way to do it, when each is right, and how each behaves:`, `${SITE}/index/types/${t.id}.md`, '',
    v ? `The option I want is "${v.id}": ${v.idea}` : 'Pick the option that suits my case with its "how to choose" lines. Tell me which one and why, in a sentence or two, before you build.',
    '', 'Rebuild the experience in my own stack, with my components and design tokens. Do not copy the demo code.',
    'Keep the flow, the order of information, every state, the keyboard and focus behaviour, and what it does on a phone.',
    v ? `To see it working: ${SITE}/?type=${t.id}#${v.id}` : '',
  ].join('\n').trim();
}
