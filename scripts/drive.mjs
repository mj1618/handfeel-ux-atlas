#!/usr/bin/env node
// Drives a demo with real input events and records what happened. Full guide: scripts/README.md
import { spawn } from 'node:child_process';
import { closeSync, mkdirSync, openSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs, rejectUnknown } from './lib/components.mjs';
import { pickOne } from './lib/web.mjs';
import { withBrowser } from './lib/browser.mjs';
import { FIELDS } from './lib/steps.mjs';
import { openRecorder, verdict } from './lib/recorder.mjs';
import { callSession, followStream, hostSession, isRunning, parseSteps } from './lib/live.mjs';

const HELP = `Usage: node scripts/drive.mjs <id | type/variant> <steps.json | '[...]' | -> --out <dir>
  --theme key  --touch  --engine chromium|webkit|firefox  --preview  --reduced-motion  --size 390x844  --settle 400
  --state error   open a web variant in one of its listed states
  --strict     exit 1 when a step could not be done

Keep one page open and decide step by step:
  node scripts/drive.mjs <id> --live --out <dir> [--session name] [--idle 5]     opens it and returns; closes after 5 idle minutes
  node scripts/drive.mjs --send <session or dir> '{"do":"key","key":"ArrowUp"}'  runs a step (or a list), prints the result
  node scripts/drive.mjs --stop <session or dir>
  node scripts/drive.mjs <id> --live - --out <dir>                               one JSON step per line on stdin

Steps: [{ "do": "tap", "role": "button", "name": "Save" }, { "do": "drag", "selector": "#knob", "by": [0, -80], "burst": 6 }]
Actions: ${Object.keys(FIELDS).join(' ')}
Guide with examples: scripts/README.md`;

const opts = parseArgs(process.argv.slice(2), ['touch', 'preview', 'reduced-motion', 'help', 'strict', 'live']);
rejectUnknown(opts, ['out', 'theme', 'state', 'touch', 'engine', 'preview', 'reduced-motion', 'size', 'settle', 'help', 'strict', 'live', 'session', 'idle', 'send', 'stop']);
const die = (msg) => { console.error(msg); process.exit(2); };
if (opts.help) { console.log(HELP); process.exit(0); }
/** The summary goes to stderr, so stdout stays plain JSON. */
const conclude = (entries) => {
  console.error(verdict(entries));
  if (opts.strict && entries.some((e) => e.ok === false)) process.exitCode = 1;
};
const readSteps = (raw) => {
  try { return parseSteps(raw === '-' ? readFileSync(0, 'utf8') : /^\s*[[{]/.test(raw) ? raw : readFileSync(raw, 'utf8')); } catch (err) { return die(/^(Could not|Step)/.test(err.message) ? err.message : `Could not read steps: ${err.message}`); }
};

if (opts.stop) {
  await callSession(opts.stop, { stop: true }).catch((err) => die(err.message));
  console.log(`stopped ${opts.stop}`);
} else if (opts.send) {
  if (!opts._.length) die('--send <session> needs a step, for example \'{"do":"shot"}\'');
  const entries = await callSession(opts.send, { steps: readSteps(opts._[0]) }, (e) => process.stdout.write(`${JSON.stringify(e)}\n`)).catch((err) => die(err.message));
  conclude(entries);
} else if (opts._.length < (opts.live ? 1 : 2)) {
  console.log(HELP);
  process.exitCode = 2;
} else {
  if (!opts.out) die('--out <dir> is required (use a scratch directory, not the repo)');
  const c = pickOne(opts._[0]);
  const idleMinutes = Number(opts.idle ?? 5);
  if (!(idleMinutes > 0 && idleMinutes <= 60)) die('--idle takes minutes, up to 60');
  const engine = opts.engine ?? 'chromium';
  if (!opts.live) {
    const steps = readSteps(opts._[1]);
    const { text, entries } = await withBrowser(async (env) => {
      const recorder = await openRecorder(env, c, opts);
      for (const s of steps) await recorder.run(s);
      return { text: recorder.report(), entries: recorder.entries };
    }, { engine });
    process.stdout.write(text);
    conclude(entries);
  } else if (opts._[1] === '-') {
    const entries = await withBrowser(async (env) => {
      const recorder = await openRecorder(env, c, opts);
      await followStream(recorder, process.stdin, idleMinutes);
      return recorder.entries;
    }, { engine });
    conclude(entries);
  } else if (opts._.length > 1) {
    die('--live takes no steps on the command line. Send them with --send, or use "-" to read them from stdin');
  } else if (process.env.HF_LIVE_HOST) {
    // The background half: started below, tells its parent when the page is ready, then lives until it is idle or stopped.
    const tell = (msg) => { if (process.connected) process.send(msg, () => process.connected && process.disconnect()); };
    const early = () => process.exit(1);
    process.once('disconnect', early);
    try {
      await withBrowser(async (env) => {
        const recorder = await openRecorder(env, c, opts);
        recorder.report();
        await hostSession(recorder, { name: opts.session, id: c.id, idleMinutes, onReady: (session) => { process.off('disconnect', early); tell({ session, entry: recorder.entries[0] }); } });
      }, { engine });
      process.exit(0);
    } catch (err) { console.error(err); process.off('disconnect', early); tell({ error: err.message.split('\n')[0] }); process.exitCode = 1; }
  } else {
    const name = (opts.session ?? `${c.id.replace('/', '-')}-${process.pid.toString(36)}`).replace(/[^\w.-]/g, '_');
    if (await isRunning(name)) die(`A session called "${name}" is already running. Stop it, or choose another --session name`);
    const out = path.resolve(opts.out);
    mkdirSync(out, { recursive: true });
    const log = openSync(path.join(out, 'session.log'), 'w');
    const self = fileURLToPath(import.meta.url);
    const child = spawn(process.execPath, [self, ...process.argv.slice(2), `--session=${name}`], { detached: true, stdio: ['ignore', log, log, 'ipc'], env: { ...process.env, HF_LIVE_HOST: '1' } });
    closeSync(log);
    const answer = await new Promise((resolve) => { child.once('message', resolve); child.once('error', (e) => resolve({ error: e.message })); child.once('exit', (code) => resolve({ error: `the session ended at once (exit ${code}), see ${path.join(out, 'session.log')}` })); });
    if (answer.error) die(`Could not open a live session: ${answer.error}`);
    child.unref();
    const { session, entry } = answer;
    console.log(JSON.stringify({ session: session.name, id: c.id, out, closesAfterIdleMinutes: idleMinutes, send: `node scripts/drive.mjs --send ${session.name} '{"do":"shot"}'`, start: entry }));
    process.exit(0);
  }
}
