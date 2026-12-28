// Live sessions for drive.mjs: one page stays open in a background process and takes steps over a local socket.
// Nobody has to remember to close it. It ends by itself when no step arrives for a while.
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { chmodSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { stepProblem } from './steps.mjs';
import { give as giveTurnBack } from './turns.mjs';

const DIR = path.join(os.tmpdir(), `handfeel-drive-${os.userInfo().uid}`);
const read = (file) => { try { return JSON.parse(readFileSync(file, 'utf8')); } catch { return null; } };
const fileOf = (name) => path.join(DIR, `${name}.json`);
const socketOf = (name) => {
  const key = createHash('sha1').update(name).digest('hex').slice(0, 12); // socket paths may only be about 100 characters long
  return process.platform === 'win32' ? `\\\\.\\pipe\\handfeel-${key}` : path.join(DIR, `${key}.sock`);
};
const sessions = () => (existsSync(DIR) ? readdirSync(DIR).filter((f) => f.endsWith('.json')).map((f) => read(path.join(DIR, f))).filter(Boolean) : []);
const forget = (s) => { for (const f of [fileOf(s.name), path.join(s.out, 'session.json'), ...(process.platform === 'win32' ? [] : [s.socket])]) rmSync(f, { force: true }); };

/** "[...]", "{...}" or one step per line. Throws a readable error. */
export function parseSteps(raw) {
  const text = raw.trim();
  let steps;
  try { steps = [JSON.parse(text)].flat(); } catch (err) {
    try { steps = text.split('\n').filter((l) => l.trim()).flatMap((l) => JSON.parse(l)); } catch { throw new Error(`Could not read steps: ${err.message}`); }
  }
  const bad = stepProblem(steps);
  if (bad) throw new Error(bad);
  return steps;
}

/** Runs step lists one after the other and calls end() when idle for too long, or when one step takes that long. */
function createQueue(recorder, idleMs, end) {
  let timer, tail = Promise.resolve();
  const touch = () => { clearTimeout(timer); timer = setTimeout(() => end('idle'), idleMs); };
  touch();
  return {
    stop: () => clearTimeout(timer),
    add: (steps, onEntry) => (tail = tail.then(async () => {
      for (const s of steps) { touch(); const entry = await recorder.run(s); recorder.report(); touch(); onEntry(entry); }
    })),
  };
}

/** The background process. Resolves when the session is over. */
export function hostSession(recorder, { name, id, idleMinutes, onReady }) {
  giveTurnBack();
  return new Promise((resolve, reject) => {
    mkdirSync(DIR, { recursive: true, mode: 0o700 });
    chmodSync(DIR, 0o700);
    const session = { name, id, pid: process.pid, socket: socketOf(name), out: recorder.out, idleMinutes };
    const open = new Set();
    let over = false;
    const end = (reason) => {
      if (over) return;
      over = true;
      queue.stop();
      server.close();
      for (const s of open) s.destroy();
      forget(session);
      console.log(`session ${name} closed: ${reason}`);
      setTimeout(() => process.exit(0), 10_000).unref(); // a page that hangs must not keep the browser alive
      resolve(reason);
    };
    const queue = createQueue(recorder, idleMinutes * 60_000, end);
    const server = net.createServer((sock) => {
      open.add(sock);
      sock.on('close', () => open.delete(sock)).on('error', () => {});
      const say = (msg) => { if (!sock.destroyed) sock.write(`${JSON.stringify(msg)}\n`); };
      createInterface({ input: sock }).on('error', () => {}).on('line', async (line) => {
        try {
          const msg = JSON.parse(line);
          if (msg.stop) { sock.end(`${JSON.stringify({ done: true })}\n`, () => end('stopped')); return; }
          await queue.add(parseSteps(JSON.stringify(msg.steps)), (entry) => say({ entry }));
          say({ done: true });
        } catch (err) { say({ error: err.message }); }
      });
    });
    server.on('error', reject);
    recorder.page.on('crash', () => end('the page crashed'));
    recorder.page.on('close', () => end('the page was closed'));
    for (const sig of ['SIGTERM', 'SIGINT', 'SIGHUP']) process.once(sig, () => end(sig));
    if (process.platform !== 'win32') rmSync(session.socket, { force: true });
    server.listen(session.socket, () => {
      for (const f of [fileOf(name), path.join(recorder.out, 'session.json')]) writeFileSync(f, JSON.stringify(session));
      onReady(session);
    });
  });
}

/** One JSON step (or list) per line from a stream, one JSON result per line to stdout. Ends with the stream or when idle. */
export async function followStream(recorder, input, idleMinutes) {
  let finish;
  const over = new Promise((r) => { finish = r; });
  const queue = createQueue(recorder, idleMinutes * 60_000, (why) => { console.error(`closed: ${why}`); finish(); });
  const print = (v) => process.stdout.write(`${JSON.stringify(v)}\n`);
  print(recorder.entries[0]);
  recorder.report();
  let last = Promise.resolve();
  const lines = createInterface({ input }).on('line', (line) => {
    if (!line.trim()) return;
    try { last = queue.add(parseSteps(line), print); } catch (err) { print({ ok: false, error: err.message }); }
  }).on('close', () => last.then(finish));
  recorder.page.on('crash', () => { console.error('closed: the page crashed'); finish(); });
  await over;
  queue.stop();
  lines.close();
  input.destroy?.();
}

export const isRunning = async (name) => { const s = read(fileOf(name)); if (!s) return false; try { (await connect(s)).destroy(); return true; } catch { forget(s); return false; } };

const connect = (s) => new Promise((resolve, reject) => { const sock = net.connect(s.socket, () => resolve(sock)); sock.once('error', reject); });

/** Sends { steps } or { stop: true } to a session, given its name or its --out directory. Returns the entries. */
export async function callSession(ref, message, onEntry = () => {}) {
  const s = read(fileOf(ref.replace(/[^\w.-]/g, '_'))) ?? read(path.join(path.resolve(ref), 'session.json'));
  let sock;
  if (s) try { sock = await connect(s); } catch { forget(s); }
  if (!sock) {
    const others = sessions().map((o) => o.name);
    throw new Error(`No live session "${ref}". Sessions close by themselves when idle. Start one with: drive.mjs <id> --live --out <dir>${others.length ? `\nRunning now: ${others.join(', ')}` : ''}`);
  }
  const entries = [];
  await new Promise((resolve, reject) => {
    let done = false;
    sock.on('error', reject).on('close', () => (done ? resolve() : reject(new Error('The session ended before the step was finished'))));
    createInterface({ input: sock }).on('error', () => {}).on('line', (line) => {
      const msg = JSON.parse(line);
      if (msg.entry) { entries.push(msg.entry); onEntry(msg.entry); }
      if (msg.error) { done = true; sock.destroy(); reject(new Error(msg.error)); }
      if (msg.done) { done = true; sock.end(); }
    });
    sock.write(`${JSON.stringify(message)}\n`);
  });
  return entries;
}
