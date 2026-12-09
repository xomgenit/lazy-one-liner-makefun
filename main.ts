import { mkdirSync, writeFileSync } from "node:fs";

// Setup: the laziest possible delegation.
const setup = "I hired my future self to handle everything, ";
// Twist: the new hire is no improvement.
const twist =
  "then found out he has my exact management style and starts even later.";

const line = setup + twist;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
