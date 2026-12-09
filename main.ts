import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "He spent five years chasing a promotion, a mortgage and a girlfriend; I got the house, the meals and the lap free by napping. He's not failing — he's staff.";

if (entry.length < 1 || entry.length > 199 || entry.includes("\n")) {
  throw new Error(`entry must be one line of 1-199 characters, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
