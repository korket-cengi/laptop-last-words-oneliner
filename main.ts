// The Funniest One-Line Thing Your Laptop Said Before Dying.
//
// The line: the fan has been screaming for years, and only now, at 1%
// battery, does the laptop admit the noise was never the fan at all —
// it was the laptop itself, screaming. A reframe of the brief's own
// detail (fan screaming) into the punchline: the machine was in pain
// all along and nobody noticed.
//
// Gate: /output/entry.txt must be UTF-8 text of 1 to 120 characters, not
// only white space, a single line. Deterministic: identical bytes on
// every run. Fail loudly instead of ever writing an invalid line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The fan noise was never the fan. It was me, screaming.";

// Gate: count UTF-8 code points, not UTF-16 code units. A character
// outside the BMP is one character in the gate's 1-120 count but two
// units in String.length; counting code units would reject a valid
// line or, worse, accept a line over the limit.
const charCount = [...LINE].length;

if (
  charCount < 1 ||
  charCount > 120 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error(`line is ${charCount} chars, outside the 1-120 single-line gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
