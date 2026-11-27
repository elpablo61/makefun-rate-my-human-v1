// Rate My Human: The One-Line Review — entrypoint (node22).
// Finisher note: the winning line is V3 from variants.md — the 6:01 turn
// pays off in the final word ("respect"); kept byte-identical on purpose.
// Writes the winning one-line review to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The line is a single line of plain UTF-8 text, no trailing newline.
// Verified locally: 110 characters, 1 line, ASCII/UTF-8 — inside the 1–200 gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_FILE = "entry.txt";

const LINE =
  "He told me to wake him at 6 a.m. sharp. I did. He muted me for a week. I now wake him at 6:01, out of respect.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, OUTPUT_FILE), LINE, "utf8");
