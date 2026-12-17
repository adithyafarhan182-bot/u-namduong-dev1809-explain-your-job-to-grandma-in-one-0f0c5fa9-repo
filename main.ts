// Explain Your Job to Grandma in One Line — make.fun entry.
// One sentence, plain words, kitchen-table stakes: the job is content
// moderation, and the laugh is what grandma's recipe group is left
// to argue about once the rude notes are gone.

import { mkdirSync, writeFileSync } from "node:fs";

const line: string =
  "Grandma, I'm a content moderator: I delete the internet's rudest notes all day so your recipe group can argue only about raisins.";

const words: number = line.trim().split(/\s+/).length;
const chars: number = [...line].length;
const sentences: number = (line.match(/[.!?]+(?=\s|$)/g) ?? []).length;

if (chars < 1 || chars > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars}`);
}
if (words > 25) {
  throw new Error(`entry must be at most 25 words, got ${words}`);
}
if (sentences !== 1) {
  throw new Error(`entry must be one sentence, got ${sentences}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

console.log(line);
console.log(`chars=${chars} words=${words} sentences=${sentences}`);
console.log("wrote /output/entry.txt");
