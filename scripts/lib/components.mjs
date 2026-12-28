// Reading the repo: components, taxonomy, devices, themes. No side effects.
import { readFileSync, readdirSync, existsSync, writeFileSync, renameSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const readJson = (rel) => JSON.parse(readFileSync(path.resolve(ROOT, rel), 'utf8'));
export const taxonomy = readJson('schema/taxonomy.json');
export const devices = readJson('kit/devices.json');
export const themes = readJson('kit/themes.json');

/** everyday, specialist or experimental, in that order. */
export const TIERS = Object.keys(taxonomy.tiers ?? { everyday: {}, specialist: {}, experimental: {} });

/** 0-100 on the scale of docs/webkit-spec.md section 0.1, or null when it is missing or wrong. */
export const usefulness = (m) => (Number.isInteger(m?.usefulness) && m.usefulness >= 0 && m.usefulness <= 100 ? m.usefulness : null);
/** A component that does not say its tier gets one from its usefulness: everyday from 55, experimental under 15. Without either it is specialist. */
export const tierOf = (m) => {
  if (TIERS.includes(m?.tier)) return m.tier;
  const u = usefulness(m) ?? 15;
  return u >= 55 ? 'everyday' : u >= 15 ? 'specialist' : 'experimental';
};
/** The default order everywhere: most useful first, what has no score last. Takes component.json, type.json or an option. */
export const byUsefulness = (a, b) => (usefulness(b) ?? -1) - (usefulness(a) ?? -1);
/** What each range means, for headings and counts. */
export const USEFUL_BANDS = [[90, 'Nearly every product'], [75, 'Most products'], [55, 'A whole category of products'], [35, 'Some products'], [15, 'One trade, device or expert task'], [0, 'Novelty'], [null, 'Not ranked yet']]
  .map(([from, label], i, all) => ({ label, range: from === null ? null : `${from}-${i ? all[i - 1][0] - 1 : 100}`, has: (m) => { const u = usefulness(m); return from === null ? u === null : u !== null && u >= from && (!i || u < all[i - 1][0]); } }));
/** Schema errors without the ones about usefulness: it may still be missing, so check.mjs judges it itself. */
export const exceptUsefulness = (errors) => errors.filter((e) => !/\busefulness\b/.test(e));

const dirs = (p) => (existsSync(p) ? readdirSync(p, { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith('.')).map((d) => d.name).sort() : []);

/** Every component folder, parsed. Broken JSON is reported in `errors`, never thrown: others may be mid-edit. */
export function listComponents() {
  const base = path.join(ROOT, 'components');
  const out = [];
  for (const form of dirs(base)) {
    for (const id of dirs(path.join(base, form))) {
      const dir = `components/${form}/${id}`;
      const entry = { id, form, dir, errors: [], meta: null, review: null };
      for (const [key, name] of [['meta', 'component.json'], ['review', 'review.json']]) {
        const file = path.join(ROOT, dir, name);
        if (!existsSync(file)) continue;
        try { entry[key] = JSON.parse(readFileSync(file, 'utf8')); } catch (err) { entry.errors.push(`${name}: not valid JSON (${err.message})`); }
      }
      entry.hasDemo = existsSync(path.join(ROOT, dir, 'index.html'));
      entry.hasPreview = existsSync(path.join(ROOT, dir, 'preview.jpg'));
      out.push(entry);
    }
  }
  return out;
}

/** Resolve ids (or paths) from argv. No ids means everything. Exits with a helpful message on a typo. */
export function pick(ids) {
  const all = listComponents();
  if (!ids.length) return all;
  return ids.flatMap((raw) => {
    const id = path.basename(raw.replace(/\/(index\.html|component\.json)?$/, ''));
    const found = all.filter((c) => c.id === id);
    if (!found.length) {
      const near = all.filter((c) => id.split('-').some((part) => part.length > 2 && c.id.includes(part))).slice(0, 6).map((c) => c.id);
      console.error(`No component "${id}".${near.length ? ` Close: ${near.join(', ')}` : ''}`);
      process.exit(2);
    }
    return found;
  });
}

export const viewportOf = (c) => {
  if (c.kind === 'web') return { width: 1280, height: 800 };
  const v = c.meta?.viewport ?? devices[c.form]?.viewport ?? { w: 800, h: 600 };
  return { width: v.w, height: v.h };
};

export function demoUrl(base, c, { theme, preview, state } = {}) {
  const q = new URLSearchParams();
  if (theme) q.set('theme', theme);
  if (preview) q.set('preview', '1');
  if (state) q.set('state', state);
  return `${base}/${c.file ?? `${c.dir}/index.html`}${q.size ? `?${q}` : ''}`;
}

/** Write via rename so parallel readers never see half a file. */
export function writeAtomic(rel, data) {
  const file = path.resolve(ROOT, rel);
  mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.tmp`;
  writeFileSync(tmp, data);
  renameSync(tmp, file);
}

/** Minimal argv parser: flags listed in `bools` take no value, all other --flags take one. */
export function parseArgs(argv, bools = []) {
  const opts = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const m = /^--([^=]+)(?:=(.*))?$/s.exec(argv[i]);
    if (!m) { opts._.push(argv[i]); continue; }
    if (bools.includes(m[1])) opts[m[1]] = true;
    else {
      const value = m[2] ?? argv[++i];
      if (value === undefined) { console.error(`--${m[1]} needs a value`); process.exit(2); }
      opts[m[1]] = value;
    }
  }
  return opts;
}

export function rejectUnknown(opts, known) {
  const bad = Object.keys(opts).filter((k) => k !== '_' && !known.includes(k));
  if (bad.length) { console.error(`Unknown option: ${bad.map((b) => `--${b}`).join(', ')}. Known: ${known.map((k) => `--${k}`).join(' ')}`); process.exit(2); }
}
