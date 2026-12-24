import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My resolution was to stop snoozing my alarm; by January 2nd I had a snooze streak, a backup alarm, and zero remorse.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
