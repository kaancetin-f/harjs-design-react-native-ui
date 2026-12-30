// Bileşen stillerinde ham tasarım değeri (renk ya da ölçü) kalmadığını denetler.
// Çalıştırma: npm run lint:styles
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { findRawValues } from "./lint-styles.rules.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const componentsRoot = join(root, "src/components");

const files = readdirSync(componentsRoot, { recursive: true }).filter(
  (file) => /\.tsx?$/.test(file) && !/\.test\.tsx?$/.test(file) && !/(paths|helpers)\.ts$/.test(file),
);
const problems = files.flatMap((file) =>
  findRawValues(readFileSync(join(componentsRoot, file), "utf8")).map(
    ({ line, text }) => `src/components/${file}:${line}  ${text}`,
  ),
);

if (problems.length > 0) {
  console.error(`Ham değer bulundu, token kullanın (space, radius, color ...):\n${problems.join("\n")}`);
  process.exit(1);
}
console.log(`${files.length} dosya denetlendi, ham değer yok.`);
