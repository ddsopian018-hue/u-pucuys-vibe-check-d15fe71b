import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* The vibe: our own workspace — hundreds of one-shot bounty repos piled
   up like half-finished projects in a garage, each one convinced it is
   the final version, each README already saying sorry. */

const line =
  "A garage where 496 half-built bounty bots argue in TypeScript while the README apologizes in advance for the folder named final-final-v2.";

if (line.length < 1 || line.length > 199 || line.trim().length === 0) {
  throw new Error(`line must be 1-199 chars, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length} chars to ${join(outDir, "entry.txt")}`);
