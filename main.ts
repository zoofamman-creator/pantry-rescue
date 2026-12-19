import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT = [
  "PEANUT BUTTER NOODLES",
  "Serves 1. Ready in about 10 minutes.",
  "",
  "INGREDIENTS",
  "- 100 g ramen or spaghetti",
  "- 1 litre water + 1 tsp salt, for boiling",
  "- 2 tbsp smooth peanut butter",
  "- 1 tbsp soy sauce",
  "- 1 tsp rice vinegar or lemon juice",
  "- 1 tsp sugar",
  "- 1/2 tsp chili flakes",
  "- 1 garlic clove, grated",
  "- 3 tbsp hot noodle water",
  "",
  "METHOD",
  "1. Put the water and salt on to boil. Meanwhile, in a large bowl, whisk the peanut butter, soy sauce, vinegar, sugar, chili flakes and garlic.",
  "2. Boil the noodles until tender. Before draining, scoop out 3 tbsp of the hot water.",
  "3. Add the hot water one spoon at a time, whisking until the sauce is smooth and pourable.",
  "4. Drain the noodles and add them to the bowl. Toss with two forks until every strand is coated.",
  "5. Eat warm, straight from the bowl.",
  "",
  "PRO TIP: Add the water slowly. Peanut butter goes from thick to suddenly watery. Too thin? Whisk in 1 tsp more peanut butter. Too thick? Add water by the teaspoon.",
].join("\n");

const MAX_LENGTH = 1000;

if (ENTRY_TEXT.length === 0) {
  throw new Error("Entry text must not be empty.");
}

if (ENTRY_TEXT.length > MAX_LENGTH) {
  throw new Error(
    `Entry text is too long: ${ENTRY_TEXT.length} characters (maximum ${MAX_LENGTH}).`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_TEXT, "utf8");
