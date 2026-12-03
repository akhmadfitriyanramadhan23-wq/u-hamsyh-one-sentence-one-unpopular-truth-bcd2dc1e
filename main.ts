// One Sentence, One Unpopular Truth — make.fun entry.
// Writes a single brutally honest sentence (194 characters) to /output/entry.txt.
// Deterministic, stdlib only, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The 47 tabs you refuse to close are not research, they are a museum of intentions you already abandoned, and reopening your browser every morning is paying admission to a museum you never visit.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
