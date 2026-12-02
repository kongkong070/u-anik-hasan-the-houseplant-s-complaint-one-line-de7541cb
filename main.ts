// The Houseplant's Complaint, One Line — a thirsty plant texts its owner
// after a week without water. Writes the single line to /output/entry.txt
// (or $OUTPUT_DIR/entry.txt locally).
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Day seven. My leaves are filing for emancipation and the soil has started a support group.";

function validate(text: string): void {
  // Gate mirror: /output/entry.txt must be UTF-8, 1-140 chars, not blank.
  const line = text.trim();
  if (line.length === 0) throw new Error("entry is blank");
  if (text.length > 140) throw new Error(`entry too long: ${text.length} chars (max 140)`);
  // Brief mirror: a single line of at most 20 words, no stage directions.
  if (line.includes("\n")) throw new Error("entry must be a single line");
  const words = line.split(/\s+/).filter(Boolean);
  if (words.length > 20) throw new Error(`entry too long: ${words.length} words (max 20)`);
}

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // Clear only the output dir's children — never remove the dir itself
  // (the grader mounts /output as a bind mount; removing it throws EBUSY).
  for (const child of readdirSync(outDir)) {
    rmSync(join(outDir, child), { recursive: true, force: true });
  }
  const text = LINE.trim() + "\n";
  validate(text);
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`wrote ${text.length} chars to ${join(outDir, "entry.txt")}`);
}

main();
