import { mkdirSync, writeFileSync } from "node:fs";

// One line only: a specific, absurd, deadpan excuse.
// The goose does all the work — a debt, a stare, and a detour
// the narrator chose without a moment of resistance.
const excuse =
  "Sorry I'm late — a goose looked at me like I owed it money, so I took the long way.";

// Gate guard: one line, 1–200 characters, or fail loudly here
// rather than handing the judge an invalid entry.
if (excuse.includes("\n") || excuse.length < 1 || excuse.length > 200) {
  throw new Error(`excuse out of gate: ${excuse.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
