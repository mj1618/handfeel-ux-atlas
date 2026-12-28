// The web/ part of build-index.mjs: index/webkit.json, a short page, a page per option and a JSON file for every type, and the parts of llms.txt and INDEX.md about types.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { webkit, listTypes, createRefs } from './web.mjs';
import { ROOT, devices, usefulness, byUsefulness, USEFUL_BANDS } from './components.mjs';

export const SITE = 'https://mj1618.github.io/handfeel-ui-library/';
// Files may be half written, so nothing is taken for granted.
const arr = (v) => (Array.isArray(v) ? v : []);
const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const line = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();
const cell = (s) => line(s).replace(/\|/g, '\\|');
const strings = (v) => arr(v).filter((s) => typeof s === 'string' && s.trim());
const mean = (list) => (list.length ? Math.round((list.reduce((a, b) => a + b, 0) / list.length) * 10) / 10 : null);
const bullets = (items) => strings(items).map((s) => `- ${line(s)}`).join('\n');
const steps = (items) => strings(items).map((s, i) => `${i + 1}. ${line(s).replace(/^\d+[.)]\s*/, '')}`).join('\n');

/** What the test says about one option, in numbers. */
export function tested(option) {
  const all = arr(option?.results).filter((r) => r && typeof r === 'object');
  const of = (rows) => ({
    goals: rows.length, reached: rows.filter((r) => r.reached).length, presses: mean(rows.map((r) => r.presses).filter(Number.isFinite)),
    wrongTurns: rows.reduce((n, r) => n + (Number(r.wrongTurns) || 0), 0), firstPressRight: rows.filter((r) => r.firstPressRight).length, ease: mean(rows.map((r) => r.ease).filter(Number.isFinite)),
  });
  const widths = [...new Set(all.map((r) => r.width))].sort((a, b) => b - a);
  return all.length ? { ...of(all), byWidth: Object.fromEntries(widths.map((w) => [w, of(all.filter((r) => r.width === w))])) } : null;
}

/** Reads web/, most useful first. Lists by section keep the order of the site for the sections themselves. `warn` hears about everything that is left out. */
export function readKit(components, warn) {
  const types = listTypes().filter((t) => {
    const bad = t.errors.find((e) => e.startsWith('type.json')) ?? (!t.meta ? 'type.json is missing' : t.meta.id !== t.id || !t.meta.name ? 'type.json is incomplete' : !webkit.sections.some((s) => s.id === t.section) ? 'unknown section' : null);
    if (bad) { warn(`left out ${t.dir}: ${bad}`); return false; }
    if (t.errors.length) warn(`listed as untested ${t.dir}: ${t.errors[0]}`);
    t.variants = t.variants.filter((v) => {
      if (v.listed && v.hasDemo && v.meta?.name && v.meta.idea) return true;
      warn(`left out ${v.file}: ${!v.listed ? 'not listed in type.json' : !v.hasDemo ? 'the file is missing' : 'no name or idea in type.json yet'}`);
      return false;
    });
    if (!t.variants.length) warn(`left out ${t.dir}: no complete option yet`);
    t.variants.sort((a, b) => byUsefulness(a.meta, b.meta));
    return t.variants.length > 0;
  }).sort((a, b) => byUsefulness(a.meta, b.meta));
  return { types, refs: createRefs(types, components), components };
}

const docUrl = (id) => `${SITE}index/types/${id}.md`; // a type, or type/option
/** Sections with something in them, the one with the most useful type first. */
const sectionsOf = (types) => webkit.sections.map((s) => [s, types.filter((t) => t.section === s.id)]).filter(([, l]) => l.length).sort(([, a], [, b]) => byUsefulness(a[0].meta, b[0].meta));
const url = (p) => `${SITE}${p}`;
const count = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

/** Width and height of a JPEG, or null. The site lays a card out before its picture has loaded. */
function jpegSize(file) {
  try {
    const b = readFileSync(path.join(ROOT, file));
    for (let i = 2; i < b.length - 9;) {
      if (b[i] !== 0xff) return null;
      if (b[i + 1] >= 0xc0 && b[i + 1] <= 0xc3) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
      i += 2 + b.readUInt16BE(i + 2);
    }
  } catch { /* missing or cut short */ }
  return null;
}

/**
 * A link is written at one end only, because the other end is often somebody else's folder. This adds it at that other end:
 * `linkedFrom` holds what links here and is not linked back, most useful first, and only the first few so that pages stay short.
 */
export function linkBack({ types, refs }) {
  const MAX_TYPES = 6, MAX_OPTIONS = 3;
  const toTypes = (t) => new Set([...strings(t.meta.usedIn), ...strings(t.meta.goesWith)].map((r) => refs(r, t)).filter((h) => h?.kind === 'type').map((h) => h.id));
  const toOptions = (v) => [['equivalent', arr(v.meta.equivalents).map((e) => e?.ref)], ['alternative', arr(v.meta.alternatives)]]
    .flatMap(([as, list]) => list.map((r) => refs(r, v.type)).filter((h) => h?.kind === 'web' && h.id !== v.id).map((h) => ({ as, to: h.item })));
  const byUse = (a, b) => (usefulness(b.meta) ?? -1) - (usefulness(a.meta) ?? -1) || a.id.localeCompare(b.id);
  const options = types.flatMap((t) => t.variants).sort(byUse), ranked = [...types].sort(byUse), own = new Map(types.map((t) => [t, toTypes(t)]));
  for (const t of types) t.linkedFrom = ranked.filter((x) => x !== t && own.get(x).has(t.id) && !own.get(t).has(x.id)).slice(0, MAX_TYPES);
  const links = new Map(options.map((v) => [v, toOptions(v)]));
  for (const v of options) v.linkedFrom = [];
  for (const from of options) for (const { as, to } of links.get(from)) {
    const list = to.linkedFrom;
    if (list.length < MAX_OPTIONS && !list.some((l) => l.from === from) && !links.get(to).some((l) => l.to === from)) list.push({ as, from });
  }
}

/** Everything about one type as data. The site fetches it when somebody opens the type. */
const entry = (t) => {
  const { $schema, ...m } = t.meta;
  const r = t.review;
  return {
    ...m, linkedFrom: arr(t.linkedFrom).map((x) => x.id), usefulness: usefulness(m), path: t.dir, doc: `index/types/${t.id}.md`,
    variants: t.variants.map((v) => ({ ...v.meta, linkedFrom: arr(v.linkedFrom).map((l) => ({ ref: l.from.id, as: l.as })), origin: v.meta.origin === 'original' ? 'original' : 'sourced', usefulness: usefulness(v.meta), path: v.file, preview: v.hasPreview ? v.preview : null, previewSize: v.hasPreview ? jpegSize(v.preview) : null, previewPhone: v.hasPhone ? v.phone : null })),
    devices: arr(t.devices).map((c) => ({ id: c.id, form: c.form, name: c.meta.name, idea: c.meta.summary, path: c.dir, preview: c.hasPreview ? `${c.dir}/preview.jpg` : null, viewport: c.meta.viewport ?? null })),
    // Single results stay in review.json; here they are summed up.
    review: r ? { ...r, options: Object.fromEntries(Object.entries(obj(r.options)).map(([id, o]) => { const { results, ...rest } = obj(o); return [id, { ...rest, tested: tested(o) }]; })) } : null,
  };
};
export const typeJson = (t) => `${JSON.stringify(entry(t), null, 1)}\n`;

/** Enough to list, search, link and draw every type. The long parts are only in index/types/<type>.json. */
const brief = (t) => {
  const { decide, compare, smallVariations, pitfalls, sources, created, review, variants, devices, linkedFrom, ...rest } = entry(t);
  return { ...rest, tested: !!review, variants: variants.map(({ spec, tradeoffs, avoidWhen, states, linkedFrom: _, ...v }) => v) };
};

export function kitJson({ types }) {
  const sections = webkit.sections.map((s) => ({ id: s.id, name: s.name, description: s.description, types: types.filter((t) => t.section === s.id).map(brief) }));
  const options = types.flatMap((t) => t.variants);
  const totals = { sections: sections.filter((s) => s.types.length).length, types: types.length, options: options.length, tested: types.filter((t) => t.review).length };
  // One type per line: small enough to load, and a change shows up as one changed line.
  const body = sections.map((s) => { const { types: list, ...head } = s; return `${JSON.stringify(head).slice(0, -1)},"types":[${list.map((t) => `\n${JSON.stringify(t)}`).join(',')}]}`; }).join(',\n');
  return `{"sections":[\n${body}\n],\n"totals":${JSON.stringify(totals)}}\n`;
}

export const kitLines = ({ types }) => types.flatMap((t) => t.variants.map((v) => ({
  kind: 'web', id: v.id, name: v.meta.name, usefulness: usefulness(v.meta), idea: v.meta.idea ?? null, bestFor: v.meta.bestFor ?? null, avoidWhen: v.meta.avoidWhen ?? null,
  type: t.id, typeName: t.meta.name, typeUsefulness: usefulness(t.meta), section: t.section, job: t.meta.job ?? null, aka: strings(t.meta.aka), tags: strings(t.meta.tags), apps: strings(v.meta.apps), width: v.meta.width ?? null,
  origin: v.meta.origin === 'original' ? 'original' : 'sourced', newIdea: v.meta.newIdea ?? undefined, verdict: v.review?.verdict ?? null, ease: tested(v.review)?.ease ?? null, feel: v.review?.feel ?? null, path: v.file, preview: v.hasPreview ? v.preview : null, doc: `index/types/${t.id}.md`, spec: `index/types/${v.id}.md`,
})));

export function kitFacets({ types }) {
  const options = types.flatMap((t) => t.variants);
  const tally = (list, get) => Object.fromEntries(list.map((x) => [x.id, options.filter((v) => [get(v) ?? []].flat().includes(x.id)).length]));
  return { types: types.length, options: options.length, tested: types.filter((t) => t.review).length, usefulness: Object.fromEntries(USEFUL_BANDS.map((b) => [b.range ?? 'missing', options.filter((v) => b.has(v.meta)).length])), sections: tally(webkit.sections, (v) => v.type.section), apps: tally(webkit.apps, (v) => v.meta.apps), widths: tally(webkit.widths, (v) => v.meta.width), origins: Object.fromEntries(['sourced', 'original'].map((k) => [k, options.filter((v) => (v.meta.origin === 'original') === (k === 'original')).length])) };
}

/** The agent pages of one type: { '<type>': the short page to choose from, '<type>/<option>': the full behaviour of one option }. */
export function typePages(t, { refs }) {
  const m = t.meta, r = t.review;
  const nameOf = (id) => t.variants.find((v) => v.variant === id)?.meta.name ?? id;
  // Links to things that do not exist yet are left out: an agent can do nothing with them.
  const link = (ref) => {
    const hit = refs(ref, t);
    if (!hit) return null;
    if (hit.kind === 'web') { const v = hit.item; return v.meta?.name ? `[${line(v.meta.name)}](${docUrl(v.id)})${v.type === t ? '' : ` in ${line(v.type.meta.name)}`}: ${line(v.meta.idea)}` : null; }
    if (hit.kind === 'type') return `[${line(hit.item.meta?.name ?? hit.id)}](${docUrl(hit.id)}): ${line(hit.item.meta?.job ?? hit.item.meta?.summary)}`;
    const c = hit.item;
    return `[${line(c.meta?.name ?? c.id)}](${url(`${c.dir}/component.json`)}): ${line(c.meta?.summary)} [Demo](${url(`${c.dir}/`)})`;
  };
  const block = (title, text) => (text ? `\n## ${title}\n\n${text}\n` : '');
  const links = (list) => strings(list).map(link).filter(Boolean).map((l) => `- ${l}`).join('\n');

  const decide = arr(m.decide).filter((d) => d?.use && refs(d.use, t)).map((d) => {
    const hit = refs(d.use, t), name = hit.kind === 'web' ? hit.item.meta?.name ?? hit.item.variant : hit.item.meta?.name ?? hit.id;
    return `- If ${line(d.if).replace(/^if\s+/i, '').replace(/^[A-Z](?=[a-z]|(?<=A) )/, (c) => c.toLowerCase())}: **${line(name)}** (\`${d.use}\`).${d.because ? ` ${line(d.because)}` : ''}`;
  }).join('\n');
  const criteria = strings(m.compare?.criteria), rows = obj(m.compare?.rows);
  const compare = criteria.length ? [`| Option | ${criteria.map(cell).join(' | ')} |`, `|---|${criteria.map(() => '---|').join('')}`,
    ...t.variants.filter((v) => rows[v.variant]).map((v) => `| ${cell(v.meta.name)} | ${criteria.map((_, i) => cell(arr(rows[v.variant])[i])).join(' | ')} |`)].join('\n') : '';
  const pictures = (v) => [v.hasPreview && `[picture](${url(v.preview)})`, v.hasPhone && `[on a phone](${url(v.phone)})`].filter(Boolean);
  const stop = (s) => line(s).replace(/[.\s]*$/, '.');

  const short = (v, i) => {
    const o = v.meta;
    return `\n### ${i + 1}. ${line(o.name)} (\`${v.variant}\`)\n\n${o.origin === 'original' ? 'New idea, not seen in a product yet. ' : ''}${stop(o.idea ?? o.summary)}${o.bestFor ? ` Best for: ${stop(o.bestFor)}` : ''}${o.avoidWhen ? ` Avoid when: ${stop(o.avoidWhen)}` : ''}${v.review?.feel ? ` In the test: ${stop(v.review.feel)}` : ''}\n[Full behaviour](${docUrl(v.id)}), ${[...pictures(v), `[live demo](${url(v.file)})`].join(', ')}\n`;
  };

  const full = (v) => {
    const o = v.meta, spec = obj(o.spec), rev = v.review, gains = strings(o.tradeoffs?.gains), costs = strings(o.tradeoffs?.costs), states = strings(o.states), n = tested(rev);
    const facts = [
      o.bestFor && `- Best for: ${line(o.bestFor)}`, o.avoidWhen && `- Avoid when: ${line(o.avoidWhen)}`,
      gains.length && `- Gains: ${gains.map(line).join('; ')}`, costs.length && `- Costs: ${costs.map(line).join('; ')}`,
      strings(o.seenIn).length && `- Seen in: ${strings(o.seenIn).map(line).join(', ')}`,
      `- Live demo: ${url(v.file)}${states.length > 1 ? ` (add ${states.slice(1).map((s) => `\`?state=${s}\``).join(', ')})` : ''}`,
      pictures(v).length && `- See it: ${pictures(v).join(', ')}`,
    ].filter(Boolean).join('\n');
    const equivalents = arr(o.equivalents).filter((e) => e && (e.how || (e.ref && link(e.ref)))).map((e) => { const to = e.ref && link(e.ref); return `- ${line(e.formFactor) || 'Elsewhere'}: ${e.how ? stop(e.how) : ''}${to ? ` See ${to}` : ''}`; }).join('\n');
    // Links that were written at the other end only. Nobody gave a reason there for this side, so none is made up.
    const back = (as) => arr(v.linkedFrom).filter((l) => l.as === as).map((l) => `- ${as === 'alternative' ? 'Alternative' : 'Equivalent'} to ${link(l.from.id)}`).join('\n');
    const both = (...parts) => parts.filter(Boolean).join('\n');
    const evidence = rev ? [
      rev.feel && `- Feel: ${line(rev.feel)}`, n && `- Reached ${n.reached} of ${count(n.goals, 'goal')}, ${n.presses} presses on average, ease ${n.ease} of 7`,
      strings(rev.easy).length && `- Easy: ${strings(rev.easy).map(line).join('; ')}`, strings(rev.hard).length && `- Hard: ${strings(rev.hard).map(line).join('; ')}`,
      strings(rev.openIssues).length && `- Still open: ${strings(rev.openIssues).map(line).join('; ')}`, rev.verdict && `- Verdict: ${rev.verdict}`,
    ].filter(Boolean).join('\n') : '';
    return `<!-- Generated by scripts/build-index.mjs from ${t.dir}/. Do not edit. -->
# ${line(m.name)}: ${line(o.name)}

${stop(o.idea ?? o.summary)}

One of ${count(t.variants.length, 'option')}. How to choose, the others and what usually goes wrong: ${docUrl(t.id)}
Rebuild it with the product's own components. ${rev ? '' : 'Not tested yet.'}
${o.origin === 'original' ? `
A new idea of this library, not seen in a product yet.${o.newIdea ? ` ${stop(o.newIdea)}` : ''}
` : ''}
${facts}
${block('Anatomy', steps(spec.anatomy))}${block('Flow', steps(spec.flow))}${block('Behaviour', bullets(spec.behaviour))}${block('States', bullets(spec.states))}${block('Keyboard', bullets(spec.keyboard))}${block('On a phone', line(spec.phone))}${block('Accessibility', bullets([spec.a11y].flat()))}${block('Wording', bullets(spec.copy))}${block('The same job elsewhere', both(equivalents, back('equivalent')))}${block('Also consider', both(links(o.alternatives), back('alternative')))}${block('Tested by agents, not by people', evidence)}`;
  };

  let results = '';
  if (r) {
    const table = t.variants.map((v) => [v, tested(v.review)]).filter(([, n]) => n);
    const widths = [...new Set(table.flatMap(([, n]) => Object.keys(n.byWidth)))].sort((a, b) => b - a);
    results = [
      `${line(r.method)}${r.date ? `, ${line(r.date)}` : ''}. Tests were done by agents, not by people.`,
      arr(r.best).filter((b) => b?.option).map((b) => `- Best for ${line(b.for)}: **${line(nameOf(b.option))}**. ${line(b.why)}`).join('\n'),
      strings(r.goals).length && `Goals:\n${steps(r.goals)}`,
      table.length && [`| Option | ${widths.map((w) => `${w} px: reached | presses | first press right | ease /7`).join(' | ')} | Wrong turns |`, `|---|${widths.map(() => '---|---|---|---|').join('')}---|`,
        ...table.map(([v, n]) => `| ${cell(v.meta.name)} | ${widths.map((w) => { const x = n.byWidth[w]; return x ? `${x.reached}/${x.goals} | ${x.presses ?? ''} | ${x.firstPressRight}/${x.goals} | ${x.ease ?? ''}` : ' | | | '; }).join(' | ')} | ${n.wrongTurns} |`)].join('\n'),
    ].filter(Boolean).join('\n\n');
  }
  const near = [...new Set([...[...strings(m.usedIn), ...strings(m.goesWith)].map((x) => refs(x, t)).filter((h) => h?.kind === 'type' && h.id !== t.id).map((h) => h.item), ...arr(t.linkedFrom)])].map((x) => `[${line(x.meta?.name ?? x.id)}](${docUrl(x.id)})`).join(', ');
  const others = arr(t.devices).map((c) => `[${devices[c.form]?.label ?? c.form}](${url(`${c.dir}/component.json`)})`).join(', '); // links only: their notes are in those files
  const page = `<!-- Generated by scripts/build-index.mjs from ${t.dir}/. Do not edit. -->
# ${line(m.name)}

${line(m.job ?? m.summary)}

Read this page, choose, then open "Full behaviour" of the one option you take. ${r ? 'Tested by agents: results below.' : 'Not tested yet.'}
${count(t.variants.length, 'option')}, most useful first.${usefulness(m) === null ? '' : ` Usefulness ${usefulness(m)} of 100, which is how likely a normal product needs this.`}${strings(m.aka).length ? ` Also called: ${strings(m.aka).map(line).join(', ')}.` : ''}
Optional, if your user wants more certainty: [blind tests in the product](${SITE}skills/handfeel-ui-library/SKILL.md).
${block('Choose', decide)}${block('Compare', compare)}
## Options
${t.variants.map(short).join('')}${block('Pitfalls', bullets(m.pitfalls))}${block('Test results', results)}${block('On other devices', others)}${block('Often used with it', near)}
Live, for your user to look at: ${SITE}?type=${t.id}. Small variations and sources: ${SITE}index/types/${t.id}.json
`;
  return { [t.id]: page, ...Object.fromEntries(t.variants.map((v) => [v.id, full(v)])) };
}

/** Which types a screen is made of, from both directions of the links, and which types were made for one kind of app. */
function buildingMap({ types, refs }) {
  const screens = new Map();
  const add = (screen, part) => { if (screen.id !== part) screens.set(screen.id, (screens.get(screen.id) ?? new Set()).add(part)); };
  for (const t of types) {
    for (const r of strings(t.meta.usedIn)) { const hit = refs(r, t), s = hit?.kind === 'web' ? hit.item.type : hit?.kind === 'type' ? hit.item : null; if (s) add(s, t.id); }
    if (['page-examples', 'dashboards', 'app-shells'].includes(t.section)) for (const r of strings(t.meta.goesWith)) { const hit = refs(r, t); if (hit?.kind === 'type') add(t, hit.id); }
  }
  const byId = new Map(types.map((t) => [t.id, t])), order = new Map(types.map((t, i) => [t.id, i]));
  for (const [id, parts] of screens) for (const r of strings(byId.get(id).meta.goesWith)) { const hit = refs(r, byId.get(id)); if (hit?.kind === 'type' && hit.id !== id) parts.add(hit.id); }
  const sorted = (ids) => [...ids].sort((a, b) => order.get(a) - order.get(b)).join(', ');
  const lines = [...screens].sort(([a], [b]) => order.get(a) - order.get(b)).map(([id, parts]) => `- ${line(byId.get(id).meta.name)} (${id}): ${sorted(parts)}`);
  const apps = webkit.apps.filter((a) => a.id !== 'any').map((a) => [a, types.filter((t) => t.variants.some((v) => strings(v.meta.apps).includes(a.id))).map((t) => t.id)]).filter(([, ids]) => ids.length).map(([a, ids]) => `- ${a.name}: ${ids.join(', ')}`);
  return { lines, apps };
}

/** llms.txt: one short line for every type, by section. The address is given once, above the list, so that 200 types still fit. */
export const kitLlms = ({ types }) => sectionsOf(types).map(([s, l]) => `## ${s.name}\n\n${l.map((t) => `- ${t.id}${usefulness(t.meta) === null ? '' : ` (${usefulness(t.meta)})`}: ${line(t.meta.name)}. ${line(t.meta.job ?? t.meta.summary)}`).join('\n')}\n`).join('\n');

/** The lists beside llms.txt: which types make up a screen, which a kind of app has its own options for, and which exist for other devices. */
export function kitLists(kit) {
  const map = buildingMap(kit);
  return {
    screens: map.lines.join('\n'), apps: map.apps.join('\n'),
    devices: kit.types.filter((t) => arr(t.devices).length).map((t) => `- ${line(t.meta.name)} (${t.id}): ${t.devices.map((c) => c.form).join(', ')}`).join('\n'),
  };
}

const rated = (m) => (usefulness(m) === null ? '' : `, usefulness ${usefulness(m)}`);
/** The short form for llms-full.txt: how to choose, and the idea of every option. */
export const kitFull = (kit) => kit.types.map((t) => {
  const decide = arr(t.meta.decide).filter((d) => d?.use).map((d) => `- If ${line(d.if).replace(/^if\s+/i, '')}: ${d.use}`).join('\n');
  return `
---

## ${line(t.meta.name)} (${t.id})${rated(t.meta)}

${line(t.meta.job ?? t.meta.summary)}

Full page: ${docUrl(t.id)}
${decide ? `\nChoose:\n${decide}\n` : ''}
Options:
${t.variants.map((v) => `- ${line(v.meta.name)} (${v.id})${rated(v.meta)}: ${line(v.meta.idea ?? v.meta.summary)}${v.meta.bestFor ? ` Best for: ${line(v.meta.bestFor)}` : ''}${v.meta.avoidWhen ? ` Avoid when: ${line(v.meta.avoidWhen)}` : ''}${v.review?.feel ? ` Feel: ${line(v.review.feel)}` : ''}`).join('\n')}
`;
}).join('');

export function kitTables({ types }) {
  return sectionsOf(types).map(([s, l]) => `
## ${s.name}

${s.description}

| Type | Useful | Job | Options | Tested |
|---|---|---|---|---|
${l.map((t) => `| [${cell(t.meta.name)}](${docUrl(t.id)}) \`${t.id}\` | ${usefulness(t.meta) ?? ''} | ${cell(t.meta.job ?? t.meta.summary)} | ${t.variants.map((v) => cell(v.meta.name)).join('; ')} | ${t.review ? 'yes' : ''} |`).join('\n')}
`).join('');
}
