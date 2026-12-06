import { mkdirSync, writeFileSync } from "node:fs";

// Entry design: one-sentence late excuse built from three beats.
// Beat 1 is the apology opener that frames it as a work excuse.
// Beat 2 is the concrete failure (smart-lock update + repeated fingerprint rejects).
// Beat 3 is the twist image (owner treated like an intruder at his own door).
// Kept as named parts so the wording can be tightened without losing the structure.
const apology = "Sorry I'm late:";
const cause = " my smart lock updated, rejected my fingerprint 9 times,";
const twist = " and flagged me as a burglar at my front door.";
const line = apology + cause + twist;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
