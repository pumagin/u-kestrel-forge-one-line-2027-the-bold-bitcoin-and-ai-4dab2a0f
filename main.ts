// One Line, 2027: The Bold Bitcoin and AI Call
// Writes a single bold, checkable prediction about Bitcoin and AI in 2027
// to <output>/entry.txt (default: ./out/entry.txt).
//
// The call is grounded in the market on 05/12/2026: Bitcoin has just
// crashed ~15% to ~$43,000. From that starting point the bold call is not
// a generic moonshot — it is a deeper capitulation first, then a recovery
// driven by a new kind of buyer that did not exist in earlier cycles:
// autonomous AI agents.

import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(fileURLToPath(new URL(".", import.meta.url)));

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  return isAbsolute(env) ? env : resolve(ROOT, env);
}

// The one-liner: two dated price points and a named mechanism, so a reader
// in 2027 can check it and call it wrong.
const ENTRY =
  "Bitcoin falls to $28,000 in January 2027, then AI agents — not human traders — buy the bottom and push it past $150,000 by October 2027.";

const outDir = outputDir();
// Never delete the output directory: the grader mounts it as a volume.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
console.log(ENTRY);
