import { mkdirSync, writeFileSync } from "node:fs";

// Keep the audience-facing excuse deterministic and exactly one line.
const excuse = "We delayed the game after discovering our build pipeline is the final boss, and it just unlocked phase two.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
