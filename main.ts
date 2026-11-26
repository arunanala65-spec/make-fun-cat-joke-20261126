// The One-Line Cat Joke That Lands — entry for make.fun
// Writes the joke to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup: the 3 a.m. chest-sit every cat owner knows. Turn: the cat is not
// being affectionate — it is a landlord verifying the rent still breathes.
const entry =
  "My cat sits on my chest at 3 a.m., staring like a tiny landlord checking the rent is still breathing.";

// Gate: UTF-8 text of 1 to 200 characters, not only white space.
if (entry.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${entry.length}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`(${entry.length} characters)`);
