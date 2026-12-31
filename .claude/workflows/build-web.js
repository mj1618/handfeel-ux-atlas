export const meta = {
  name: 'handfeel-ux-atlas-build-web',
  description: 'Build web index types, then have a fresh agent test all options side by side, fix and record',
  whenToUse: 'args: { repo, scratch, notes?, lanes? (most agents at a time), review? (false = build only), batches (most valuable first): [{ key, built? (true = review only, for types that exist), types: [{ id, variants }] }] }',
  phases: [{ title: 'Build' }, { title: 'Test side by side' }, { title: 'Second look' }],
}
const { repo, scratch, batches, notes = '', lanes = 16, review = true } = args // review: false builds only; the tests come later
let free = lanes
const waiting = []
const run = async (...a) => {
  if (free > 0) free--
  else await new Promise(r => a[1].label.startsWith('build') ? waiting.push(r) : waiting.unshift(r)) // tests first: they finish something
  try { return await agent(...a) } finally { const next = waiting.shift(); if (next) next(); else free++ }
}
const p = (b, stage) => `Your full instructions are in ${repo}/prompts/${stage}.md, below the "---" line. Read that file first and follow it exactly.
Placeholder values: {{REPO}}=${repo} {{BATCH}}=${b.key} {{TYPES}}=${b.types.map(t => `${t.id}${t.variants ? ` (planned options: ${t.variants.join(', ')})` : ''}`).join('; ')} {{TYPE_IDS}}=${b.types.map(t => t.id).join(' ')} {{SCRATCH}}=${scratch}/${b.key}-${stage}
Many other agents work in this repo on other types. Stay in your own type folders. ${notes} ${b.note || ''}`
const BUILT = { type: 'object', required: ['types', 'kitProblems'], properties: { types: { type: 'array', items: { type: 'object', required: ['id', 'options', 'checkPasses', 'note'], properties: { id: { type: 'string' }, options: { type: 'array', items: { type: 'string' } }, checkPasses: { type: 'boolean' }, note: { type: 'string', description: 'max 60 words' } } } }, kitProblems: { type: 'array', items: { type: 'string' } } } }
const TESTED = { type: 'object', required: ['types', 'kitProblems'], properties: { types: { type: 'array', items: { type: 'object', required: ['id', 'checkPasses', 'bigChanges', 'stillOpen', 'headline'], properties: { id: { type: 'string' }, checkPasses: { type: 'boolean' }, bigChanges: { type: 'boolean', description: 'a blocker or several majors were fixed, so the final version deserves another fresh look' }, stillOpen: { type: 'string', description: 'major problems not solved, or empty' }, headline: { type: 'string', description: 'which option is best for what, one line' } } } }, kitProblems: { type: 'array', items: { type: 'string' } } } }
const out = await pipeline(batches,
  b => b.built ? { types: [], kitProblems: [] } : run(p(b, 'web-build'), { label: `build:${b.key}`, phase: 'Build', schema: BUILT }),
  async (built, b) => {
    if (!review) return built && { key: b.key, built: built.types, tested: null, kitProblems: built.kitProblems || [] }
    const t = await run(p(b, 'web-test'), { label: `test:${b.key}`, phase: 'Test side by side', schema: TESTED })
    const again = (t?.types || []).filter(x => x.bigChanges || x.stillOpen || !x.checkPasses)
    let second = null
    if (again.length) second = await run(p({ ...b, key: b.key + '-2', types: b.types.filter(x => again.some(a => a.id === x.id)), note: `This is a second, fresh round: review.json from the first tester exists. Do not read it until you have used every option yourself; then replace its results with yours and keep and extend "fixed". Known: ${JSON.stringify(again)}` }, 'web-test'), { label: `retest:${b.key}`, phase: 'Second look', schema: TESTED })
    return { key: b.key, built: built?.types, tested: (second || t)?.types, kitProblems: [...(built?.kitProblems || []), ...(t?.kitProblems || []), ...(second?.kitProblems || [])] }
  })
return { batches: out.filter(Boolean), lost: batches.filter((b, i) => !out[i]).map(b => b.key) }
