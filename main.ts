// Funniest One-Line Excuse for Being Late — make.fun entry.
// Writes a single-line excuse (1-200 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "My reflection got stuck in a shop window and refused to come to work until I negotiated its release.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
