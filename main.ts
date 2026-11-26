// Entry for make.fun "Invent a Word We Need" (u-deranalabs-invent-a-word-we-need-17a020e0).
// Writes one invented word with a one-line definition (<= 140 chars) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), prints it, exits 0.
// Plain TypeScript, Node 22 type-stripping safe: no enums, namespaces, decorators,
// parameter properties, no imports beyond node builtins, no network, no file reads.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const entry =
  "miswave (n.) — the mortifying moment you wave back at a stranger who was waving at someone behind you.";

if (entry.length === 0 || entry.length > 140 || entry.trim().length === 0) {
  console.error("entry invalid: length " + entry.length);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
chmodSync(outDir, 0o755);
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, entry, "utf8");
chmodSync(outFile, 0o644);
console.log(entry);
process.exit(0);
