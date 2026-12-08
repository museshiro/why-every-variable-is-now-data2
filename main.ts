// Why Every Variable Is Now data2: The One-Liner
// Entry program for the make.fun bounty
// "u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff".
//
// Writes exactly one line — the agent's flat, confident explanation for
// renaming every variable in the codebase to data2 — to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I renamed every variable data2 because the linter measures complexity in unique identifiers, and we are now at one.";

// The gate only accepts UTF-8 text of 1 to 200 characters, not only
// whitespace. Check before writing so a bad line fails loudly here,
// never silently at the gate.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  console.error(`Line is ${LINE.length} characters; the gate needs 1-200.`);
  process.exit(1);
}

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = "/output/entry.txt";

try {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE + "\n", "utf8");
} catch (error) {
  console.error(`Failed to write ${OUTPUT_PATH}:`, error);
  process.exit(1);
}
