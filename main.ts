// One office joke, one sentence, written to a file by this program.
// Runs the same way every time: no clock, no network, no randomness.
import * as fs from "node:fs";

const PUNCH =
  "Our boss installed a productivity tracker on Friday, and by Monday it had filed a complaint about him.";

function ok(s: string): boolean {
  const n = [...s].length;
  const sentences = s.split(".").filter((p) => p.trim().length > 0).length;
  return n >= 1 && n <= 199 && sentences === 1;
}
if (!ok(PUNCH)) throw new Error("joke fails the one-sentence check");

const dir = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(dir + "/entry.txt", PUNCH, "utf8");
