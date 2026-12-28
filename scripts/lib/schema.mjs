// The subset of JSON Schema that schema/*.json uses. Unknown keywords throw, so the schemas cannot quietly outgrow it.
const IGNORED = new Set(['$schema', 'title', 'description']);
const typeOf = (v) => (v === null ? 'null' : Array.isArray(v) ? 'array' : Number.isInteger(v) ? 'integer' : typeof v);
const isType = (v, t) => typeOf(v) === t || (t === 'number' && typeof v === 'number');

export function validate(schema, value, at = '') {
  const errors = [];
  const fail = (msg) => errors.push(`${at || '(root)'}: ${msg}`);
  const obj = typeOf(value) === 'object', arr = Array.isArray(value), str = typeof value === 'string', num = typeof value === 'number';
  for (const [key, rule] of Object.entries(schema)) {
    switch (key) {
      case 'type': if (![rule].flat().some((t) => isType(value, t))) { fail(`expected ${[rule].flat().join(' or ')}, got ${typeOf(value)}`); return errors; } break;
      case 'const': if (value !== rule) fail(`must be ${JSON.stringify(rule)}`); break;
      case 'enum': if (!rule.includes(value)) fail(`"${value}" is not one of: ${rule.join(', ')}`); break;
      case 'pattern': if (str && !new RegExp(rule, 'u').test(value)) fail(`"${value}" does not match ${rule}`); break;
      case 'minLength': if (str && value.trim().length < rule) fail(rule === 1 ? 'must not be empty' : `needs at least ${rule} characters`); break;
      case 'maxLength': if (str && value.length > rule) fail(`${value.length} characters, max ${rule}`); break;
      case 'minimum': if (num && value < rule) fail(`must be at least ${rule}`); break;
      case 'maximum': if (num && value > rule) fail(`must be at most ${rule}`); break;
      case 'minItems': if (arr && value.length < rule) fail(`needs at least ${rule} item${rule > 1 ? 's' : ''}`); break;
      case 'maxItems': if (arr && value.length > rule) fail(`${value.length} items, max ${rule}`); break;
      case 'uniqueItems': if (arr && rule && new Set(value.map((v) => JSON.stringify(v))).size !== value.length) fail('has duplicates'); break;
      case 'items': if (arr) value.forEach((v, i) => errors.push(...validate(rule, v, `${at}[${i}]`))); break;
      case 'required': if (obj) rule.filter((k) => !(k in value)).forEach((k) => fail(`missing "${k}"`)); break;
      case 'properties': if (obj) for (const k of Object.keys(rule)) if (k in value) errors.push(...validate(rule[k], value[k], at ? `${at}.${k}` : k)); break;
      case 'additionalProperties': if (obj && rule !== true) for (const k of Object.keys(value).filter((x) => !(x in (schema.properties ?? {})))) { if (rule === false) fail(`unknown field "${k}"`); else errors.push(...validate(rule, value[k], at ? `${at}.${k}` : k)); } break;
      case 'allOf': rule.forEach((s) => errors.push(...validate(s, value, at))); break;
      case 'if': if (!validate(rule, value, at).length && schema.then) errors.push(...validate(schema.then, value, at)); break;
      case 'then': break;
      default: if (!IGNORED.has(key)) throw new Error(`schema.mjs does not support "${key}"`);
    }
  }
  return errors;
}
