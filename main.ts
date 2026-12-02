import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// Sell Ice to a Penguin in One Line — the pitch treats ice as a
// luxury good, not weather. "Glacier-filtered, hand-chipped" is the
// premium provenance, "the only ice on this beach with a waiting
// list" is scarcity, and "your floe called, it wants the upgrade"
// gives the penguin a reason to buy: status, from a caller the
// penguin trusts. The angle sidesteps the snow, cold and fish jokes
// the judge brief says a hundred other lines will reach for, and the
// sale feels like it could happen because the pitch sells belonging,
// not temperature.
// Delivery: read it as a smooth salesperson who already knows the
// penguin is going to say yes, and let the waiting list land last.
const pitch =
  "This cube is glacier-filtered, hand-chipped, and the only ice on this beach with a waiting list — your floe called, it wants the upgrade.";

function countChars(text: string): number {
  return [...text].length;
}

function sentenceCount(text: string): number {
  return text.split(/[.!?]/).filter((part) => part.trim().length > 0).length;
}

// The gate wants 1-199 characters of UTF-8 text, one line, not only
// white space. One line that pitches ice to a penguin: a reason to
// want it, a fresh angle, nothing wasted.
function isPitch(text: string): boolean {
  const chars = countChars(text);
  if (chars < 1 || chars > 199) return false;
  if (text.trim().length === 0) return false;
  if (!text.trimEnd().endsWith(".")) return false;
  if (sentenceCount(text) !== 1) return false;
  if (text.includes("\n")) return false;
  if (text.includes("  ")) return false;
  if (text.trim() !== text) return false;
  if (!text.includes("cube") || !text.includes("waiting list")) return false;
  if (!text.includes("floe")) return false;
  // The pitch must give the penguin a reason to buy, not just describe
  // the ice: scarcity (waiting list) and the floe wanting the upgrade.
  if (!text.includes("glacier-filtered") || !text.includes("hand-chipped")) return false;
  // The judge brief says a hundred other lines will reach for the snow,
  // cold and fish jokes; the pitch must sidestep all three words.
  if (/\b(snow|fish|cold|freezing|chilly)\b/i.test(text)) return false;
  return true;
}

function main(): void {
  if (!isPitch(pitch)) {
    throw new Error(
      `pitch must be one line of 1-199 characters, got ${countChars(pitch)} chars and ${sentenceCount(pitch)} sentences`,
    );
  }
  const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(targetDir)) {
    mkdirSync(targetDir, { recursive: true });
  }
  const destination = join(targetDir, "entry.txt");
  writeFileSync(destination, pitch, { encoding: "utf8", mode: 0o644 });
}

main();
