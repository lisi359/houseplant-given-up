// One Line From a Houseplant That Has Given Up (1 to 160 characters):
// short, specific, instantly recognizable, no explanation. Candidates
// weighed: a will leaving the sunny spot to the cactus, asking for a
// new owner, photosynthesis on strike. The winner counts the fake
// plant watered twice, which is the exact moment a plant gives up.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const text =
  "You watered the fake plant twice this week. I've stopped pretending the windowsill is fine.";

function check(line: string): void {
  const length = [...line].length;
  if (length === 0) throw new Error("text is empty, needs 1 to 160 chars");
  if (length > 160) {
    throw new Error(`text is ${length} chars, ${length - 160} over the 160 cap`);
  }
  if (/[\r\n]/.test(line)) throw new Error("text must stay on one line (no CR or LF)");
  // Reject other control characters the gate would count but readers can't see.
  const control = [...line].find((ch) => ch.charCodeAt(0) < 0x20 || ch.charCodeAt(0) === 0x7f);
  if (control) {
    throw new Error(
      `text contains control character U+${control.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0")}`,
    );
  }
  if (line.trim() !== line) throw new Error("text must not have surrounding space");
  if (!line.endsWith(".")) throw new Error("line should end as a finished sentence");
}

check(text);

let destination = "/output/entry.txt";
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync(destination, text, "utf8");
} catch {
  destination = join(process.cwd(), "output", "entry.txt");
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, text, "utf8");
}
const words = text.split(/\s+/).length;
console.log(`houseplant line (${[...text].length}/160 chars, ${words} words) written to ${destination}`);
