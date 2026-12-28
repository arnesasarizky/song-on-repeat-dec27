// Motion Sickness, 214 plays — one line about the song on repeat.
// Writes the entry line to /output/entry.txt, falling back to ./entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line: string =
  "\"Motion Sickness\" — Phoebe Bridgers: six weeks, 214 plays; I hit repeat at 2:47 on 'emotional motion sickness,' before the chord decays, left earbud dangling for my train stop.";

// The competition asks for exactly one line of 1 to 200 characters.
function validateEntryLine(candidate: string): void {
  if (candidate.length < 1 || candidate.length > 200) {
    throw new Error(
      `entry line must be 1-200 characters, got ${candidate.length}`,
    );
  }
  if (candidate.includes("\n") || candidate.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
}

validateEntryLine(line);

const primary = "/output/entry.txt";
try {
  mkdirSync(dirname(primary), { recursive: true });
  writeFileSync(primary, line + "\n", "utf8");
} catch {
  writeFileSync("entry.txt", line + "\n", "utf8");
}

console.log(line);
