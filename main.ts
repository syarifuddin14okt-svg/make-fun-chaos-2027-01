import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: sharpened the draft into a dated, photographable scene —
// precise price ($9.40), rationing (two cartons per family), a dawn
// queue, and a nurse's whispered line that traces the chaos to credit.
const line =
  "March 2027 chaos: eggs $9.40 a dozen, two cartons per family, a dawn queue, a nurse whispering, 'My card declined for breakfast.'";

if (!line.trim()) throw new Error("entry line must not be blank");
if (/[\r\n]/.test(line)) throw new Error("entry line must be a single line");
if (line.length > 140) throw new Error(`entry line is ${line.length} chars, over the 140 limit`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote entry.txt (${line.length} chars): ${line}`);
