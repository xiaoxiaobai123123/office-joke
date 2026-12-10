// The One-Sentence Office Joke-Off entry: writes one sentence (176
// characters, under the 199 limit), an original office-life joke, to
// /output/entry.txt. Deterministic: no clock, no randomness, no network,
// no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const SETUP =
  "Our standup meeting is the only place where fifteen people can spend thirty minutes deciding that the meeting should have been an email,";
const PUNCHLINE = " then schedule another meeting about it.";
const ENTRY_LINE = `${SETUP}${PUNCHLINE}`;

function checkLine(line: string): void {
  const chars = Array.from(line).length;
  const limits = { min: 1, max: 199 };
  const withinLimits = chars >= limits.min && chars <= limits.max;
  const nonBlank = line.trim().length > 0;
  const singleSentence = line.split(".").filter(Boolean).length === 1;
  if (!withinLimits || !nonBlank || !singleSentence) {
    throw new Error(
      `invalid entry line: ${chars} chars, withinLimits=${withinLimits}, nonBlank=${nonBlank}, singleSentence=${singleSentence}`,
    );
  }
}

checkLine(ENTRY_LINE);

const outputDirectory = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(`${outputDirectory}/entry.txt`, ENTRY_LINE, "utf8");
