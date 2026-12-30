#!/usr/bin/env node
// Validates the web kit (docs/webkit-spec.md) and the components (docs/component-spec.md).
// Usage: node scripts/check.mjs [address...] [--static] [--quiet] [--strict] [--jobs n] [--shard i/n]
// Address: a type id, <type>/<variant> or a component id. None means everything.
// Output: one line per problem, "FAIL|warn  id  message". Exit 1 if anything failed.
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { ROOT, readJson, taxonomy, devices, listComponents, viewportOf, demoUrl, parseArgs, rejectUnknown, usefulness, exceptUsefulness } from './lib/components.mjs';
import { validate } from './lib/schema.mjs';
import { listTypes, pick, createRefs } from './lib/web.mjs';
import { checkWebSchema, checkType, checkVariantFile, inspectVariant } from './lib/check-web.mjs';
import { watchPage, runJobs, jobCount, shard, assertLoaded } from './lib/browser.mjs';
import { installAudit } from './lib/audit.mjs';

const opts = parseArgs(process.argv.slice(2), ['static', 'quiet', 'strict']);
rejectUnknown(opts, ['static', 'quiet', 'strict', 'jobs', 'shard']);
const jobs = jobCount(opts.jobs);
const THEMES = ['paper', 'blueprint', 'phosphor']; // light, mid-tone, near-black
const KIT_HEAD = ['../../../kit/tokens.css', '../../../kit/themes.css', '../../../kit/demo.js'];
const FILES = new Set(['component.json', 'index.html', 'review.json', 'preview.jpg']);

const schemas = { meta: readJson('schema/component.schema.json'), review: readJson('schema/review.schema.json') };
const problems = [];
const report = (level, id, msg) => problems.push({ level, id, msg });

function checkRepo() {
  const p = schemas.meta.properties;
  const same = (label, a, b) => { if (JSON.stringify(a) !== JSON.stringify(b)) report('FAIL', 'schema', `${label} enum differs from schema/taxonomy.json`); };
  same('formFactors', p.formFactors.items.enum, Object.keys(taxonomy.formFactors));
  same('category', p.category.enum, Object.keys(taxonomy.categories));
  for (const k of ['domains', 'styles', 'interactions']) same(k, p[k].items.enum, Object.keys(taxonomy[k]));
  for (const [field, group] of [['level', 'levels'], ['tier', 'tiers']]) if (taxonomy[group] || p[field]) same(field, p[field]?.enum, Object.keys(taxonomy[group] ?? {}));
  same('devices.json keys', Object.keys(devices), Object.keys(taxonomy.formFactors));
  const seen = new Map();
  for (const c of listComponents()) {
    if (seen.has(c.id)) report('FAIL', c.id, `id is used twice: ${seen.get(c.id)} and ${c.dir}`);
    seen.set(c.id, c.dir);
  }
  return seen;
}

/** Types that exist or are planned. */
let typeIds = null;
function webTypes() {
  if (typeIds) return typeIds;
  typeIds = new Set(listTypes().map((t) => t.id));
  try { for (const t of readJson('research/webkit-catalogue.json').types ?? []) typeIds.add(t.id); } catch { /* no plan in this checkout */ }
  return typeIds;
}

function checkStatic(c, ids) {
  const fail = (m) => report('FAIL', c.id, m), warn = (m) => report('warn', c.id, m);
  c.errors.forEach(fail);
  if (!devices[c.form]) fail(`folder components/${c.form} is not a form factor`);
  if (!c.meta) { if (!c.errors.length) fail('component.json is missing'); } else {
    const m = c.meta;
    exceptUsefulness(validate(schemas.meta, m)).forEach((e) => fail(`component.json ${e}`));
    if (m.usefulness === undefined) warn('no usefulness, so listed last');
    else if (usefulness(m) === null) fail(`component.json usefulness must be a whole number from 0 to 100, not ${JSON.stringify(m.usefulness)}`);
    if (m.equivalentOf && !webTypes().has(m.equivalentOf)) warn(`equivalentOf "${m.equivalentOf}" is not a type in web/ or research/webkit-catalogue.json`);
    if (m.id !== c.id) fail(`component.json id "${m.id}" does not match folder "${c.id}"`);
    if (m.formFactors?.[0] !== c.form) fail(`first formFactor "${m.formFactors?.[0]}" does not match folder "${c.form}"`);
    (Array.isArray(m.sources) ? m.sources : []).forEach((s, i) => { if (s?.verified === false) warn(`sources[${i}] is not verified`); });
    (Array.isArray(m.related) ? m.related : []).forEach((r) => { if (r === c.id) fail('related lists itself'); else if (!ids.has(r)) (opts.strict ? fail : warn)(`related "${r}" does not exist${opts.strict ? '' : ' (yet)'}`); });
    if (m.interactions?.some((i) => ['crown', 'dpad', 'gamepad', 'voice', 'gaze', 'tilt', 'stylus'].includes(i)) && !m.simulates) warn('uses hardware input but "simulates" is empty');
  }
  if (c.review) {
    validate(schemas.review, c.review).forEach((e) => fail(`review.json ${e}`));
    if (!c.review.final) warn('no final test yet');
    if (c.review.final?.verdict !== 'needs-work' && c.review.rounds?.at?.(-1)?.findings?.some?.((f) => f.severity === 'blocker' && !f.fixed)) warn('review has an unfixed blocker in the last round');
  }
  for (const f of readdirSync(path.join(ROOT, c.dir))) if (!FILES.has(f) && f !== '.DS_Store' && !f.endsWith('.tmp')) warn(`unexpected file ${f}: demos are one self-contained index.html`);
  if (!c.hasDemo) return fail('index.html is missing');

  const html = readFileSync(path.join(ROOT, c.dir, 'index.html'), 'utf8').replace(/<!--(?!\s*handfeel(?:-ux-atlas|-u[ix]-library)?:)[\s\S]*?-->/g, '');
  const head = /<head[^>]*>([\s\S]*?)<\/head>/i.exec(html)?.[1] ?? '';
  const at = KIT_HEAD.map((h) => head.indexOf(`"${h}"`));
  KIT_HEAD.forEach((h, i) => { if (at[i] < 0) fail(`<head> must load ${h}`); });
  if (at.every((n) => n >= 0) && !(at[0] < at[1] && at[1] < at[2])) fail('kit files must load in the order tokens.css, themes.css, demo.js');
  if (/<script[^>]*demo\.js[^>]*\b(defer|async)\b|<script[^>]*\b(defer|async)\b[^>]*demo\.js/i.test(head)) fail('demo.js must not be deferred: the theme would flash');
  const start = html.indexOf('<!-- handfeel:component:start -->'), end = html.indexOf('<!-- handfeel:component:end -->');
  if (start < 0 || end < start) fail('missing <!-- handfeel:component:start --> / <!-- handfeel:component:end --> markers');
  if (!/<html[^>]*\blang=/i.test(html)) fail('<html> needs a lang attribute');
  if (!/<title>[^<]+<\/title>/i.test(html)) fail('missing <title>');
  if (!/<meta[^>]*name=["']?viewport/i.test(html)) fail('missing viewport meta tag');
  const refs = [...html.matchAll(/\b(?:src|srcset|href|poster|action|data)\s*=\s*["']([^"']+)["']/gi), ...html.matchAll(/url\(\s*["']?([^"')]+)/gi), ...html.matchAll(/@import\s+["']([^"']+)/gi)].map((m) => m[1].trim());
  for (const r of new Set(refs)) {
    if (/^(https?:)?\/\//i.test(r)) fail(`external reference ${r}`);
    else if (r.startsWith('/')) fail(`absolute path ${r}: use relative paths, the site is served from a subfolder`);
    else if (!/^(#|data:|blob:|javascript:|mailto:|tel:|\$\{)/i.test(r) && !KIT_HEAD.includes(r) && /\.(css|js|mjs|png|jpe?g|gif|webp|svg|woff2?|mp3|mp4|wav|json|html)([?#]|$)/i.test(r)) fail(`refers to another file ${r}: only the three kit files are allowed`);
  }
  if (/\b(fetch|importScripts|sendBeacon)\s*\(|new\s+(XMLHttpRequest|WebSocket|EventSource)\b/.test(html)) warn('mentions a network API: demos must work offline');
  if (!/hf\.preview|data-preview/.test(html)) warn('never checks hf.preview, so its gallery card is just the start state');
  if (/animation|transition|requestAnimationFrame/.test(html) && !/prefers-reduced-motion|reducedMotion/.test(html)) warn('animates but never checks reduced motion');
}

const list = (items, show, max = 3) => items.slice(0, max).map(show).join('; ') + (items.length > max ? `; and ${items.length - max} more` : '');

/** Opens one component in one mode. Returns [{ level, msg, key }]; findings that share a key are reported for the first mode only. */
async function checkBrowser(job, tools) {
  const found = [];
  try { await (job.c.kind === 'web' ? inspectVariant : inspect)(job, tools, found); } catch (err) { err.found = found; throw err; }
  return found;
}

async function inspect({ c, mode }, { base, open, timeout }, found) {
  const add = (level) => (msg, key) => found.push({ level, msg: `${mode}: ${msg}`, key });
  const fail = add('FAIL'), warn = add('warn');
  const viewport = viewportOf(c);
  const dev = devices[c.form] ?? {};
  const context = await open({ viewport });
  await installAudit(context);
  const page = await context.newPage();
  const log = await watchPage(page, base, c.dir);
  let frame = page;
  if (mode === 'preview') {
    // Embedded like a gallery card, with focus in the host page.
    const { width: w, height: h } = viewport;
    await page.route(`${base}/__host`, (r) => r.fulfill({ contentType: 'text/html', body: `<body style="margin:0"><iframe style="border:0;display:block" width="${w}" height="${h}"></iframe><input id="host" aria-label="host">` }));
    await page.goto(`${base}/__host`, { timeout });
    await page.focus('#host');
    await page.evaluate((src) => new Promise((done) => { const f = document.querySelector('iframe'); f.onload = done; f.src = src; }), demoUrl(base, c, { theme: THEMES[0], preview: true }));
    frame = page.frames()[1];
  } else {
    await page.goto(demoUrl(base, c, { theme: mode }), { waitUntil: 'load', timeout });
  }
  // 700 ms on an idle machine. On a busy one the frames make sure the page got as far as it would have in that time.
  await Promise.all([page.waitForTimeout(700), frame.evaluate(() => __hfAudit.frames(20))]);
  if (mode !== 'preview') await frame.evaluate(() => __hfAudit.settle());
  assertLoaded(log);
  if (mode === 'preview' && await page.evaluate(() => document.activeElement?.id !== 'host')) fail('steals keyboard focus from the gallery');

  const { over, bare } = await frame.evaluate(() => __hfAudit.structure());
  if (over.x > 1) fail(`page overflows sideways by ${over.x}px at ${viewport.width}x${viewport.height}`, 'x');
  if (over.y > 1) warn(`page is ${over.y}px taller than the ${viewport.height}px screen`, 'y');
  if (bare.length) fail(`${bare.length} interactive element(s) without a name: ${list(bare, String)}`, 'label');
  // Measured before the contrast check, which may wait and look again.
  const sizes = mode === THEMES[0] && await frame.evaluate((min) => ({ targets: __hfAudit.targets(), small: __hfAudit.smallText(min) }), dev.minText ?? 11);
  if (mode !== 'preview') {
    const contrast = await frame.evaluate(() => __hfAudit.contrastSettled());
    if (contrast.low.length) warn(`low contrast: ${list(contrast.low, (l) => `"${l.text}" ${l.ratio} needs ${l.need}`)}`);
  }
  if (sizes) {
    const { targets, small } = sizes;
    const tiny = targets.filter((t) => !t.exempt && t.min < (dev.minTarget ?? 24)).sort((a, b) => a.min - b.min);
    if (tiny.length) found.push({ level: 'warn', msg: `${tiny.length} target(s) under ${dev.minTarget}px: ${list(tiny, (t) => `${t.el} ${t.w}x${t.h}`)}` });
    if (small.length) found.push({ level: 'warn', msg: `text under ${dev.minText}px: ${list(small, (t) => `"${t.text}" ${t.px}px`)}` });
  }
  assertLoaded(log);
  for (const e of new Set(log.errors)) fail(`console error: ${e.split('\n')[0].slice(0, 200)}`, `e${e}`);
  for (const r of new Set(log.requests)) fail(`request outside the component and kit: ${r}`, `r${r}`);
}

const ids = checkRepo();
const chosen = shard(pick(opts._), opts.shard);
const variants = chosen.filter((c) => c.kind === 'web'), components = chosen.filter((c) => c.kind !== 'web');
components.forEach((c) => checkStatic(c, ids));

const types = listTypes(), firsts = types.filter((t) => !opts._.length && !t.variants.length);
if (variants.length || firsts.length) checkWebSchema((m) => report('FAIL', 'schema', m));
// A type is checked together with its first variant, so that shards do not repeat it. Empty folders go to the first shard.
const refs = createRefs(types, listComponents());
const alone = (v) => opts._.length > 0 || v === v.type.variants[0];
const typesToCheck = [...new Map([...variants.filter(alone).map((v) => v.type), ...(!opts.shard || opts.shard.startsWith('1/') ? firsts : [])].map((t) => [t.dir, t])).values()];
for (const t of typesToCheck) {
  const fail = (m) => report('FAIL', t.id, m), warn = (m) => report('warn', t.id, m);
  checkType(types.find((o) => o.dir === t.dir) ?? t, { types, componentIds: ids, refs, fail, warn, broken: opts.strict ? fail : warn });
}
for (const v of variants) if (v.hasDemo) checkVariantFile(v, { fail: (m) => report('FAIL', v.id, m), warn: (m) => report('warn', v.id, m) });

const live = opts.static ? [] : chosen.filter((c) => c.hasDemo);
const work = live.flatMap((c) => (c.kind === 'web' ? [{ c }] : [...THEMES, 'preview'].map((mode) => ({ c, mode }))));
const results = await runJobs(work, checkBrowser, { jobs });
const said = new Set();
results.forEach(({ value, error }, i) => {
  const { c, mode } = work[i], group = c.file ?? c.dir;
  for (const { level, msg, key } of value ?? error.found ?? []) {
    if (key !== undefined && said.has(`${group} ${key}`)) continue;
    said.add(`${group} ${key}`);
    report(level, c.id, msg);
  }
  if (error) report('FAIL', c.id, `${mode ? `${mode}: ` : ''}could not be tested: ${error.message.split('\n')[0]}`);
});
const retried = results.filter((r) => r.retried).length;
if (retried) console.error(`${retried} page(s) crashed or timed out and were opened a second time`);

problems.sort((a, b) => a.id.localeCompare(b.id) || a.level.localeCompare(b.level));
const fails = problems.filter((p) => p.level === 'FAIL').length;
if (variants.length) console.log('NOTE  Read docs/webkit-spec.md section 4.1 "Clear at a glance" (new, it wins over older instructions): the component itself fills the picture, the ordinary version comes first with its usual states, everyday business content, names people know, one plain sentence each. Fix what does not meet it before you finish.');
for (const p of problems) if (!opts.quiet || p.level === 'FAIL') console.log(`${p.level}  ${p.id}  ${p.msg}`);
console.log(`${fails ? 'FAILED' : 'ok'}: ${components.length} component(s), ${variants.length ? `${variants.length} option(s) in ${new Set(variants.map((v) => v.type)).size} type(s), ` : ''}${fails} failure(s), ${problems.length - fails} warning(s)${opts.static ? ' [static only]' : ''}${opts.shard ? ` [shard ${opts.shard}]` : ''}`);
process.exitCode = fails ? 1 : 0;
