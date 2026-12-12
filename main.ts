import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I didn't quit; with 43 devices on my 2.4GHz band and the microwave screaming on channel 6, my blinking orange light entered witness protection.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, line, "utf8");
