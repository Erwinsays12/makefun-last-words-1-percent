import { mkdirSync, writeFileSync } from "node:fs";

// Last Words at 1 Percent — the phone's final line at 1% battery.
// Champion of a 12-candidate internal head-to-head tournament judged by the
// competition's own rubric: phone's own last words, real punchline, fresh
// angle, specific dying-battery detail, one tight line.
const LINE =
  "One percent, and I choose to spend it deleting your search history. You're welcome. And goodbye.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
