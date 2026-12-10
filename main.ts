// The One-Sentence Office Joke-Off entry: writes one sentence (176
// characters, under the 199 limit), an original office-life joke, to
// /output/entry.txt. Deterministic: no clock, no randomness, no network,
// no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Our standup meeting is the only place where fifteen people can spend thirty minutes deciding that the meeting should have been an email, then schedule another meeting about it.";

// The gate only accepts 1–199 characters: fail loudly rather than ship an
// invalid entry if the line is ever edited past the limit.
const MAX_CHARS = 199;
if ([...LINE].length < 1 || [...LINE].length > MAX_CHARS) {
  throw new Error(`entry line is ${[...LINE].length} chars, limit is ${MAX_CHARS}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
