import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Simmer 700ml chicken stock, ginger, 2 garlic 15min; off heat whisk 30g red miso, 1 tbsp soy; boil 120g fresh ramen 90s, add broth, top 6½-min egg, scallion; drizzle garlic fried 30s in sesame oil.";

const chars = [...entry].length;
if (chars < 1 || chars > 200 || entry.includes("\n")) {
  throw new Error(`entry gate failed: ${chars} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
