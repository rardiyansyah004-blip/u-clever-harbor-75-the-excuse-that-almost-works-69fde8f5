// The Excuse That Almost Works — entry program (sharpened).
// The single line a gamer texts the boss to get out of work during GTA 6
// launch week. It has to read like something a real person would send in
// a hurry — an excuse a tired manager would almost believe. This revision
// drops the zany pile-up for the plainest believable angle: a specific
// train, a specific stall, a worker still trying to log in.
// Gate: 1-140 chars and at most 20 words (20 words here).
// makefun anchor e6f8887eb550724d3cceef0c99b0c66ed1760bf7 round 34272781

import { writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Caught the 6:40 train. It stalled between stations for an hour. Still on the platform, logging in when it moves.";

const line = EXCUSE.trim();
const words = line.split(/\s+/).length;
if (line.length < 1 || line.length > 140 || words > 20) {
  throw new Error(`excuse must be 1-140 chars and <=20 words, got ${line.length} chars / ${words} words`);
}
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line, "utf8");
console.log(`excuse sent: ${line.length} chars, ${words} words`);
