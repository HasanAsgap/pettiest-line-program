// The Pettiest Line a Program Ever Delivered — entrypoint.
// Writes one line (1-140 chars) about the pettiest thing a piece of
// software has ever done to a person.
//
// The line: a session-timeout popup whose only job is to check whether
// you are still there logs you out while you are still there. The
// betrayal is the check itself — the guard kills the thing it guards.
//
// No randomness, no clock, no network: the same bytes are written on
// every run.
//
// Gate (kit RULES.txt): /output/entry.txt must be UTF-8 text of
// 1 to 140 characters, not only white space.
import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The 'Are you still there?' popup logged me out while I was still there.
const LINE =
  "The 'Are you still there?' popup logged me out while I was still there.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
if (LINE.length < 1 || LINE.length > 140) {
  console.error(`line must be 1-140 characters, got ${LINE.length}`);
  process.exit(1);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  console.error("line must be a single non-blank line");
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
// Read back and verify the written bytes are exactly the line, so a
// silent write failure can never ship a wrong or truncated entry.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) {
  console.error("read-back mismatch: entry.txt does not equal the line");
  process.exit(1);
}
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
