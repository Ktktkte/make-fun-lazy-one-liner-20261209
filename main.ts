import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One-liner about being lazy: the remote as a long-distance relationship.
// Setup up front, the turn lands in the last few words.
function lazyOneLiner(): string {
  const setup = "My remote and I are in a long-distance relationship";
  const turn = "it's always across the room, and neither of us will make the first move.";
  return `${setup} — ${turn}`;
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), lazyOneLiner(), "utf8");
