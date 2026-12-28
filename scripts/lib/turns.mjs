import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

/* Many agents test at once. Without a limit each starts its own browsers and all of them get slow, which also spoils
   measurements. So the scripts take turns: a limited number of them may hold browsers at the same time on one machine. */

const DIR = path.join(os.tmpdir(), `handfeel-ui-library-turns-${os.userInfo().uid ?? 0}`);
const cores = os.availableParallelism?.() ?? os.cpus().length;
const LIMIT = Number(process.env.HF_BROWSERS) || Math.max(3, cores);
// other work on this machine counts too: when it is overloaded, half as many start and they wait longer
const busy = () => os.loadavg()[0] > cores * 1.5; // always 0 on Windows, so never busy there
const limit = () => (busy() ? Math.max(2, Math.ceil(LIMIT / 2)) : LIMIT);
const WAIT = 60_000;  // then go ahead anyway: slow is better than stuck
const HELD = 120_000; // nobody blocks the others for longer
const alive = (pid) => { try { process.kill(pid, 0); return true; } catch (err) { return err.code === 'EPERM'; } };

let mine = null;
/** Gives the turn back early. A live session does this once it is open: it is idle most of the time. */
export const give = () => { if (mine) { try { if (fs.readFileSync(mine, 'utf8') === String(process.pid)) fs.unlinkSync(mine); } catch { /* gone */ } mine = null; } };

/** Waits for a turn. Call the returned function when the browsers are closed. One turn per process, however many browsers. */
export async function takeTurn() {
  if (mine) return () => {};
  // the browsers started from here inherit this: whatever the person at this machine does goes first
  if (!process.env.CI) try { os.setPriority(10); } catch { /* not allowed here */ }
  try { fs.mkdirSync(DIR, { recursive: true }); } catch { return () => {}; }
  const until = Date.now() + (busy() ? WAIT * 1.5 : WAIT);
  do {
    for (let n = 0, max = limit(); n < max; n++) {
      const file = path.join(DIR, `turn-${n}`);
      try {
        fs.writeFileSync(file, String(process.pid), { flag: 'wx' });
        mine = file;
        process.once('exit', give);
        return give;
      } catch (err) {
        if (err.code !== 'EEXIST') return () => {};
        try {
          const pid = Number(fs.readFileSync(file, 'utf8'));
          if ((pid && !alive(pid)) || Date.now() - fs.statSync(file).mtimeMs > HELD) { fs.unlinkSync(file); n--; }
        } catch { /* somebody else was quicker */ }
      }
    }
    // when a hundred scripts wait, looking often costs more than it gains
    await new Promise((r) => setTimeout(r, (busy() ? 600 : 120) + Math.random() * (busy() ? 600 : 180)));
  } while (Date.now() < until);
  return () => {};
}
