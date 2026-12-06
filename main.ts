import { mkdirSync, writeFileSync } from "node:fs";

// Final v3: concrete detail (9 fingerprint rejects) + burglar-at-own-door image, tightened under 120 chars
const line =
  "Sorry I'm late: my smart lock updated, rejected my fingerprint 9 times, and treated me like a burglar at my own door.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
