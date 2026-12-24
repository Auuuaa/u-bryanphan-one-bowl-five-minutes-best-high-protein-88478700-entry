// One bowl, five minutes, no cooking.
// The trick is contrast in every scoop: creamy smashed beans
// underneath, cool yogurt and cucumber on top, then salty olives,
// chili heat and lemon brightness so a plain pantry tuna bowl
// eats like something ordered, not assembled.

const candidates = [
  "Smash white beans with lemon, garlic and olive oil; top with tuna, Greek yogurt, cucumber, olives, chili flakes and parsley — scoop with pita, bright and salty, 40g protein.",
  "Layer cottage cheese, warm edamame, shredded rotisserie chicken, cucumber, sesame oil, soy and chili crisp; crunch with roasted peanuts — cool, fiery, 45g protein in five.",
  "Whisk Greek yogurt with chili crisp, lemon and salt, pile on warm chickpeas, cucumber, tomatoes, feta and a jammy egg; scoop with pita chips — creamy, crunchy, 35g protein.",
];

// The tuna-bean bowl wins: every ingredient is a supermarket staple,
// nothing needs cooking, and the bean base plus tuna plus yogurt
// stacks three protein sources before the pita even arrives.
const line = candidates[0];

if (line.length > 180) {
  throw new Error(`line is ${line.length} characters, over the 180 limit`);
}

import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

process.stdout.write(line + "\n");

try {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ?? dirname(fileURLToPath(import.meta.url));
  writeFileSync(join(outDir, "output.txt"), line + "\n", { mode: 0o644 });
} catch {
  // Stdout already delivered the line; a read-only fallback is fine.
}
