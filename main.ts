// Kitchen perfumery entry writer: assembles the recipe from its parts
// and stores it as a plain UTF-8 text file with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Each part is one sentence of the entry; joining them in order
// reproduces the full recipe text exactly.
const ENTRY_PARTS: string[] = [
  "La Vie-inspired, 10 g batch. ",
  "Weigh: 7.55 g perfumer's alcohol, 0.70 g praline fragrance oil, 0.50 g vanilla oleoresin, 0.35 g iris butter, 0.25 g jasmine absolute 10%, 0.20 g orange blossom 10%, 0.15 g blackcurrant bud 10%, 0.10 g pear fragrance oil, 0.10 g tonka bean absolute 10%, 0.10 g patchouli oil. ",
  "Stir the base (praline, vanilla, tonka, patchouli) into the alcohol, add the heart (iris, jasmine, orange blossom), then the top (blackcurrant, pear). ",
  "Cap, keep dark, shake daily for a week, then macerate undisturbed 2 more weeks. ",
  "Rest 2 days, filter through a coffee filter into a spray bottle. ",
  "Patch-test one drop inside the elbow; wait 24 hours and skip use if it itches or reddens.",
];

const ENTRY: string = ENTRY_PARTS.join("");

// The runner may redirect output; otherwise write beside this file.
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  return dirname(fileURLToPath(import.meta.url));
}

// Ensure the destination exists, then write the entry verbatim.
function writeEntry(text: string): void {
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), text, "utf8");
}

if (ENTRY.length === 0 || ENTRY.length > 800) {
  throw new Error(`Entry text must be 1-800 characters, got ${ENTRY.length}`);
}

writeEntry(ENTRY);
