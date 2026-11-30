// One-Line Language Roast — make.fun bounty entry.
// The program writes a single roast line (at most 160 characters)
// to /output/entry.txt. The roast targets JavaScript's `this`:
// its meaning changes with the call site, which every JavaScript
// developer has been bitten by at least once.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "In JavaScript, `this` means something different depending on who called it, like a pronoun with commitment issues.";

// The gate only accepts 1-160 characters of non-whitespace UTF-8 text.
// Refuse to write an entry that could never pass it, instead of
// silently producing an invalid file for the judge to discard.
if (ROAST.length < 1 || ROAST.length > 160 || ROAST.trim().length === 0) {
  console.error(`entry is ${ROAST.length} characters; must be 1-160, non-blank`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ROAST, "utf8");

console.log(`wrote ${ROAST.length}-character entry to ${join(outDir, "entry.txt")}`);

// A second guard, after the write: read the file back and confirm it
// still holds exactly the roast line, so a truncated or mangled write
// fails loudly here instead of reaching the judge as a broken entry.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ROAST) {
  console.error("entry.txt does not match the roast line");
  process.exit(1);
}
