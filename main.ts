import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Five stars for the warm laptop, one star because he locks the door at 3am — I own this house, he just pays rent.";
if (line.length < 1 || line.length > 120 || line.includes("\n")) {
  throw new Error(`review must be one line of 1-120 characters, got ${line.length}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, { mode: 0o644 });
chmodSync(join(outDir, "entry.txt"), 0o644);
console.log(line);
