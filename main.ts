// One-line cat name story for the make.fun Mini bounty.
// Writes the entry line to entry.txt inside MAKEFUN_OUTPUT_DIR when set,
// falling back to the repo's output/ directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The name story: a small cat who chose a jam jar as her first bed —
// and never gave up the habit. One vivid stroke, honest and specific.
const LINE =
  "I named her Pickle because on her first night home she climbed into a jam jar and fell asleep — and she still squeezes into every jar she finds.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Reject control characters (tabs, DEL, etc.) so the line stays clean text.
  if (/[\u0000-\u001F\u007F]/.test(line)) {
    throw new Error("entry must not contain control characters");
  }
}

function main(): void {
  validate(LINE);
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the gate reads one line, so write the exact line.
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  console.log(`wrote entry.txt (${LINE.length} chars)`);
}

main();
