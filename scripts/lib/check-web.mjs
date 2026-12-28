// The web/ part of check.mjs. The contract is docs/webkit-spec.md.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { ROOT, demoUrl, readJson, usefulness, exceptUsefulness } from './components.mjs';
import { webkit } from './web.mjs';
import { validate } from './schema.mjs';
import { watchPage, assertLoaded } from './browser.mjs';
import { installAudit } from './audit.mjs';

const THEMES = ['plain', 'plain-dark', 'paper', 'ink', 'blueprint', 'phosphor']; // the site's defaults, then light, dark, mid-tone, near-black
const WIDTHS = [360, 768, 1600]; // besides 1280, where everything else is looked at
const KIT = ['tokens.css', 'themes.css', 'ui.css', 'demo.js', 'ui.js'].map((f) => `../../../kit/${f}`);
const NEEDED = KIT.slice(0, 4);
const arr = (v) => (Array.isArray(v) ? v : []);
export const some = (items, show = String, max = 3) => items.slice(0, max).map(show).join('; ') + (items.length > max ? `; and ${items.length - max} more` : '');

let schema, reviewSchema;
/** Reads the schemas for web/ and compares their lists with schema/webkit.json. */
export function checkWebSchema(fail) {
  try {
    schema = readJson('schema/type.schema.json');
    const p = schema.properties, v = p.variants?.items?.properties ?? {};
    for (const [name, list, used] of [['section', 'sections', p.section?.enum], ['apps', 'apps', v.apps?.items?.enum], ['width', 'widths', v.width?.enum]]) {
      if (used && JSON.stringify(used) !== JSON.stringify(webkit[list].map((x) => x.id))) fail(`${name} enum differs from ${list} in schema/webkit.json`);
    }
    validate(schema, {}); // throws when the schema uses something schema.mjs does not know
  } catch (err) { schema = null; fail(`type.schema.json cannot be used: ${err.message}`); }
  try { reviewSchema = readJson('schema/type-review.schema.json'); validate(reviewSchema, {}); } catch (err) { reviewSchema = null; fail(`type-review.schema.json cannot be used: ${err.message}`); }
}

/** type.json, review.json, the files in the folder and all links. `broken` is fail in a --strict run, otherwise warn. */
export function checkType(t, { types, componentIds, refs, fail, warn, broken }) {
  t.errors.forEach(fail);
  if (!webkit.sections.some((s) => s.id === t.section)) fail(`folder web/${t.section} is not a section`);
  if (types.filter((o) => o.id === t.id).length > 1) fail(`type id is used twice: ${types.filter((o) => o.id === t.id).map((o) => o.dir).join(' and ')}`);
  if (componentIds.has(t.id)) fail(`id is also a component in components/: addresses would be ambiguous`);
  for (const f of t.files) if (!/^(type|review)\.json$|\.html$|\.tmp$/.test(f)) warn(`unexpected file ${f}`);
  for (const v of t.variants) {
    if (t.meta && !v.listed) fail(`${v.variant}.html is not listed in type.json`);
    if (!v.hasDemo) fail(`variant "${v.variant}" is listed but ${v.variant}.html is missing`);
    if (t.variants.some((o) => `${o.variant}-phone` === v.variant)) fail(`variant "${v.variant}": its preview would overwrite the phone preview of another option`);
  }
  const names = new Set(t.variants.flatMap((v) => [v.variant, `${v.variant}-phone`]));
  const stale = t.previews.filter((p) => !names.has(p));
  if (stale.length) warn(`previews without an option: ${some(stale)}`);

  const m = t.meta;
  if (!m) { if (!t.errors.length) fail('type.json is missing'); return; }
  if (schema) exceptUsefulness(validate(schema, m)).forEach((e) => fail(`type.json ${e}`));
  const unranked = [];
  for (const [who, x] of [['the type', m], ...arr(m.variants).map((v) => [v?.id, v])]) {
    if (x?.usefulness === undefined) unranked.push(who);
    else if (usefulness(x) === null) fail(`type.json usefulness of ${who} must be a whole number from 0 to 100, not ${JSON.stringify(x.usefulness)}`);
  }
  if (unranked.length) warn(`no usefulness, so listed last: ${some(unranked)}`);
  for (const n of new Set(arr(m.variants).map(usefulness))) {
    const tie = arr(m.variants).filter((v) => n !== null && usefulness(v) === n);
    if (tie.length > 1) warn(`${tie.length} options tie at usefulness ${n}: ${some(tie, (v) => v.id, 6)}`);
  }
  if (m.id !== t.id) fail(`type.json id "${m.id}" does not match folder "${t.id}"`);
  if (m.section !== t.section) fail(`type.json section "${m.section}" does not match folder "${t.section}"`);
  const listed = arr(m.variants).map((v) => v?.id), twice = listed.filter((id, i) => listed.indexOf(id) !== i);
  if (twice.length) fail(`variant id used twice: ${some([...new Set(twice)])}`);
  for (const v of arr(m.variants)) if (v?.origin === 'original' && !v.newIdea) fail(`option "${v.id}" is original, so it needs newIdea`);
  const unverified = arr(m.sources).filter((s) => s?.verified === false).length;
  if (unverified) warn(`${unverified} source(s) not verified`);

  /* the comparison */
  const criteria = arr(m.compare?.criteria), rows = m.compare?.rows ?? {};
  if (m.compare) {
    for (const [id, row] of Object.entries(rows)) {
      if (arr(row).length !== criteria.length) fail(`compare: "${id}" has ${arr(row).length} cells for ${criteria.length} criteria`);
      if (!listed.includes(id)) broken(`compare: "${id}" is not an option of this type`);
    }
    const missing = listed.filter((id) => !(id in rows));
    if (missing.length) fail(`compare: no row for ${some(missing)}`);
  }

  /* links */
  const look = (where, ref) => { const hit = refs(ref, t); if (!hit) broken(`${where}: "${ref}" does not exist`); return hit; };
  const refsOf = (v) => [...arr(v?.alternatives), ...arr(v?.equivalents).map((e) => e?.ref)].filter(Boolean);
  arr(m.decide).forEach((d, i) => { if (d?.use) look(`decide[${i}]`, d.use); });
  const advised = new Set(arr(m.decide).map((d) => d?.use));
  const unadvised = arr(m.variants).map((v) => v?.id).filter((id) => id && !advised.has(id));
  if (unadvised.length) warn(`type.json decide: no line leads to ${unadvised.join(', ')}. Every option needs a line that says when to choose it`);
  arr(m.usedIn).forEach((r) => look('usedIn', r));
  const oneWay = [];
  for (const r of arr(m.goesWith)) {
    const hit = look('goesWith', r);
    if (hit?.kind === 'type' && hit.item.meta && !arr(hit.item.meta.goesWith).some((b) => refs(b, hit.item)?.id === t.id)) oneWay.push(`goesWith ${hit.id}`);
  }
  for (const v of arr(m.variants)) {
    for (const [field, list] of [['alternatives', arr(v?.alternatives)], ['equivalents', arr(v?.equivalents).map((e) => e?.ref).filter(Boolean)]]) {
      for (const r of list) {
        const hit = look(`${v.id} ${field}`, r);
        if (hit?.id === `${t.id}/${v.id}`) broken(`${v.id} ${field}: links to itself`);
        else if (hit?.kind === 'web' && hit.item.meta && !refsOf(hit.item.meta).some((b) => [`${t.id}/${v.id}`, t.id].includes(refs(b, hit.item.type)?.id))) oneWay.push(`${v.id} to ${hit.id}`);
      }
    }
  }
  if (oneWay.length) warn(`${oneWay.length} link(s) without a way back: ${some(oneWay)}`);

  /* the test record */
  const r = t.review;
  if (r) {
    if (reviewSchema) validate(reviewSchema, r).forEach((e) => fail(`review.json ${e}`));
    const tested = r.options && typeof r.options === 'object' ? r.options : {};
    for (const [id, o] of Object.entries(tested)) {
      if (!listed.includes(id)) broken(`review.json options: "${id}" is not an option of this type`);
      const lost = arr(o?.results).filter((x) => x?.goal >= arr(r.goals).length).length;
      if (lost) fail(`review.json ${id}: ${lost} result(s) point at a goal that is not in "goals"`);
    }
    const untested = listed.filter((id) => !(id in tested));
    if (untested.length) fail(`review.json: no results for ${some(untested)}`);
    arr(r.best).forEach((b) => { if (b?.option) look('review.json best', b.option); });
  }
}

/* ---- the file of one option ---- */
const NAMED = 'black|white|gr[ae]y|silver|red|maroon|orange|yellow|gold|olive|lime|green|teal|cyan|aqua|blue|navy|purple|fuchsia|magenta|pink|brown|beige|ivory|coral|crimson|indigo|violet|tomato|salmon|khaki|(?:dark|light|medium|pale|deep|hot|slate|dim|steel|royal|sky|forest|sea|lawn|spring|midnight|dodger|cornflower|alice|ghost|white|floral|antique)[a-z]{3,}';
const LITERAL = new RegExp(`#[0-9a-f]{3,8}\\b|\\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\\(|(?<![\\w-])(?:${NAMED})(?![\\w-])`, 'gi');
const PAINT = /(?:^|[;{\s])(--[\w-]+|(?:[a-z-]*color|background(?:-image)?|border(?:-[a-z-]+)?|outline|box-shadow|text-shadow|fill|stroke|filter|mask(?:-image)?|caret-color|column-rule))\s*:\s*([^;{}]+)/gi;

/** Colours written out instead of taken from a token. */
export function literalColours(html) {
  const found = new Set();
  const scan = (value) => { for (const c of value.replace(/url\([^)]*\)/gi, '').replace(/var\(\s*--[\w-]+/g, '').replace(/\bin (?:ok)?(?:lab|lch)\b|\bin srgb\b/gi, '').matchAll(LITERAL)) found.add(c[0].endsWith('(') ? `${c[0]}...)` : c[0]); };
  const css = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1].replace(/\/\*[\s\S]*?\*\//g, ''));
  const inline = [...html.matchAll(/\sstyle\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)].map((m) => m[1] ?? m[2]);
  for (const text of [...css, ...inline]) for (const m of text.matchAll(PAINT)) scan(m[2]);
  for (const m of html.matchAll(/\s(?:fill|stroke|stop-color|flood-color|color)\s*=\s*["']([^"']+)["']/gi)) scan(m[1]);
  for (const m of html.matchAll(/["'`](#(?:[0-9a-f]{6}|[0-9a-f]{8})|(?:rgba?|hsla?)\([^"'`$]*\))["'`]/gi)) if (!/^url/.test(m[1])) found.add(m[1]);
  return [...found];
}

export function checkVariantFile(v, { fail, warn }) {
  const html = readFileSync(path.join(ROOT, v.file), 'utf8').replace(/<!--(?!\s*handfeel(?:-ui-library)?:)[\s\S]*?-->/g, '');
  const at = NEEDED.map((k) => html.search(new RegExp(`(?:href|src)\\s*=\\s*["']${k.replaceAll('.', '\\.')}["']`)));
  NEEDED.forEach((k, i) => { if (at[i] < 0) fail(`must load ${k}`); });
  if (at[0] >= 0 && at[1] >= 0 && at[2] >= 0 && !(at[0] < at[1] && at[1] < at[2])) fail('kit styles must load in the order tokens.css, themes.css, ui.css');
  if (/<script[^>]*demo\.js[^>]*\b(defer|async)\b|<script[^>]*\b(defer|async)\b[^>]*demo\.js/i.test(html)) fail('demo.js must not be deferred: the theme would flash');
  const start = html.indexOf('<!-- handfeel:component:start -->'), end = html.indexOf('<!-- handfeel:component:end -->');
  if ((start >= 0 || end >= 0) && end < start) fail('the handfeel:component:start and end markers do not match');
  if (!/<html[^>]*\blang=/i.test(html)) fail('<html> needs a lang attribute');
  if (!/<title>[^<]+<\/title>/i.test(html)) fail('missing <title>');
  if (!/<meta[^>]*name=["']?viewport/i.test(html)) fail('missing viewport meta tag');
  const refs = [...html.matchAll(/\b(?:src|srcset|href|poster|action|data)\s*=\s*["']([^"']+)["']/gi), ...html.matchAll(/url\(\s*["']?([^"')]+)/gi), ...html.matchAll(/@import\s+["']([^"']+)/gi)].map((m) => m[1].trim());
  for (const r of new Set(refs)) {
    if (/^(https?:)?\/\//i.test(r)) fail(`external reference ${r}`);
    else if (r.startsWith('/')) fail(`absolute path ${r}: use relative paths, the site is served from a subfolder`);
    else if (!/^(#|data:|blob:|javascript:|mailto:|tel:|\$\{)/i.test(r) && !KIT.includes(r) && /\.(css|js|mjs|png|jpe?g|gif|webp|avif|svg|woff2?|mp3|mp4|wav|json|html)([?#]|$)/i.test(r)) fail(`refers to another file ${r}: only the kit files are allowed`);
  }
  if (/\b(fetch|importScripts|sendBeacon)\s*\(|new\s+(XMLHttpRequest|WebSocket|EventSource)\b/.test(html)) warn('mentions a network API: demos must work offline');
  const colours = literalColours(html);
  if (colours.length) warn(`${colours.length} colour(s) not from tokens: ${some(colours, String, 5)}`);
}

/* ---- the option in a browser: one page, several widths, themes and states ---- */
export async function inspectVariant({ c: v }, { base, open, timeout }, found) {
  const add = (level) => (msg, key) => { if (key === undefined || !found.some((f) => f.key === key)) found.push({ level, msg, key }); };
  const fail = add('FAIL'), warn = add('warn');
  const context = await open({ viewport: { width: 1280, height: 800 } });
  await installAudit(context);
  const page = await context.newPage();
  const log = await watchPage(page, base, v.dir);
  const load = async (state, ms) => {
    await page.goto(demoUrl(base, v, { theme: THEMES[0], state }), { waitUntil: 'load', timeout });
    // The time an idle machine needs, and the frames that show a busy one got as far.
    await Promise.all([page.waitForTimeout(ms), page.evaluate(() => __hfAudit.frames(12))]);
    await page.evaluate(() => __hfAudit.settle(1500));
    assertLoaded(log);
  };
  let heard = 0, asked = 0;
  const listen = (where) => {
    for (const e of new Set(log.errors.slice(heard))) fail(`${where}: console error: ${e.split('\n')[0].slice(0, 200)}`, `e${e}`);
    for (const r of new Set(log.requests.slice(asked))) fail(`${where}: request outside the option and kit: ${r}`, `r${r}`);
    heard = log.errors.length; asked = log.requests.length;
  };
  const structure = async (where) => {
    const { over, bare, widest, twice } = await page.evaluate(async () => ({ ...(await __hfAudit.structure(400)), twice: __hfAudit.duplicateIds() }));
    if (over.x > 1) fail(`${where}: page overflows sideways by ${over.x}px${widest ? ` (${widest})` : ''}`);
    if (bare.length) fail(`${where}: ${bare.length} control(s) without a name: ${some(bare)}`, `n${bare}`);
    if (twice.length) fail(`${where}: id used more than once: ${some(twice)}`, `i${twice}`);
    return over.x <= 1;
  };
  const contrast = async (where) => {
    const { low } = await page.evaluate(() => __hfAudit.contrastSettled(400));
    if (low.length) warn(`${where}: low contrast: ${some(low, (l) => `"${l.text}" ${l.ratio} needs ${l.need}`)}`);
  };

  await load(undefined, 400);
  const start = await page.evaluate(() => __hfAudit.signature());
  const states = arr(v.meta?.states).filter((s, i) => i > 0 && s !== 'default');
  const first = arr(v.meta?.states)[0], opens = first && first !== 'default';
  const picture = states.length || opens ? await page.screenshot() : null;
  await structure('1280px');
  if (!(await page.evaluate(() => typeof window.hf?.setTheme === 'function'))) fail('kit/demo.js did not run');
  else {
    const small = (await page.evaluate(() => __hfAudit.targets())).filter((t) => !t.exempt && t.min < 24);
    if (small.length) warn(`${small.length} target(s) under 24px: ${some(small, (t) => `${t.el} ${t.w}x${t.h}`)}`);
    const still = await page.addStyleTag({ content: '*,*::before,*::after{transition:none!important}' });
    for (const theme of THEMES) {
      if (theme !== THEMES[0]) { await page.evaluate((k) => hf.setTheme(k), theme); await page.evaluate(() => __hfAudit.frames(3)); }
      await contrast(theme);
    }
    await page.evaluate((k) => hf.setTheme(k), THEMES[0]);
    await still.evaluate((el) => el.remove());
  }
  listen('1280px');
  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 800 });
    await page.evaluate(async () => { await __hfAudit.frames(4); await __hfAudit.settle(800); });
    if (await structure(`${width}px`) && width < 1000) {
      const wide = await page.evaluate(() => __hfAudit.wideText());
      if (wide.x > 1) warn(`${width}px: overflows sideways by ${wide.x}px with slightly wider fonts${wide.widest ? ` (${wide.widest})` : ''}, so it fails on GitHub: let text wrap, no fixed widths, min-width: 0 on flex and grid children`);
    }
    listen(`${width}px`);
  }
  if (states.length || opens) await page.setViewportSize({ width: 1280, height: 800 });
  if (opens) {
    // The first state in the list is the default view under its own name.
    const differs = async (state) => { await load(state, 400); return (await page.evaluate(() => __hfAudit.signature())) !== start && !(await page.screenshot()).equals(picture); };
    if (await differs(first) && !(await differs(undefined))) warn(`?state=${first} is listed first, but it does not look like the default view`);
    listen(`?state=${first}`);
  }
  for (const s of states) {
    await load(s, 200);
    const now = await page.evaluate(() => __hfAudit.signature());
    if (now === start && (await page.screenshot()).equals(picture)) fail(`?state=${s} looks the same as the default`);
    await structure(`?state=${s}`);
    await contrast(`?state=${s}`);
    listen(`?state=${s}`);
  }
}
