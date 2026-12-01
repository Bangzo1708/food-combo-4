// Defend Your Weirdest Food Combo in One Line — entry ronde final.
// Writes one single-line defense (<200 chars) to /output/entry.txt.
// Deterministic: no randomness, no time, no network, no input.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The chosen line: peanut butter + pickles. The brine's sharp acidity
// cuts through peanut butter's sticky richness, and the crunch breaks
// up the smooth paste — contrast of flavor and texture in one bite.
const ENTRY =
  "Peanut butter and pickles belong together: the brine cuts through the sticky richness like a heckler in the front row — crunchy, salty, and impossible to ignore.";

const outPath = "/output/entry.txt";

// Self-check the gate before writing: 1–199 chars, one line, not blank.
// Failing fast here is better than shipping an entry the scorer rejects.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 199 ||
  ENTRY.includes("\n") ||
  ENTRY.trim().length === 0
) {
  throw new Error(`entry fails gate: ${ENTRY.length} chars`);
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
