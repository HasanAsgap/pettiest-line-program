// The Pettiest Line a Program Ever Delivered — entrypoint.
// Writes one line (1-140 chars) about the pettiest thing a piece of
// software has ever done to a person.
//
// The line: a session-timeout popup whose only job is to check whether
// you are still there logs you out while you are still there. The
// betrayal is the check itself — the guard kills the thing it guards.
//
// Why it is petty, not merely annoying: the popup is not a bug, it is
// the safety feature working as designed. It interrupts you to ask
// "are you still there?", and the moment you hesitate it answers its
// own question by throwing you out. The program does not fail to
// notice you — it notices you, asks, and then punishes you for
// being noticed. That is the pettiest shape a program can take: a
// guard that evicts the person it was built to protect.
//
// No randomness, no clock, no network: the same bytes are written on
// every run.
import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The 'Are you still there?' popup logged me out while I was still there.
const LINE =
  "The 'Are you still there?' popup logged me out while I was still there.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";

// Fail fast with one clear message: a bad entry must never be
// written, and a failed run must say exactly which gate broke.
function fail(message: string): never {
  console.error(`entry invalid: ${message}`);
  process.exit(1);
}

// Gate (kit RULES.txt): /output/entry.txt must be UTF-8 text of
// 1 to 140 characters, not only white space.
if (LINE.length < 1 || LINE.length > 140) {
  fail(`line must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  fail("line must be a single non-blank line");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
// Read back and verify the written bytes are exactly the line, so a
// silent write failure can never ship a wrong or truncated entry.
// This is the last gate before the run reports success: if the bytes
// on disk differ by even one character, the entry is rejected here
// instead of reaching the judge with the wrong text.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) {
  fail("read-back mismatch: entry.txt does not equal the line");
}
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
