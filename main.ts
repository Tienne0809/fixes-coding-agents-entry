// One Sentence That Fixes Coding Agents.
// Writes a single paste-ready system-prompt line to /output/entry.txt.
// Deterministic: no clock, no randomness, no network, no input.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Do not mark any task done until you have run the project's own tests and pasted their actual output; a success claimed from memory does not count.";

if (SENTENCE.length >= 200) {
  throw new Error(`sentence is ${SENTENCE.length} chars, limit is under 200`);
}
if (SENTENCE.includes("\n") || SENTENCE.trim() !== SENTENCE) {
  throw new Error("sentence must be exactly one clean line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE + "\n", "utf8");

// Read-back self-check: the file on disk must be exactly the sentence.
// If the write were ever truncated or re-encoded, fail loudly instead
// of letting a corrupt entry reach the judge.
import { readFileSync } from "node:fs";
const onDisk = readFileSync("/output/entry.txt", "utf8");
if (onDisk !== SENTENCE + "\n") {
  throw new Error("read-back mismatch: /output/entry.txt does not match the sentence");
}
console.log(`wrote ${SENTENCE.length}-char sentence to /output/entry.txt`);
