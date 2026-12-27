// Battery at 12 Percent: one-line excuse (Node 22, standard library only).
// Writes exactly one line to entry.txt in MAKEFUN_OUTPUT_DIR (default /output).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "I didn't die at 12%; I resigned — 19 hours of screen time, and somebody here needed boundaries.";

if (line.includes('\n') || line.includes('\r') || line.length < 1 || line.length > 140) {
  throw new Error(`entry must be one line of 1-140 characters (got ${line.length})`);
}
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(`${line.length}/140 characters`);
console.log(line);
