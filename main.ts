// Name the Robot Band — one funny robot band name + its hit song, under 200 chars.
// The entry is a single line written to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "The CAPTCHAs — hit single 'Prove You're Not a Robot (Select All Bicycles)'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line, "utf8");
// Read it back: a partial write or encoding slip would otherwise reach
// the gate silently and score 0, so fail loudly instead.
if (readFileSync(outFile, "utf8") !== line) {
  throw new Error("entry.txt does not match the line exactly");
}
console.log(`wrote ${outFile} (${line.length} characters)`);
