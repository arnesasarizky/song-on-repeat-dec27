import { mkdirSync, writeFileSync } from "node:fs";

const parts = [
  "\"Motion Sickness\" — Phoebe Bridgers: six weeks, 214 plays;",
  "I hit repeat at 2:47 on 'emotional motion sickness,'",
  "before the chord decays, left earbud dangling for my train stop.",
];
const line = parts.join(" ");

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry length ${line.length} outside 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
