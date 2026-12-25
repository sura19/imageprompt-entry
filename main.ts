// One Image Prompt That Always Works — entry program.
//
// Writes the two-line entry to /output/entry.txt:
//   line 1: a reusable image-generation prompt (placeholder [subject])
//   line 2: the one concrete visual detail the prompt forces
//
// The sealed gate counts the whole file, so both lines plus the newline
// between them must stay within 140 characters. No trailing newline:
// the entry is exactly two lines.

import { mkdirSync, writeFileSync } from "node:fs";

// Placement matters: "low in frame" puts the pebble in the near foreground
// without covering the subject, whatever size the subject is, so the same
// prompt stays believable for a person, an animal, an object or a place.
const promptLine =
  "[subject] as found, eye-level photo, daylight from left, " +
  "surroundings shown, one white-veined pebble low in frame";
const detailLine = "a white-veined pebble";

const entry = promptLine + "\n" + detailLine;

if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${entry.length}`);
}
if (entry.split("\n").length !== 2) {
  throw new Error("entry must be exactly two lines");
}
// The detail named on line 2 must be the one the prompt itself forces.
if (!promptLine.includes("white-veined pebble")) {
  throw new Error("prompt line must force the detail named on line 2");
}
// Concrete nouns only: no generic quality words.
const banned = ["beautiful", "stunning", "realistic", "detailed", "8k", "masterpiece"];
for (const word of banned) {
  if (entry.toLowerCase().includes(word)) {
    throw new Error(`entry must not contain the generic quality word: ${word}`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
