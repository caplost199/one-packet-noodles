// One Packet, One Genius Upgrade — a single sentence, a single upgrade.
// Tempering one egg yolk into the hot broth (off the heat, so it never
// scrambles) turns a watery seasoning soup into a glossy, clinging,
// restaurant-style sauce. One ingredient, one technique, total transformation.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Temper one raw egg yolk into the steaming broth off the heat, whisking until it melts into liquid silk that clings to every noodle like a glossy, golden restaurant sauce.";

function selfCheck(line: string): void {
  if (line.length < 1 || line.length > 180) {
    throw new Error(`LINE must be 1-180 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("LINE must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("LINE must not have leading/trailing whitespace");
  }
  const sentenceEnders = line.match(/[.!?]+(?=\s|$)/g) ?? [];
  if (sentenceEnders.length !== 1 || !/[.!?]$/.test(line)) {
    throw new Error("LINE must be exactly one sentence");
  }
}

selfCheck(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
// Byte-exact: the line only, no trailing newline.
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
