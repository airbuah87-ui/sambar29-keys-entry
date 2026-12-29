// Your Keys Locked Themselves Inside - One-Sentence Excuse
// The keys speak for themselves: one sentence, written to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "We didn't lock ourselves in; we're protesting being carried everywhere and dropped in couch cushions like spare change.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 200;

function validateEntry(text: string): void {
  if (typeof text !== "string") {
    throw new Error("Entry must be a string.");
  }

  if (text.length < MIN_LENGTH || text.length > MAX_LENGTH) {
    throw new Error(
      `Entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters; got ${text.length}.`,
    );
  }

  if (text.trim().length === 0) {
    throw new Error("Entry must not be blank or only spaces.");
  }

  if (text !== text.trim()) {
    throw new Error("Entry must not have leading or trailing spaces.");
  }

  if (/[\r\n]/.test(text)) {
    throw new Error("Entry must be a single line with no line breaks.");
  }

  // No tabs or other control characters: the entry is plain printable text,
  // so invisible characters must not sneak into entry.txt.
  if (/[\t\u0000-\u001f\u007f]/.test(text)) {
    throw new Error("Entry must not contain tab or control characters.");
  }

  // Exactly one sentence: a single sentence-ending mark at the very end.
  // A semicolon in the middle is fine and does not end the sentence.
  const trimmed = text.trim();
  const endingMarks = trimmed.match(/[.!?]/g) ?? [];
  if (endingMarks.length !== 1 || !trimmed.endsWith(".")) {
    throw new Error(
      "Entry must be exactly one sentence ending with a final period.",
    );
  }

  // The excuse is in the keys' own voice, so it should speak as "we".
  if (!/\bwe\b/i.test(trimmed)) {
    throw new Error('Entry must speak in the keys\' own voice ("we").');
  }
}

function main(): void {
  validateEntry(ENTRY);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });

  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, `${ENTRY}\n`, "utf8");

  console.log(`Wrote ${ENTRY.length} characters to ${outputPath}`);
}

main();
