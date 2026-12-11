import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence error message for the everyday disaster of lost keys.
// Gate: 1-180 chars, one sentence, at most 25 words, realistic error code.
const entry =
  'ERR_KEYS_404: Your keys are in the jacket pocket you checked twice, the one you swore was "definitely empty."';

if (entry.length < 1 || entry.length > 180) {
  throw new Error(`entry is ${entry.length} chars, outside the 1-180 gate`);
}
if (entry.split(/\s+/).length > 25) {
  throw new Error("entry is more than 25 words");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`${entry.length} chars, ${entry.split(/\s+/).length} words: ${entry}`);
