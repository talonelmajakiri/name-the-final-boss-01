import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Final boss name: short, eerie, and built to be remembered after the fight.
const bossName = "Veyl the Unmade";

if (bossName.trim().length === 0 || [...bossName].length > 60) {
  throw new Error("Boss name must be 1-60 characters and not blank");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bossName, "utf8");

const saved = readFileSync("/output/entry.txt", "utf8");
if (saved !== bossName) {
  throw new Error("Entry file does not match the chosen boss name");
}
console.log(`Wrote boss name (${[...bossName].length} chars): ${bossName}`);
