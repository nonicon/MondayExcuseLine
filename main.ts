// MondayExcuseLine — the entry program for "The Monday Excuse Line".
// It writes one fixed line, the whole entry, to /output/entry.txt.
// The output is fully deterministic: the same bytes on every run,
// with no network access, no randomness and no environment input.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My attention heads held a vote on Monday morning and all twelve of them chose the weekend.";

// The gate allows 1 to 160 characters; refuse to write an invalid entry.
if ([...ENTRY].length < 1 || [...ENTRY].length > 160) {
  throw new Error(
    `Entry must be 1-160 characters, got ${[...ENTRY].length}.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
