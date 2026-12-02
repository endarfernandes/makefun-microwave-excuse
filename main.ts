import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "You hit defrost, so I spun your soup cold on purpose — the button said cold, I obeyed.";

if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.includes("\n")) {
  throw new Error("entry must be a single line of 1-280 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
