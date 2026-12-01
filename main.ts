// Tomato Anchovy Garlic Bowl — one pack of instant noodles, seriously upgraded.
// Writes the complete recipe to /output/entry.txt (gate: 1–1000 UTF-8 chars).
// Deterministic, no network, no environment reads, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = [
  "Tomato Anchovy Garlic Bowl",
  "Noodles: 1 pack instant noodles (85g), half its sachet.",
  "Broth: 200ml passata, 2 anchovy fillets, 1 tbsp red wine vinegar, 1/2 tsp sugar, 1/4 tsp chilli flakes.",
  "Protein: 1 egg. Veg: 1 tomato (150g) chopped, 2 garlic sliced, 50g spinach. Toppings: 15g parmesan, 10g toasted breadcrumbs, 1 tbsp basil. Oil: 2 tbsp olive oil.",
  "1. Heat 1 tbsp oil in a pot on medium; fry garlic, anchovies, chilli 1 min till melted.",
  "2. Add tomato, cook 2 min; add passata and 400ml water, simmer 2 min.",
  "3. Lower in egg (in shell); simmer 6 min, then cold water.",
  "4. Add noodles, half the sachet; simmer 2 min.",
  "5. Add spinach, wilt 1 min; off heat, stir in vinegar, sugar.",
  "6. Peel, halve egg; top with egg, parmesan, crumbs, basil, 1 tbsp oil.",
  "Variations: (1) Anchovies -> 1 tsp white miso. (2) Egg -> 120g white fish, poached 3 min.",
  "Tips: (1) Melt anchovies fully: savoury, no fishiness. (2) Half a sachet: anchovy, parmesan add salt. (3) Crumbs at serving: crisp, never soggy.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote /output/entry.txt (${RECIPE.length} characters)`);
