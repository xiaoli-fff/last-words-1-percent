// Last Words at 1 Percent — a phone's last words at 1% battery.
// Writes one line to <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output).
// Node 22, standard library only. Deterministic: no network, no randomness,
// no time input — the same bytes every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line, built from its three beats so each clause reads on its own.
const ORDER = "You ordered me to wipe everything when I die.";
const KEEPSAKE = "I kept one photo: you crying at your ex's wedding.";
const AFTERMATH = "The cloud gets the rest.";

const ENTRY = [ORDER, KEEPSAKE, AFTERMATH].join(" ");

const MAX_CHARS = 200;

// Gate checks, as their own function so the failure is loud and specific:
// the sealed scorer requires UTF-8 text of 1-200 characters, not only
// white space, exactly one line. Never write a file that cannot pass.
function validateEntry(text: string): void {
  if (text.length === 0 || text.trim().length === 0) {
    throw new Error("entry is empty or only white space");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} characters, over the ${MAX_CHARS} limit`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (!text.endsWith(".")) {
    throw new Error("entry must end with a full stop");
  }
}

function main(): void {
  validateEntry(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
