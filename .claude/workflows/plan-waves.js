export const meta = {
  name: 'handfeel-ux-atlas-plan-waves',
  description: 'Group open pieces of the map into new types and new options for the next building waves',
  whenToUse: 'args: { repo, planned: file with the wave that is being built, areas: [[map file names without .json]], parts: optional [{ file, first, last }] to split a large file by piece ids in file order, from, to }. Returns types and options for a wave file of scripts/plan-wave.mjs.',
  phases: [{ title: 'Plan' }],
}
const { repo, planned, from, to, parts = [] } = args
const areas = [...args.areas, ...parts]
const PLAN = { type: 'object', required: ['types', 'options', 'covered'], properties: {
  types: { type: 'array', items: { type: 'object', required: ['id', 'name', 'section', 'job', 'pieces'], properties: { id: { type: 'string' }, name: { type: 'string' }, section: { type: 'string' }, job: { type: 'string' }, pieces: { type: 'array', items: { type: 'string' } } } } },
  options: { type: 'array', items: { type: 'object', required: ['option', 'name', 'pieces', 'why'], properties: { option: { type: 'string', description: 'type/option, the type exists already' }, name: { type: 'string' }, pieces: { type: 'array', items: { type: 'string' } }, why: { type: 'string' } } } },
  covered: { type: 'array', items: { type: 'object', required: ['piece', 'option', 'way'], properties: { piece: { type: 'string' }, option: { type: 'string', description: 'an option that exists and already does it' }, way: { type: 'string', description: 'at most 60 characters' } } } } } }
const done = await parallel(areas.map(a => () => agent(`Plan what to build next in handfeel-ux-atlas, a public UX index. Work in ${repo}. Read only: write nothing in it, no git, no sub-agents, no web research. Others are building there now.
Read docs/webkit-spec.md sections 0 and 1 for what a type and an option are. Your pieces: ${a.file ? `in map/${a.file}.json, only from "${a.first}" to "${a.last}" in the order of the file (other planners have the rest, so give types and ids that are clearly about your pieces),` : `in map/${a.join('.json, map/')}.json`} every piece with "in": [] and usefulness ${from} to ${to}. Leave out pieces with "showy": true, pieces already in ${planned}, and pieces only for a watch, TV, car, terminal or other device that is no web page.
For each piece look first whether web/ has it already (node scripts/find.mjs <words>, then the variants in web/*/*/type.json). Then decide one of three:
- covered: an option that exists does the same job in the same way. Name it.
- option: it fits a type that exists and changes how the person does the job there. Give type/option-id, a plain name and in "why" what is new against the neighbours.
- type: group 2 to 6 pieces with one common job into a new type (about 4 to 7 options will come out of it). Never a mixed bag; the "job" is one plain sentence a stranger understands. The section is a folder that exists in web/. The id says what people would search for and must not exist in web/ or in ${planned}.
Drop what is not worth building because nothing can be chosen. Ids and names in plain words, no brand names. Check with a small script that every piece id exists, that no id is used twice and that no type id exists already.`, { label: `plan:${a.file ? `${a.file}:${a.first}` : a[0]}`, phase: 'Plan', schema: PLAN })))
const ok = done.filter(Boolean)
return { lost: areas.filter((a, i) => !done[i]), types: ok.flatMap(r => r.types), options: ok.flatMap(r => r.options), covered: ok.flatMap(r => r.covered) }