// Tasarım token kaynağından (tokens.json) core token TypeScript dosyalarını üretir.
// Çalıştırma: npm run tokens
//
// tokens.json, @harjs/react-ui paketindeki dosyanın aynısıdır (Figma: Primitive + Semantic Light/Dark).
// Adlar CSS değişkenleriyle eşleşir: --color-text-primary -> color.textPrimary, --space-12 -> space[12],
// --blue-600 -> palette["blue-600"]. Çıktılar src/assets/tokens/ altına yazılır ve elle düzenlenmez.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import prettier from "prettier";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(here, "../../assets/tokens");
const tokens = JSON.parse(readFileSync(resolve(here, "tokens.json"), "utf8"));
const { color, radius, space, stroke, fontFamily, fontWeight } = tokens.primitive;

const HEADER = "// src/scripts/tokens/tokens.json kaynağından üretildi (npm run tokens). Elle düzenlemeyin.\n\n";

const key = (n) => String(n).replace(".", "-");
const camel = (name) => name.replace(/-([a-z0-9])/g, (_, char) => char.toUpperCase());
const constant = (name, entries) =>
  `export const ${name} = {\n${entries.map(([k, v, note]) => `  ${/^\d+$/.test(k) ? k : JSON.stringify(k)}: ${JSON.stringify(v)},${note ? ` // ${note}` : ""}`).join("\n")}\n} as const;\n\n`;

// #region Primitive
const paletteEntries = Object.entries(color).flatMap(([name, value]) =>
  typeof value === "string" ? [[name, value]] : Object.entries(value).map(([step, hex]) => [`${name}-${step}`, hex]),
);
const palette = Object.fromEntries(paletteEntries);

const primitives =
  HEADER +
  constant("palette", paletteEntries) +
  constant("radius", Object.entries(radius)) +
  constant("space", Object.entries(space)) +
  constant("stroke", Object.entries(stroke)) +
  constant("fontFamily", Object.entries(fontFamily)) +
  constant(
    "fontWeight",
    Object.entries(tokens.fontWeightRole).map(([role, weight]) => [role, String(fontWeight[weight])]),
  ) +
  constant("opacity", Object.entries(tokens.opacity));
// #endregion

// #region Semantic
// "gray-500/8" yazımı %8 opaklıktır; React Native #rrggbbaa biçimini destekler.
function semanticValue(ref) {
  const [name, alpha] = ref.split("/");
  const hex = palette[name];
  if (!hex) throw new Error(`Palette'te yok: ${name}`);
  if (alpha === undefined) return hex;
  return `${hex}${Math.round((Number(alpha) / 100) * 255)
    .toString(16)
    .padStart(2, "0")}`;
}
const semanticEntries = Object.entries(tokens.semantic);
const semanticTheme = (index) =>
  semanticEntries.map(([name, pair]) => [camel(name.replace(/^color-/, "")), semanticValue(pair[index]), pair[index]]);
const semantic =
  HEADER +
  constant("light", semanticTheme(0)) +
  `export type SemanticColors = Record<keyof typeof light, string>;\n\n` +
  constant("dark", semanticTheme(1)).replace("} as const;", "} as const satisfies SemanticColors;");
// #endregion

// #region Typography
const styles = tokens.textStyles;
const sorted = (values) => [...new Set(values)].sort((a, b) => a - b);
const slug = (v) =>
  v
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
// Figma letter spacing'i font boyutunun yüzdesidir. React Native nokta istediği için oran burada,
// boyutla çarpım TYPOGRAPHY.tracking içinde tutulur.
const percentOf = (s) => {
  const value = String(s.letterSpacing);
  const n = parseFloat(value);
  return Math.round((value.endsWith("em") ? n * 100 : (n / s.size) * 100) * 10) / 10;
};
const spacingKey = (pct) => (pct === 0 ? "0" : `${pct < 0 ? "minus-" : ""}${key(Math.abs(pct))}`);

const typography =
  HEADER +
  constant(
    "fontSize",
    sorted(styles.map((s) => s.size)).map((n) => [key(n), n]),
  ) +
  constant(
    "lineHeight",
    sorted(styles.map((s) => s.lineHeight)).map((n) => [key(n), n]),
  ) +
  constant(
    "letterSpacing",
    sorted(styles.map(percentOf)).map((n) => [spacingKey(n), Math.round(n * 10) / 1000]),
  ) +
  constant(
    "textStyles",
    styles.map((s) => [
      slug(s.name),
      {
        family: s.family,
        weight: s.role,
        fontSize: s.size,
        lineHeight: s.lineHeight,
        letterSpacing: Math.round((percentOf(s) / 100) * s.size * 1000) / 1000,
      },
    ]),
  );
// #endregion

const effects = HEADER + constant("shadow", Object.entries(tokens.effects));

mkdirSync(outDir, { recursive: true });
for (const [name, source] of Object.entries({ primitives, semantic, typography, effects })) {
  const formatted = await prettier.format(source, { parser: "typescript", printWidth: 120 });
  writeFileSync(resolve(outDir, `${name}.ts`), formatted);
}

console.log(`${semanticEntries.length} semantic token, ${styles.length} text style üretildi.`);
