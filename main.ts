// Tomato Anchovy Garlic Bowl — one pack of instant noodles, seriously upgraded.
// Writes the complete recipe to /output/entry.txt (gate: 1–1000 UTF-8 chars).
// Deterministic, no network, no environment reads, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = [
  "Tomato Anchovy Garlic Bowl - one pack, seriously upgraded",
  "Broth: 200ml passata, 2 anchovies, 1 tbsp red wine vinegar, 1/2 tsp sugar, 1/4 tsp chilli flakes.",
  "Protein: 1 egg. Veg: 1 tomato (150g), 2 garlic cloves, 50g spinach. Toppings: 15g parmesan, 10g toasted breadcrumbs, 1 tbsp basil, 1 tbsp olive oil.",
  "1. Soft-boil egg 6 min in 500ml water on medium; lift out, keep water.",
  "2. Heat 1 tbsp oil on medium-high; fry garlic and anchovies 1 min until melted.",
  "3. Add tomato, cook 2 min; add passata and 350ml egg water, then simmer.",
  "4. Add noodle block, seasoning; cook 3 min on medium.",
  "5. Stir in vinegar, sugar, chilli; spinach, 1 min to wilt.",
  "6. Serve; top with halved egg, parmesan, crumbs, basil, oil.",
  "Variations: (1) Passata -> 150g canned crushed tomato + 50ml chicken stock. (2) Egg -> 120g white fish, poached 3 min in broth.",
  "Tips: (1) Melt anchovies fully - deep savoury flavour, no fishiness. (2) Vinegar last: bright acid, firm noodles. (3) Crumbs at serving only: crisp, never soggy.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote /output/entry.txt (${RECIPE.length} characters)`);
