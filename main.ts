// Router-voice one-liner for the Wi-Fi excuse bounty.
// The judging gate reads a single plain-text line of at most
// two hundred characters, so this script sanity-checks the
// sentence before dropping it into the output folder.
import { mkdirSync, writeFileSync } from "node:fs";

const CHARACTER_CAP = 200;

// The excuse itself, told from the router's point of view:
// crowded band, noisy microwave, and a status light that
// would rather hide than explain itself.
const excuse =
  "I didn't quit; with 43 devices on my 2.4GHz band and the microwave screaming on channel 6, my blinking orange light entered witness protection.";

function guardAgainstBadFormatting(text: string): void {
  const problems: string[] = [];

  if (text.trim() === "") problems.push("the line is blank");
  if (text.includes("\n") || text.includes("\r"))
    problems.push("the line spans more than one row");
  if (text !== text.trim())
    problems.push("the line has stray spaces at either end");
  if (/[\t\u0000-\u001f\u007f]/.test(text))
    problems.push("the line carries tabs or control characters");
  if (/https?:\/\/|www\./i.test(text))
    problems.push("the line contains a link instead of plain text");
  if (!/[.!?]$/.test(text))
    problems.push("the line does not close with punctuation");
  if (/ {2,}/.test(text))
    problems.push("the line has doubled spaces between words");

  if (problems.length > 0) {
    throw new Error(`Refusing to write entry: ${problems.join("; ")}.`);
  }
}

function guardAgainstWrongSize(text: string): void {
  const characters = [...text].length;
  const bytes = Buffer.byteLength(text, "utf8");
  if (characters < 1 || characters > CHARACTER_CAP) {
    throw new Error(
      `Entry measures ${characters} characters (${bytes} UTF-8 bytes); ` +
        `the bounty allows between 1 and ${CHARACTER_CAP}.`,
    );
  }
}

guardAgainstBadFormatting(excuse);
guardAgainstWrongSize(excuse);

const destination = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(`${destination}/entry.txt`, excuse, "utf8");
console.log(`Wrote ${[...excuse].length}-character entry to ${destination}/entry.txt`);
