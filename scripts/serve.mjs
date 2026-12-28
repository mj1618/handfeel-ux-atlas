#!/usr/bin/env node
// Usage: node scripts/serve.mjs [port]     (default 4173; falls back to a free port when taken)
import { startServer } from './lib/server.mjs';
const port = Number(process.argv[2] ?? 4173);
const server = await startServer(port).catch((err) => {
  if (err.code !== 'EADDRINUSE') throw err;
  console.error(`Port ${port} is in use, picking another.`);
  return startServer(0);
});
console.log(`handfeel-ui-library is on ${server.url}/`);
