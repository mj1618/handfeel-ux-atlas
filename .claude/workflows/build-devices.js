export const meta = {
  name: 'handfeel-ui-library-build-devices',
  description: 'For each web type, build its versions for the other devices, then test, fix and record them with fresh agents',
  whenToUse: 'args: { repo, scratch, date, notes?, types: [id] }',
  phases: [{ title: 'Build for devices' }, { title: 'Test and fix' }, { title: 'Final test' }],
}
const { repo, scratch, date, types, notes = '' } = args
const S = { type: 'object', required: ['built', 'existing', 'leftOut'], properties: { built: { type: 'array', items: { type: 'object', required: ['id', 'device', 'idea'], properties: { id: { type: 'string' }, device: { type: 'string' }, idea: { type: 'string' } } } }, existing: { type: 'array', items: { type: 'string' }, description: 'ids of pieces that already do it' }, leftOut: { type: 'array', items: { type: 'string' }, description: 'device: reason' }, problems: { type: 'string' } } }
const T = { type: 'object', required: ['ok', 'open'], properties: { ok: { type: 'array', items: { type: 'string' } }, open: { type: 'array', items: { type: 'string' }, description: 'id: unsolved major problem' } } }
const stage = (file, ids, key) => `Your full instructions are in ${repo}/prompts/${file}, below the "---" line. Read that file first and follow it exactly.
Placeholder values: {{REPO}}=${repo} {{BATCH}}=${key} {{IDS}}=${ids.join(', ')} {{SCRATCH}}=${scratch}/${key} {{DATE}}=${date} {{BLIND}}=none
These are device versions of a web type. Also apply docs/webkit-spec.md section 4.1: clear in five seconds, everyday content. ${notes}`
const chunk = (a, n) => a.reduce((r, x, i) => (i % n ? r[r.length - 1].push(x) : r.push([x]), r), [])
const out = await pipeline(types,
  t => agent(`Your full instructions are in ${repo}/prompts/web-devices.md, below the "---" line. Read that file first and follow it exactly.\nPlaceholder values: {{REPO}}=${repo} {{TYPE}}=${t} {{SCRATCH}}=${scratch}/${t}\n${notes}`, { label: `devices:${t}`, phase: 'Build for devices', schema: S }),
  async (b, t) => {
    const ids = b.built.map(x => x.id)
    const r = await parallel(chunk(ids, 4).map((c, i) => async () => {
      const a = await agent(stage('test-and-fix.md', c, `${t}-t${i}`), { label: `test:${t}:${i + 1}`, phase: 'Test and fix', schema: T })
      const f = await agent(stage('final-test.md', c, `${t}-f${i}`), { label: `final:${t}:${i + 1}`, phase: 'Final test', schema: T })
      return { a, f }
    }))
    return { type: t, ...b, tests: r }
  })
return out.filter(Boolean)
