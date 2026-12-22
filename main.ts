// Your Houseplant Writes Your Performance Review: one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const rating = "Meets expectations";
const evidence =
  "rotated me to the light twice, then holidayed through a heatwave";
const verdict =
  "development area: the watering can; documented in the yellowing leaves, and HR is the windowsill";

const review = `${rating}: ${evidence}; ${verdict}.`;

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", review + "\n", "utf8");
} catch {
  writeFileSync("entry.txt", review + "\n", "utf8");
}
console.log(review);
console.log(`(${review.length} characters)`);
