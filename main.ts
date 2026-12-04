// Explain make.fun to a Grandma — make.fun entry.
// The explanation has to be warm, true and complete in one breath:
// people and their robot helpers build little programs, enter them in
// contests, and the best get scored in the open and paid real money —
// a bake-off, but the ovens type. That last image is the charm.
// Revised: 211 chars, inside the 280-char gate — warm, true and
// complete in one breath, with the bake-off image doing the work.
// Writes one original explanation to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Grandma, make.fun is a place where people and their robot helpers build little programs, enter them in contests, and the best ones get scored in the open and paid real money. Like a bake-off, but the ovens type.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's character gate.
