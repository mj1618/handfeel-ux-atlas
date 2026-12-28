#!/usr/bin/env node
// Validates components against docs/component-spec.md.
// Usage: node scripts/check.mjs [id...] [--static] [--quiet]
// Output: one line per problem, "FAIL|warn  id  message". Exit 1 if anything failed.
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { ROOT, readJson, taxonomy, devices, listComponents, pick, viewportOf, demoUrl, parseArgs, rejectUnknown } from './lib/components.mjs';
import { validate } from './lib/schema.mjs';
import { withBrowser, watchPage, pool } from './lib/browser.mjs';
import { installAudit } from './lib/audit.mjs';

const opts = parseArgs(process.argv.slice(2), ['static', 'quiet']);
rejectUnknown(opts, ['static', 'quiet']);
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
  same('devices.json keys', Object.keys(devices), Object.keys(taxonomy.formFactors));
  const seen = new Map();
  for (const c of listComponents()) {
    if (seen.has(c.id)) report('FAIL', c.id, `id is used twice: ${seen.get(c.id)} and ${c.dir}`);
    seen.set(c.id, c.dir);
  }
  return seen;
}

function checkStatic(c, ids) {
  const fail = (m) => report('FAIL', c.id, m), warn = (m) => report('warn', c.id, m);
  c.errors.forEach(fail);
  if (!devices[c.form]) fail(`folder components/${c.form} is not a form factor`);
  if (!c.meta) { if (!c.errors.length) fail('component.json is missing'); } else {
    const m = c.meta;
    validate(schemas.meta, m).forEach((e) => fail(`component.json ${e}`));
    if (m.id !== c.id) fail(`component.json id "${m.id}" does not match folder "${c.id}"`);
    if (m.formFactors?.[0] !== c.form) fail(`first formFactor "${m.formFactors?.[0]}" does not match folder "${c.form}"`);
    (Array.isArray(m.sources) ? m.sources : []).forEach((s, i) => { if (s?.verified === false) warn(`sources[${i}] is not verified`); });
    (Array.isArray(m.related) ? m.related : []).forEach((r) => { if (r === c.id) fail('related lists itself'); else if (!ids.has(r)) warn(`related "${r}" does not exist (yet)`); });
    if (m.interactions?.some((i) => ['crown', 'dpad', 'gamepad', 'voice', 'gaze', 'tilt', 'stylus'].includes(i)) && !m.simulates) warn('uses hardware input but "simulates" is empty');
  }
  if (c.review) {
    validate(schemas.review, c.review).forEach((e) => fail(`review.json ${e}`));
    if (c.review.final?.verdict !== 'needs-work' && c.review.rounds?.at?.(-1)?.findings?.some?.((f) => f.severity === 'blocker' && !f.fixed)) warn('review has an unfixed blocker in the last round');
  }
  for (const f of readdirSync(path.join(ROOT, c.dir))) if (!FILES.has(f) && f !== '.DS_Store' && !f.endsWith('.tmp')) warn(`unexpected file ${f}: demos are one self-contained index.html`);
  if (!c.hasDemo) return fail('index.html is missing');

  const html = readFileSync(path.join(ROOT, c.dir, 'index.html'), 'utf8').replace(/<!--(?!\s*handfeel:)[\s\S]*?-->/g, '');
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

async function checkBrowser(c, { browser, base }) {
  const fail = (m) => report('FAIL', c.id, m), warn = (m) => report('warn', c.id, m);
  const viewport = viewportOf(c);
  const dev = devices[c.form] ?? {};
  const said = new Set();
  const once = (fn, key, msg) => { if (!said.has(key)) { said.add(key); fn(msg); } };

  for (const mode of [...THEMES, 'preview']) {
    const context = await browser.newContext({ viewport });
    try {
      await installAudit(context);
      const page = await context.newPage();
      const log = await watchPage(page, base, c.dir);
      let frame = page;
      if (mode === 'preview') {
        // Embedded like a gallery card, with focus in the host page.
        const { width: w, height: h } = viewport;
        await page.route(`${base}/__host`, (r) => r.fulfill({ contentType: 'text/html', body: `<body style="margin:0"><iframe style="border:0;display:block" width="${w}" height="${h}"></iframe><input id="host" aria-label="host">` }));
        await page.goto(`${base}/__host`);
        await page.focus('#host');
        await page.evaluate((src) => new Promise((done) => { const f = document.querySelector('iframe'); f.onload = done; f.src = src; }), demoUrl(base, c, { theme: THEMES[0], preview: true }));
        frame = page.frames()[1];
      } else {
        await page.goto(demoUrl(base, c, { theme: mode }), { waitUntil: 'load', timeout: 30_000 });
      }
      await page.waitForTimeout(700);
      if (mode === 'preview' && await page.evaluate(() => document.activeElement?.id !== 'host')) fail('preview: steals keyboard focus from the gallery');

      const { over, bare } = await frame.evaluate(() => ({ over: __hfAudit.overflow(), bare: __hfAudit.unlabelled() }));
      if (over.x > 1) once(fail, 'x', `${mode}: page overflows sideways by ${over.x}px at ${viewport.width}x${viewport.height}`);
      if (over.y > 1) once(warn, 'y', `${mode}: page is ${over.y}px taller than the ${viewport.height}px screen`);
      if (bare.length) once(fail, 'label', `${mode}: ${bare.length} interactive element(s) without a name: ${list(bare, String)}`);
      if (mode !== 'preview') {
        const contrast = await frame.evaluate(() => __hfAudit.contrast());
        if (contrast.low.length) warn(`${mode}: low contrast: ${list(contrast.low, (l) => `"${l.text}" ${l.ratio} needs ${l.need}`)}`);
      }
      if (mode === THEMES[0]) {
        const { targets, small } = await frame.evaluate((min) => ({ targets: __hfAudit.targets(), small: __hfAudit.smallText(min) }), dev.minText ?? 11);
        const tiny = targets.filter((t) => !t.exempt && t.min < (dev.minTarget ?? 24)).sort((a, b) => a.min - b.min);
        if (tiny.length) warn(`${tiny.length} target(s) under ${dev.minTarget}px: ${list(tiny, (t) => `${t.el} ${t.w}x${t.h}`)}`);
        if (small.length) warn(`text under ${dev.minText}px: ${list(small, (t) => `"${t.text}" ${t.px}px`)}`);
      }
      for (const e of new Set(log.errors)) once(fail, `e${e}`, `${mode}: console error: ${e.split('\n')[0].slice(0, 200)}`);
      for (const r of new Set(log.requests)) once(fail, `r${r}`, `${mode}: request outside the component and kit: ${r}`);
    } catch (err) {
      fail(`${mode}: could not be tested: ${err.message.split('\n')[0]}`);
    } finally { await context.close(); }
  }
}

const ids = checkRepo();
const chosen = pick(opts._);
chosen.forEach((c) => checkStatic(c, ids));
const live = opts.static ? [] : chosen.filter((c) => c.hasDemo);
if (live.length) await withBrowser((env) => pool(live, (c) => checkBrowser(c, env)));

problems.sort((a, b) => a.id.localeCompare(b.id) || a.level.localeCompare(b.level));
const fails = problems.filter((p) => p.level === 'FAIL').length;
for (const p of problems) if (!opts.quiet || p.level === 'FAIL') console.log(`${p.level}  ${p.id}  ${p.msg}`);
console.log(`${fails ? 'FAILED' : 'ok'}: ${chosen.length} component(s), ${fails} failure(s), ${problems.length - fails} warning(s)${opts.static ? ' [static only]' : ''}`);
process.exitCode = fails ? 1 : 0;
