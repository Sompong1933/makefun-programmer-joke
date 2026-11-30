import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Entry for make.fun's "The One-Liner Room: Funniest Programmer Joke" bounty.
// The joke itself lives in entry.txt; this program validates it against
// the bounty gate (one line, 1-140 characters) and copies it to
// /output/entry.txt, where the judge reads it.
const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty line through as a "valid" 0-character entry, and
// reject anything over 140 characters before the judge ever sees it.
if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > 140) {
  throw new Error(`entry must be at most 140 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
console.log(`Joke validated: ${line.length} chars, single line.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`Wrote /output/entry.txt (${line.length} chars): ${line}`);
