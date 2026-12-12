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
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing whitespace");
  }
  if (/[\t\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("entry line must not contain tabs or control characters");
  }
  if (/https?:\/\/|www\./i.test(line)) {
    throw new Error("entry line must be plain text without links");
  }
  if (line.length > MAX_ENTRY_LENGTH) {
    throw new Error(
      `entry line is ${line.length} characters, over the ${MAX_ENTRY_LENGTH} limit`,
    );
  }
}

function assertUtf8LengthWithinLimit(line: string): void {
  const byteLength = Buffer.byteLength(line, "utf8");
  const charCount = [...line].length;
  if (charCount < 1 || charCount > MAX_ENTRY_LENGTH) {
    throw new Error(
      `entry line has ${charCount} characters (${byteLength} UTF-8 bytes), outside the 1-${MAX_ENTRY_LENGTH} range`,
    );
  }
  if (!/[.!?]$/.test(line)) {
    throw new Error("entry line should end with sentence punctuation");
  }
}

validateEntry(ENTRY_LINE);
assertUtf8LengthWithinLimit(ENTRY_LINE);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, ENTRY_LINE, "utf8");
