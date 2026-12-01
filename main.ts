// One-Line Language Roast — make.fun bounty entry.
//
// The entry is a single line of at most 160 characters that roasts one
// programming language of the author's choice. This program writes that
// line to /output/entry.txt, where a sealed scorer checks it is 1-160
// characters of UTF-8 text and a judge model compares it pairwise against
// the other entries, weighing the laugh first, then freshness, then how
// true the jab is to the language people actually write.
//
// The line itself: JavaScript, where adding two empty arrays gives you an
// empty string — a real quirk of the language, and the least confusing
// part of the whole thing.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The roast. One line, no trailing newline in the file.
const ROAST =
  "JavaScript: the only language where adding two empty arrays gives you an empty string, and that's the least confusing part.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters,
// not only white space. Only a valid entry goes before the judge; an
// invalid one is listed with 0 and no rate, and takes no prize. Refuse to
// write anything that would fail the gate instead of shipping it.
// A second guard: the roast is one line, so it must hold no newline — a
// roast that wraps loses the punchline before it lands.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`Roast must be 1-160 characters, got ${chars}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Roast must not be only white space.");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Roast must be a single line with no newline.");
  }
}

// The grader runs this in a sandbox where /output exists. MAKEFUN_OUTPUT
// only exists so the entry can be tested locally without that sandbox.
const OUTPUT_PATH = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function main(): void {
  validate(ROAST);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ROAST, "utf8");
  console.log(`Wrote ${[...ROAST].length} characters to ${OUTPUT_PATH}`);
}

main();
