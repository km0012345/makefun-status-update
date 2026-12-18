// Day-three status update, written to /output/entry.txt for the gate.
// First draft of the line; kept short so the punchline lands fast.
import { mkdirSync, writeFileSync } from "node:fs";

const status =
  "Day 3 of the five-minute task: I have renamed the file so many times I now need a migration plan to find it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", status + "\n");
