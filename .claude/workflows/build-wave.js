export const meta = {
  name: 'handfeel-ux-library-build-wave',
  description: 'Build, test+fix and final-test batches of handfeel-ux-library components, each stage by a different agent',
  whenToUse: 'args: { repo, backlog, scratch, date, batches: [{key, ids, build?: false, backlog?, note?}] }',
  phases: [{ title: 'Build' }, { title: 'Test and fix' }, { title: 'Final test' }, { title: 'Repair' }],
}
const { repo, backlog, scratch, date, batches, notes = '' } = args
const fill = (b, stage) => `Your full instructions are in ${repo}/prompts/${stage}.md, below the "---" line. Read that file first and follow it exactly.
Placeholder values: {{REPO}}=${repo} {{BACKLOG}}=${b.backlog || backlog} {{BATCH}}=${b.key} {{IDS}}=${b.ids.join(', ')} {{DATE}}=${date} {{SCRATCH}}=${scratch}/${b.key}-${stage}
Many other agents are working in this repo right now on other components. Stay inside your own component folders. ${notes} ${b.note || ''}`
const REPORT = { type: 'object', required: ['components', 'kitProblems'], properties: {
  components: { type: 'array', items: { type: 'object', required: ['id', 'checkPasses', 'note'], properties: { id: { type: 'string' }, checkPasses: { type: 'boolean' }, note: { type: 'string', description: 'max 60 words' } } } },
  kitProblems: { type: 'array', items: { type: 'string' }, description: 'problems in shared kit, scripts or spec that you could not fix yourself' } } }
const FINAL = { type: 'object', required: ['components', 'kitProblems'], properties: {
  components: { type: 'array', items: { type: 'object', required: ['id', 'verdict', 'feel', 'meanScore', 'majorOpen', 'sendBack'], properties: { id: { type: 'string' }, verdict: { enum: ['ship', 'ship-with-caveats', 'needs-work'] }, feel: { type: 'string' }, meanScore: { type: 'number' }, majorOpen: { type: 'boolean', description: 'true if a major problem that code can fix is still open. False for limits a browser cannot show, such as haptics or real hands' }, sendBack: { type: 'string', description: 'what must be fixed, or empty' } } } },
  kitProblems: { type: 'array', items: { type: 'string' } } } }

const work = batches.map(b => ({ build: true, ...b }))  // build: false = already built, only test, fix and final-test it
const out = await pipeline(work,
  async b => b.build ? agent(fill(b, 'build'), { label: `build:${b.key}`, phase: 'Build', schema: REPORT }) : { components: [], kitProblems: [] },
  async (built, b) => ({ built, tested: await agent(fill(b, 'test-and-fix'), { label: `test:${b.key}`, phase: 'Test and fix', schema: REPORT }) }),
  async (prev, b) => {
    let final = await agent(fill(b, 'final-test'), { label: `final:${b.key}`, phase: 'Final test', schema: FINAL })
    const back = (final?.components || []).filter(c => c.verdict === 'needs-work' || c.majorOpen)
    if (back.length) {
      const rb = { key: `${b.key}-repair`, ids: back.map(c => c.id) }
      const fixed = await agent(`${fill(rb, 'test-and-fix')}\nThis is a repair round. The final tester sent these back: ${JSON.stringify(back)}`, { label: `repair:${b.key}`, phase: 'Repair', schema: REPORT })
      const again = await agent(fill(rb, 'final-test'), { label: `final2:${b.key}`, phase: 'Repair', schema: FINAL })
      if (again) final = { components: final.components.filter(c => !rb.ids.includes(c.id)).concat(again.components), kitProblems: [...final.kitProblems, ...again.kitProblems, ...(fixed?.kitProblems || [])] }
    }
    return { key: b.key, components: final?.components || null, kitProblems: [...(prev.built?.kitProblems || []), ...(prev.tested?.kitProblems || []), ...(final?.kitProblems || [])] }
  })
return { batches: out.filter(Boolean), lost: work.filter((b, i) => !out[i]).map(b => b.key) }
