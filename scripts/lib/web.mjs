// Reading web/: the main kit. docs/webkit-spec.md is the contract. Also resolves the addresses every script accepts.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { ROOT, readJson, listComponents } from './components.mjs';

/** { sections, groups, apps, widths }, in the order of the site. */
export const webkit = { sections: [], groups: [], apps: [], widths: [], ...(existsSync(path.join(ROOT, 'schema/webkit.json')) ? readJson('schema/webkit.json') : {}) };

const list = (p, want) => (existsSync(p) ? readdirSync(p, { withFileTypes: true }).filter((d) => d[want]() && !d.name.startsWith('.')).map((d) => d.name).sort() : []);

/**
 * Every type folder, parsed, in site order. Like listComponents it never throws: problems are in `errors`.
 * `variants` has one item for everything that is listed in type.json or has a file: { listed, hasDemo } says which.
 */
export function listTypes() {
  const base = path.join(ROOT, 'web');
  const order = webkit.sections.map((s) => s.id);
  const place = (s) => (order.includes(s) ? order.indexOf(s) : order.length);
  const out = [];
  for (const section of list(base, 'isDirectory').sort((a, b) => place(a) - place(b))) {
    for (const id of list(path.join(base, section), 'isDirectory')) {
      const dir = `web/${section}/${id}`, abs = path.join(ROOT, dir);
      const type = { kind: 'type', id, section, dir, errors: [], meta: null, review: null };
      for (const [key, name] of [['meta', 'type.json'], ['review', 'review.json']]) {
        const file = path.join(abs, name);
        if (!existsSync(file)) continue;
        try { type[key] = JSON.parse(readFileSync(file, 'utf8')); } catch (err) { type.errors.push(`${name}: not valid JSON (${err.message})`); }
      }
      type.files = list(abs, 'isFile');
      type.previews = list(path.join(abs, 'previews'), 'isFile').filter((f) => f.endsWith('.jpg')).map((f) => f.slice(0, -4));
      const listed = (Array.isArray(type.meta?.variants) ? type.meta.variants : []).filter((v) => typeof v?.id === 'string');
      const html = type.files.filter((f) => f.endsWith('.html')).map((f) => f.slice(0, -5));
      type.variants = [...new Set([...listed.map((v) => v.id), ...html])].map((v) => ({
        kind: 'web', id: `${id}/${v}`, variant: v, type, dir, file: `${dir}/${v}.html`, preview: `${dir}/previews/${v}.jpg`,
        meta: listed.find((m) => m.id === v) ?? null, listed: listed.some((m) => m.id === v), hasDemo: html.includes(v), hasPreview: type.previews.includes(v),
        hasPhone: type.previews.includes(`${v}-phone`), phone: `${dir}/previews/${v}-phone.jpg`, review: type.review?.options?.[v] ?? null,
      }));
      out.push(type);
    }
  }
  return out;
}

/**
 * Resolves addresses: a component id, a type id (all its variants) or <type>/<variant>. Paths to them work too.
 * No address means everything, the web kit first. Exits with a helpful message on a typo.
 */
export function pick(addresses) {
  const types = listTypes(), components = listComponents();
  if (!addresses.length) return [...types.flatMap((t) => t.variants), ...components];
  return addresses.flatMap((raw) => {
    const parts = raw.replace(/\/(index\.html|component\.json|type\.json)?$/, '').replace(/\.html$/, '').split('/').filter(Boolean);
    const last = parts.at(-1) ?? '', parent = types.find((t) => t.id === parts.at(-2));
    const variant = parent?.variants.find((v) => v.variant === last);
    if (variant) return [variant];
    const type = types.find((t) => t.id === last);
    if (type) {
      if (!type.variants.length) { console.error(`${type.dir} has no variants yet`); process.exit(2); }
      return type.variants;
    }
    const found = components.filter((c) => c.id === last);
    if (found.length) return found;
    if (parent) console.error(`${parent.id} has no variant "${last}". It has: ${parent.variants.map((v) => v.variant).join(', ') || 'none yet'}`);
    else {
      const near = [...types, ...components].filter((c) => last.split('-').some((part) => part.length > 2 && c.id.includes(part))).slice(0, 6).map((c) => c.id);
      console.error(`No component or type "${last}".${near.length ? ` Close: ${near.join(', ')}` : ''}`);
    }
    process.exit(2);
  });
}

/** For scripts that open one page. A type stands for its first variant, the plain default. */
export function pickOne(address) {
  const found = pick([address]);
  if (found.length > 1 && found[0].kind === 'web') console.error(`${found[0].type.id} has ${found.length} variants, using ${found[0].id}. Others: ${found.slice(1).map((v) => v.variant).join(', ')}`);
  return found[0];
}

/**
 * Looks up links between options. A ref is an option of the same type ("action-panel"), <type>/<option>, a type id,
 * <section>/<type>, or a component id. Returns { kind: 'web' | 'type' | 'component', id, item } or null.
 */
export function createRefs(types, components) {
  const byType = new Map(types.map((t) => [t.id, t])), byComponent = new Map(components.map((c) => [c.id, c]));
  return (ref, from) => {
    if (typeof ref !== 'string' || !ref) return null;
    const parts = ref.replace(/\.html$/, '').split('/').filter(Boolean), last = parts.at(-1), parent = byType.get(parts.at(-2));
    const option = (t) => t?.variants.find((v) => v.variant === last);
    const hit = option(parts.length > 1 ? parent : from);
    if (hit) return { kind: 'web', id: hit.id, item: hit };
    if (parent && parts.at(-3) !== 'web' && parts.at(-2) !== byType.get(last)?.section) return null; // the type exists, the option does not
    const type = byType.get(last);
    if (type) return { kind: 'type', id: type.id, item: type };
    const c = byComponent.get(last);
    return c ? { kind: 'component', id: c.id, item: c } : null;
  };
}
