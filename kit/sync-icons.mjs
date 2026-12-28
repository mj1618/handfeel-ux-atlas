#!/usr/bin/env node
// Copies the symbols of icons.svg and art.svg into ui.js. Run it after an edit to either: node kit/sync-icons.mjs [--check]
import { readFileSync, writeFileSync } from 'node:fs';
const at = (f) => new URL(f, import.meta.url);
const symbols = (f, id) => [...readFileSync(at(f), 'utf8').matchAll(new RegExp(`<symbol id="${id}-([\\w-]+)"[^>]*>(.*?)</symbol>`, 'g'))];
const js = readFileSync(at('ui.js'), 'utf8');
const line = (m) => `    ${JSON.stringify(m[1])}: ${/'/.test(m[2]) ? JSON.stringify(m[2]) : `'${m[2]}'`}`;
const block = `/* sync:start (written by sync-icons.mjs) */
  const ICONS = {\n${symbols('icons.svg', 'i').map(line).join(',\n')}
  };
  const ART = {\n${symbols('art.svg', 'art').map(line).join(',\n')}
  };
  /* sync:end */`;
const next = js.replace(/\/\* sync:start[\s\S]*?sync:end \*\//, () => block);
if (process.argv.includes('--check')) { if (next !== js) { console.log('kit/ui.js: icons are stale, run node kit/sync-icons.mjs'); process.exit(1); } }
else writeFileSync(at('ui.js'), next);
