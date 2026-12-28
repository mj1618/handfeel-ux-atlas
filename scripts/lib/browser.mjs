import { startServer } from './server.mjs';

/** Starts a private server and browser, runs fn, always cleans up. */
export async function withBrowser(fn, { engine = 'chromium' } = {}) {
  let playwright;
  try { playwright = await import('playwright'); } catch {
    console.error('Playwright is missing. Run: npm install && npx playwright install chromium');
    process.exit(2);
  }
  if (!playwright[engine]?.launch) { console.error(`Unknown engine "${engine}". Use chromium, webkit or firefox.`); process.exit(2); }
  const server = await startServer();
  let browser;
  try {
    for (let attempt = 1; !browser; attempt++) {
      try { browser = await playwright[engine].launch({ timeout: 60_000 }); } catch (err) {
        if (attempt === 3 || /Executable doesn't exist/.test(err.message)) throw err;
        await new Promise((r) => setTimeout(r, 1000 * attempt)); // many agents launching at once
      }
    }
    return await fn({ browser, base: server.url });
  } finally {
    await browser?.close().catch(() => {});
    await server.close();
  }
}

/** Collects what a demo must not do: log errors, throw, or fetch anything but itself and the kit. */
export async function watchPage(page, base, dir) {
  const log = { errors: [], requests: [] };
  page.on('console', (m) => { if (m.type() === 'error' && !/favicon\.ico/.test(m.location().url)) log.errors.push(m.text()); });
  page.on('pageerror', (e) => log.errors.push(String(e.message ?? e)));
  await page.route((url) => !url.href.startsWith(`${base}/`) && /^(https?|wss?):$/.test(url.protocol), (route) => {
    log.requests.push(route.request().url());
    return route.abort();
  });
  page.on('request', (r) => {
    const u = r.url();
    if (!u.startsWith(`${base}/`)) return;
    const p = new URL(u).pathname.slice(1);
    if (!p.startsWith('kit/') && !p.startsWith(`${dir}/`) && p !== 'favicon.ico' && !p.startsWith('__')) log.requests.push(p);
  });
  return log;
}

/** Runs jobs a few at a time and keeps results in order. HF_JOBS overrides the default. */
export async function pool(items, worker, size = Number(process.env.HF_JOBS) || 4) {
  const out = new Array(items.length);
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(size, items.length) }, async () => {
    while (next < items.length) { const i = next++; out[i] = await worker(items[i], i); }
  }));
  return out;
}
