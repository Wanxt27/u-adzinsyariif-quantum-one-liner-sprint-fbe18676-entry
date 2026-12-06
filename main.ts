// Quantum One-Liner Sprint — make.fun entry.
// Writes one line — something a quantum computer would say — to
// /output/entry.txt. The gate requires UTF-8 text of 1 to 280
// characters, not only white space, a single line. The text is fixed
// and deterministic: every run writes the same bytes.
// Node 22, stdlib only.
//
// v2: tighter and one twist sharper — "almost deciding" keeps the
// qubit mid-thought, the collapse now lands on a brand-new excuse
// every time, and the punchline turns the observation itself into
// the thing that makes the review worse.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "My qubit has spent three years 'almost deciding' — every time I measure it, it collapses into a brand-new excuse, and HR says observing it only makes the review worse.";

const outDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath: string = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Re-read and verify the gate before exiting: 1-280 characters,
// not only white space, exactly one line, and the file must match
// the line exactly, including every concrete part the judge weighs:
// the qubit that cannot commit, the measurement that collapses it,
// and the HR punchline landing on the last few words.
const back: string = readFileSync(outPath, "utf8");
if (back !== LINE) throw new Error("entry.txt differs from the entry line");
if (back.length < 1 || back.length > 280) {
  throw new Error(`entry.txt is ${back.length} characters, outside the 1-280 gate`);
}
if (back.trim().length === 0) throw new Error("entry.txt is only white space");
if (back.includes("\n")) throw new Error("entry.txt must be a single line");
const required: string[] = [
  "qubit", // the voice: a quantum computer talking about itself
  "almost deciding", // the setup: three years of not committing
  "measure", // the measurement that ruins everything
  "collapses into a brand-new excuse", // the turn: observation changes the answer
  "HR says observing it only makes the review worse", // the punchline, on the last few words
];
for (const part of required) {
  if (!back.includes(part)) throw new Error(`entry.txt is missing required part: ${part}`);
}
console.log(`wrote ${outPath}: ${back.length} characters, ${Buffer.byteLength(back, "utf8")} bytes`);
