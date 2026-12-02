import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
// One-sentence adulthood review, written to the judge's output file.
const line = "Two stars: I bought matching containers to feel organised; the lids have since formed a separate society in the cupboard.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
chmodSync("/output/entry.txt", 0o644);
