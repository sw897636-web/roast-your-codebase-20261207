// One Line, No Mercy: Roast Your Codebase
// Entry program: writes a single roast line to /output/entry.txt.
// The line is the entry itself; keep it exactly one line, 1-180 chars.

import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The repo has folders named 'final', 'final_v2' and 'DO_NOT_USE_final', and the build uses all three.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // Clear only the entries inside the output directory, never the directory itself.
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  chmodSync(target, 0o644);
}

main();
