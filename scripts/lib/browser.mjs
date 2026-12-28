import os from 'node:os';
import { startServer } from './server.mjs';
import { takeTurn } from './turns.mjs';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function loadEngine(engine) {
  let playwright;
  try { playwright = await import('playwright'); } catch {
    console.error('Playwright is missing. Run: npm install && npx playwright install chromium');
    process.exit(2);
  }
  if (!playwright[engine]?.launch) { console.error(`Unknown engine "${engine}". Use chromium, webkit or firefox.`); process.exit(2); }
  return playwright[engine];
}

async function launch(type) {
  for (let attempt = 1; ; attempt++) {
    try { return await type.launch({ timeout: 60_000 }); } catch (err) {
      if (attempt === 3 || /Executable doesn't exist/.test(err.message)) throw err;
      await sleep(1000 * attempt); // many agents launching at once
    }
  }
}

/** Starts a private server and browser, runs fn, always cleans up. */
export async function withBrowser(fn, { engine = 'chromium' } = {}) {
  const give = await takeTurn(); // before loading anything, so that waiting costs little memory
  const type = await loadEngine(engine);
  const server = await startServer();
  let browser;
  try {
    browser = await launch(type);
    return await fn({ browser, base: server.url });
  } finally {
    await browser?.close().catch(() => {});
    await server.close();
    give();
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

/* ---- many pages at once ---- */

/** Pages open at once: --jobs, then HF_JOBS, then two per CPU core (4 to 24, a page mostly waits), half that on an overloaded machine. */
export function jobCount(flag) {
  const asked = flag ?? process.env.HF_JOBS;
  if (asked) {
    const n = Number(asked);
    if (Number.isInteger(n) && n > 0) return n;
    console.error(`--jobs and HF_JOBS need a whole number above 0, got "${asked}"`);
    process.exit(2);
  }
  const cores = os.availableParallelism?.() ?? os.cpus().length;
  return Math.max(4, Math.min(24, cores * 2) / (os.loadavg()[0] > cores ? 2 : 1));
}

/** "2/4" is the second of four parts. Every item is in exactly one part, and slow neighbours are spread out. */
export function shard(items, spec) {
  if (spec === undefined) return items;
  const [, i, n] = (/^(\d+)\/(\d+)$/.exec(spec) ?? []).map(Number);
  if (!(i >= 1 && i <= n)) { console.error(`--shard needs i/n with i from 1 to n, for example 2/4. Got "${spec}"`); process.exit(2); }
  return items.filter((_, k) => k % n === i - 1);
}

/** The machine let us down, not the demo. */
export class InfraError extends Error {}
const INFRA = /crash|has been closed|browser (was |has )?disconnected|Target closed|Timeout [\d.]+ ?m?s exceeded|Protocol error.*(closed|detached)|net::ERR_(CONNECTION_|NETWORK_|TIMED_OUT|EMPTY_RESPONSE|INSUFFICIENT_RESOURCES)|ECONNRE(SET|FUSED)/i;
const isInfra = (err) => err instanceof InfraError || INFRA.test(err?.message ?? '');
/** Throws if the console shows that our own server or the browser gave out while the page loaded. */
export function assertLoaded(log) {
  const lost = log.errors.find((e) => /net::ERR_(CONNECTION_|NETWORK_|TIMED_OUT|EMPTY_RESPONSE|INSUFFICIENT_RESOURCES)/.test(e));
  if (lost) throw new InfraError(lost);
}

const PAGES_PER_BROWSER = 6, MAX_BROWSERS = 4;

/**
 * Runs worker(item, tools) for every item, `jobs` at a time, on a few shared browsers. Every job opens its own context
 * with tools.open(contextOptions), so nothing carries over between jobs. Returns [{ value } | { error }] in item order.
 *
 * A job is repeated once, after all others and with twice the time, but only when the page or browser crashed or ran out
 * of time. What a worker returns or throws for any other reason is final.
 */
export async function runJobs(items, worker, { jobs = jobCount(), timeout = 45_000, onDone = () => {} } = {}) {
  if (!items.length) return [];
  const give = await takeTurn();
  const type = await loadEngine('chromium');
  const server = await startServer();
  const slots = Array.from({ length: Math.min(MAX_BROWSERS, Math.ceil(Math.min(jobs, items.length) / PAGES_PER_BROWSER)) }, () => ({ busy: 0, browser: null }));
  const launched = [];
  const lease = async () => {
    const slot = slots.reduce((a, b) => (b.busy < a.busy ? b : a));
    slot.busy++;
    try {
      const had = slot.browser;
      // Somebody else may have replaced a dead browser while we were looking at it.
      if (had && !(await had.catch(() => null))?.isConnected() && slot.browser === had) slot.browser = null;
      if (!slot.browser) launched.push(slot.browser = launch(type));
      return { slot, browser: await slot.browser };
    } catch (err) { slot.busy--; throw err; }
  };

  async function attempt(item, limit) {
    const { slot, browser } = await lease();
    const contexts = [];
    let bell, tools, over = false;
    const trouble = new Promise((_, reject) => {
      bell = setTimeout(() => reject(new InfraError(`no result after ${limit / 1000} s: the page hangs or the machine is overloaded`)), limit);
      const open = async (options) => {
        const context = await browser.newContext(options);
        if (over) { context.close().catch(() => {}); throw new InfraError('too late'); }
        contexts.push(context);
        context.setDefaultTimeout(limit);
        context.on('page', (p) => p.on('crash', () => reject(new InfraError('page crashed'))));
        return context;
      };
      tools = { base: server.url, open, timeout: limit };
    });
    trouble.catch(() => {});
    const work = worker(item, tools);
    work.catch(() => {}); // it may still fail after the bell
    try { return await Promise.race([work, trouble]); } finally {
      over = true;
      clearTimeout(bell);
      // A page stuck in a loop may never close by itself. Its browser is closed at the end in any case.
      await Promise.race([Promise.all(contexts.map((c) => c.close().catch(() => {}))), new Promise((r) => setTimeout(r, 5000).unref())]);
      slot.busy--;
    }
  }
  try {
    const again = [];
    const out = await pool(items, async (item, i) => {
      try { const value = await attempt(item, timeout); onDone(i, { value }); return { value }; } catch (err) {
        if (isInfra(err)) { again.push(i); return null; }
        onDone(i, { error: err });
        return { error: err };
      }
    }, jobs);
    await pool(again.sort((a, b) => a - b), async (i) => {
      try { out[i] = { value: await attempt(items[i], timeout * 2) }; } catch (err) { out[i] = { error: err }; }
      out[i].retried = true;
      onDone(i, out[i]);
    }, Math.min(2, jobs));
    return out;
  } finally {
    await Promise.all(launched.map(async (b) => (await b.catch(() => null))?.close().catch(() => {})));
    await server.close();
    give();
  }
}
