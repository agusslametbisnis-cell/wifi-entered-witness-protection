import { mkdirSync, writeFileSync } from "node:fs";

// One-line entry, spoken by the router itself. The gate accepts
// 1-200 UTF-8 characters on a single line, so validate before writing
// rather than letting an over-long edit slip through unnoticed.
const MAX_ENTRY_LENGTH = 200;

const ENTRY_LINE =
  "I didn't quit; with 43 devices on my 2.4GHz band and the microwave screaming on channel 6, my blinking orange light entered witness protection.";

function validateEntry(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be empty or whitespace only");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry line must be a single line without newlines");
  }
  if (line.length > MAX_ENTRY_LENGTH) {
    throw new Error(
      `entry line is ${line.length} characters, over the ${MAX_ENTRY_LENGTH} limit`,
    );
  }
}

validateEntry(ENTRY_LINE);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, ENTRY_LINE, "utf8");
