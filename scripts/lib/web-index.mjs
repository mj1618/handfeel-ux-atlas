// The web/ part of build-index.mjs: index/webkit.json, a short page, a page per option and a JSON file for every type, and the parts of llms.txt and INDEX.md about types.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { webkit, listTypes, createRefs } from './web.mjs';
import { ROOT, devices, usefulness, byUsefulness, USEFUL_BANDS } from './components.mjs';

export const SITE = 'https://mj1618.github.io/handfeel-ux-library/';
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
  return { ...rest, tested: !!review, variants: variants.map(({ spec, tradeoffs, avoidWhen, states, linkedFrom: _, ...v }) => (review && !review.options?.[v.id] ? { ...v, untested: true } : v)) };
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
      `${line(r.method)}${r.date ? `, ${line(r.date)}` : ''}. Tests were done by agents, not by people.${t.variants.some((v) => v.review && !v.review.glance) ? ' Older test, made before we judged by what a person sees at a glance: it shows what works, not how easy it is for people.' : ''}`,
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

Read this page, choose, then open "Full behaviour" of the one option you take. ${!r ? 'Not tested yet.' : t.variants.every((v) => v.review) ? 'Tested by agents: results below.' : `Tested by agents: results below. Not tested yet: ${t.variants.filter((v) => !v.review).map((v) => v.id).join(', ')}.`}
${count(t.variants.length, 'option')}, most useful first.${usefulness(m) === null ? '' : ` Usefulness ${usefulness(m)} of 100, which is how likely a normal product needs this.`}${strings(m.aka).length ? ` Also called: ${strings(m.aka).map(line).join(', ')}.` : ''}
Optional, if your user wants more certainty: [blind tests in the product](${SITE}skills/handfeel-ux-library/SKILL.md).
${block('Choose', decide)}${block('Compare', compare)}
## Options
${t.variants.map(short).join('')}${block('Pitfalls', bullets(m.pitfalls))}${block('Test results', results)}${block('On other devices', others)}${block('Often used with it', near)}
Live, for your user to look at: ${SITE}?type=${t.id}. Small variations and sources: ${SITE}index/types/${t.id}.json
`;
  return { [t.id]: page, ...Object.fromEntries(t.variants.map((v) => [v.id, full(v)])) };
}

const gallery = JSON.parse(readFileSync(path.join(ROOT, 'schema/gallery.json'), 'utf8')); // which level a type stands on
const levelOf = (t) => gallery.types?.[t.id] ?? gallery.sections[t.section]?.level;
const fullShare = (t) => t.variants.filter((v) => v.meta.width === 'full').length / t.variants.length;
const SAYS_PAGE = /\b(pages?|screens?|dashboards?|inbox)$/i, PAGE_ID = /-(pages|screen)$/;
/** A whole screen, not a part of one: it stands on page level, and its options fill the page or its names say that it is one. */
const isScreen = (t) => PAGE_ID.test(t.id) || (t.section !== 'marketing' && (levelOf(t) === 'layout' || (levelOf(t) === 'page' && [t.meta.name, ...strings(t.meta.aka)].some((n) => SAYS_PAGE.test(n)))));

/** Which types a screen is made of, from its own links. Returns the text, and what nearly every screen needs, which is said once. */
function screenMap({ types, refs }) {
  const MAX_PARTS = 8, COMMON = 8;
  const screens = types.filter((t) => isScreen(t) && t.id !== 'app-shells');
  const linked = (t, field) => [...new Set(strings(t.meta[field]).map((r) => refs(r, t)).map((h) => (h?.kind === 'web' ? h.item.type : h?.kind === 'type' ? h.item : null)).filter((x) => x && x !== t))];
  const uses = new Map();
  for (const t of screens) for (const p of linked(t, 'goesWith')) uses.set(p, (uses.get(p) ?? 0) + 1);
  const common = types.filter((t) => t.section === 'feedback' && uses.get(t) >= COMMON);
  // A screen beside another one is a neighbour, not a part. Only the examples of whole products are put together from screens.
  const frame = (t) => t.section === 'app-shells' || (t.section === 'page-headers' && !isScreen(t)) || (t.section === 'navigation' && fullShare(t) > 0.5);
  const last = (t) => t.id === 'footers' || ['feedback', 'overlays'].includes(t.section);
  const partsOf = (t) => {
    const own = linked(t, 'goesWith').filter((p) => p.id !== 'app-shells' && !common.includes(p) && (t.id.endsWith('-screen') || !isScreen(p) || frame(p))).slice(0, MAX_PARTS);
    return [...own.filter(frame), ...own.filter((p) => !frame(p) && !last(p)), ...own.filter((p) => !frame(p) && last(p))];
  };
  // A whole page stands with its trade: the section that most of what it links to comes from. Pages of any product stand together.
  const home = (t) => {
    if (webkit.sections.find((s) => s.id === t.section).group === 'structure') return 'page-examples';
    if (t.section !== 'page-examples') return t.section;
    const n = {};
    for (const p of linked(t, 'goesWith')) if (p.section !== t.section && (levelOf(p) === 'page' || p.section === 'ai')) n[p.section] = (n[p.section] ?? 0) + 1;
    const [best, count] = Object.entries(n).sort((a, b) => b[1] - a[1])[0] ?? [];
    return count > 1 ? best : t.section;
  };
  // Other words for it, so that a search on the page finds it: only names that add a word.
  const words = (s) => line(s).toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !/^(pages?|screens?|and|the|their|with|for)$/.test(w));
  const names = (t) => {
    const seen = new Set(words(t.id)), list = [];
    for (const [i, n] of [t.meta.name, ...strings(t.meta.aka)].entries()) {
      if (list.length > 1 || (i && !words(n).length)) continue;
      const fresh = words(n).filter((w) => !seen.has(w));
      if (!fresh.length || fresh.length <= words(n).length / 2) continue;
      words(n).forEach((w) => seen.add(w)); list.push(line(n).replace(/(?<= .*) (pages?|screens?)$/i, ''));
    }
    return list.length ? ` (${list.join('; ')})` : '';
  };
  const groups = webkit.sections.map((s) => [s, screens.filter((t) => home(t) === s.id && partsOf(t).length > 1)]).filter(([, l]) => l.length).sort(([, a], [, b]) => byUsefulness(a[0].meta, b[0].meta));
  return {
    common: common.map((t) => t.id).join(', '),
    text: groups.map(([s, l]) => `## ${s.id === 'page-examples' ? 'Pages of any product' : s.name}\n\n${l.map((t) => `- ${t.id}${names(t)}: ${partsOf(t).map((x) => x.id).join(', ')}`).join('\n')}\n`).join('\n'),
  };
}

/** What people call the work of each kind of app, so that a search on the page finds it. */
const APP_WORDS = {
  commerce: 'products, orders, stock, checkout', accounting: 'invoices, bills, bank, reports', crm: 'contacts, deals, quotes', support: 'inbox, tickets, help centre', projects: 'tasks, boards, plans',
  booking: 'appointments, reservations, calendars', banking: 'accounts, payments, cards', hr: 'staff, leave, rosters, pay', analytics: 'reports, charts, metrics', content: 'articles, pages, media',
  health: 'patients, records, appointments', education: 'courses, lessons, students', property: 'listings, tenants, viewings', logistics: 'shipments, routes, warehouse',
};
/** For a kind of app, the types with options made for it in particular. An option that fits many kinds of app says little about one. */
function appMap({ types }) {
  const MAX_EACH = 8;
  return webkit.apps.filter((a) => a.id !== 'any').map((a) => {
    const made = types.map((t) => [t, t.variants.reduce((n, v) => { const apps = strings(v.meta.apps); return apps.includes(a.id) && !apps.includes('any') ? n + 1 / apps.length : n; }, 0)]).filter(([, n]) => n >= 0.5);
    const top = (list) => list.sort((x, y) => y[1] - x[1] || byUsefulness(x[0].meta, y[0].meta)).slice(0, MAX_EACH).map(([t]) => t).sort((x, y) => byUsefulness(x.meta, y.meta)).map((t) => t.id).join(', ');
    const screens = top(made.filter(([t]) => isScreen(t))), parts = top(made.filter(([t]) => !isScreen(t)));
    return screens || parts ? `## ${a.name}${APP_WORDS[a.id] ? `: ${APP_WORDS[a.id]}` : ''}\n\n${[screens && `- Screens: ${screens}`, parts && `- Parts: ${parts}`].filter(Boolean).join('\n')}\n` : '';
  }).filter(Boolean).join('\n');
}

/** llms.txt: one short line for every type, by section. The address is given once, above the list, so that 200 types still fit. */
export const kitLlms = ({ types }) => sectionsOf(types).map(([s, l]) => `## ${s.name}\n\n${l.map((t) => `- ${t.id}${usefulness(t.meta) === null ? '' : ` (${usefulness(t.meta)})`}: ${line(t.meta.name)}. ${line(t.meta.job ?? t.meta.summary)}`).join('\n')}\n`).join('\n');

/** The lists beside llms.txt: which types make up a screen, which a kind of app has its own options for, and which exist for other devices. */
export function kitLists(kit) {
  return {
    screens: screenMap(kit), apps: appMap(kit),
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
