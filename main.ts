// The Funniest One-Line Excuse Your Alarm Clock Gave — entry for make.fun
// Gate 1-200 chars; entry sits in the 50-65% band.
// Alarm's own voice: it rang 47 times, the owner bargained
// with the snooze button, so it wants a transfer. Short kicker.
// Revised after a run: kept 47 rings, cut every extra word.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I rang 47 times. You negotiated with the snooze button like it owed you money. I have filed for a transfer to the microwave.";

const MAX_CHARS = 200;
function validateEntry(text: string): void {
  const count = [...text].length;
  if (count < 1 || count > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${count}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must stay on one line");
  }
}
validateEntry(ENTRY);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY);

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY byte for byte");
}
