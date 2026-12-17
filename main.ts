// The Cold-Email Subject Line Formula — revised: exact $4,120/mo
// (non-round amount reads researched, beats generic $4k on specificity).
// Quantified leak + low-friction fix: practicality, specificity, reusability.
// One reusable fill-in formula + one filled example, under 40 words.
// Gate: /output/entry.txt UTF-8, 1-280 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = [
  "[Name], [company]'s [leak] = [amount]/mo — [fix] in [time]?",
  "Maya, Bloomly's abandoned checkouts = $4,120/mo — recover them in 10 min?",
].join("\n");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
console.log(`chars=${text.length}`);
