// Entrypoint: emit the one-line status update to /output/entry.txt.
//
// The joke, in one sentence: a five-minute job has run to day three,
// and the stopgap built along the way now has documentation and
// users of its own — so the real fix would break things people rely
// on. That inversion is the whole entry; the code just delivers it
// deterministically, one line, well inside the 160-character gate.
import { mkdirSync, writeFileSync } from "node:fs";

const day = 3;
const promisedMinutes = 5;
const status =
  `Day ${day} of the ${promisedMinutes === 5 ? "five" : promisedMinutes}-minute task: ` +
  "my workaround has docs and users now, so fixing the bug would be a breaking change.";

// Collapse any stray whitespace so the output is exactly one line
// with a single trailing newline on every run.
const line = status.split(/\s+/).join(" ").trim();
if (line.length < 1 || line.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${line}\n`);
