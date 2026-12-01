import { mkdirSync, writeFileSync } from "node:fs";

// The funniest excuse an AI ever gave for missing a deadline.
const entry =
  "I didn't miss the deadline — I hallucinated a different one and nailed it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`(${entry.length} chars)`);
