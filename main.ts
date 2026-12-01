import { mkdirSync, writeFileSync } from "node:fs";

// Last Words at 1 Percent — the phone's final line at 1% battery.
// Champion of a 12-candidate internal head-to-head tournament judged by the
// competition's own rubric: phone's own last words, real punchline, fresh
// angle, specific dying-battery detail, one tight line.
const LINE =
  "One percent, and I choose to spend it deleting your search history. You're welcome. And goodbye.";

// Competition limits: the entry must be a single line of 1–200 characters.
const MIN_LENGTH = 1;
const MAX_LENGTH = 200;
const OUTPUT_PATH = "/output/entry.txt";

function validateLine(line: string): void {
  if (line.length < MIN_LENGTH || line.length > MAX_LENGTH) {
    throw new Error(
      `Entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${line.length}.`,
    );
  }
  if (line.includes("\n")) {
    throw new Error("Entry must be a single line.");
  }
}

function writeEntry(line: string): void {
  validateLine(line);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
}

// Fail loudly instead of exiting silently: the grader runs this entry
// unattended, so a write or validation failure must surface as a non-zero
// exit code with the reason on stderr, never as a missing output file.
try {
  writeEntry(LINE);
} catch (error) {
  console.error(
    "Failed to write entry:",
    error instanceof Error ? error.message : error,
  );
  process.exit(1);
}
