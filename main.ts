import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "At 12% my life flashed by: 3,000 unread emails and you opening the camera again. I chose peace.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");
console.log(entry);
