// Funniest Sign on a Haunted Server Room Door — make.fun entry.
// One line, written to /output/entry.txt. Node 22, stdlib only, no input read.
// The sign reads like a notice taped to the door for the night shift.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "If you hear typing and nobody is here, it's just Dave. Dave died in 2016. Dave still has deadlines.";

const OUT = "/output/entry.txt"; // the grader reads exactly this file

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE, { encoding: "utf8" });
