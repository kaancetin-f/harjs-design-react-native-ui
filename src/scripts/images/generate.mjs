// İkon ve çizimlerin PNG'lerini üretir: normal, @2x ve @3x ekranlar için.
// Çalıştırma: npm run images
//
// Yeni ikon için https://phosphoricons.com adresindeki (Regular, 256×256) çizimin `d` değeri icons.json'a
// eklenir. PNG'ler tek renktir; renk bileşende tintColor ile verilir. Çıktılar src/assets/images/ altına
// yazılır ve elle düzenlenmez.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { Resvg } from "@resvg/resvg-js";
import prettier from "prettier";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(here, "../../assets/images");
const icons = JSON.parse(readFileSync(resolve(here, "icons.json"), "utf8"));

const HEADER = "// src/scripts/images klasöründen üretildi (npm run images). Elle düzenlemeyin.\n\n";
const SCALES = [1, 2, 3];

const filled = (d) => `<path d="${d}"/>`;
const stroked = (d) =>
  `<path d="${d}" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
const mapValues = (object, map) => Object.fromEntries(Object.entries(object).map(([name, value]) => [name, map(value)]));

const groups = [
  { folder: "icons", constant: "ICON_IMAGES", viewBox: [256, 256], width: 24, drawings: mapValues(icons, filled) },
  {
    // Phosphor Bold Check ve Minus (Figma Checkbox işaretleri)
    folder: "marks",
    constant: "MARK_IMAGES",
    viewBox: [256, 256],
    width: 16,
    drawings: {
      check: filled(
        "M232.49 80.49l-128 128a12 12 0 0 1-17 0l-56-56a12 12 0 1 1 17-17L96 183 215.51 63.51a12 12 0 0 1 17 17Z",
      ),
      minus: filled("M228 128a12 12 0 0 1-12 12H40a12 12 0 0 1 0-24h176a12 12 0 0 1 12 12Z"),
    },
  },
  {
    // Caner'in Empty State Figma bileşenlerinden dışa aktarılan çizimler
    folder: "illustrations",
    constant: "ILLUSTRATION_IMAGES",
    viewBox: [72, 56],
    width: 72,
    drawings: {
      inbox: stroked("M54 25V42H18V25L25 12H47L54 25ZM18 25H29L32 30H40L43 25H54M34 8V4M48 7L51 4M22 7L19 4"),
      search: stroked(
        "M37 39H18V12H49V24M24 20H43M24 27H34M24 33H32M52 41L60 49M54 35C54 37.3869 53.0518 39.6761 51.364 41.364C49.6761 43.0518 47.3869 44 45 44C42.6131 44 40.3239 43.0518 38.636 41.364C36.9482 39.6761 36 37.3869 36 35C36 32.6131 36.9482 30.3239 38.636 28.636C40.3239 26.9482 42.6131 26 45 26C47.3869 26 49.6761 26.9482 51.364 28.636C53.0518 30.3239 54 32.6131 54 35Z",
      ),
    },
  },
];

let imports = "";
let constants = "";
let count = 0;

for (const { folder, constant, viewBox, width, drawings } of groups) {
  const target = resolve(outDir, folder);
  rmSync(target, { recursive: true, force: true });
  mkdirSync(target, { recursive: true });

  const entries = Object.entries(drawings).map(([name, body]) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${viewBox.join(" ")}">${body}</svg>`;
    for (const scale of SCALES) {
      const png = new Resvg(svg, { fitTo: { mode: "width", value: width * scale } }).render().asPng();
      writeFileSync(resolve(target, `${name}${scale === 1 ? "" : `@${scale}x`}.png`), png);
      count += 1;
    }
    const variable = `${folder}${name.replace(/(^|-)(\w)/g, (_, dash, char) => char.toUpperCase())}`;
    imports += `import ${variable} from "./${folder}/${name}.png";\n`;
    return `"${name}": ${variable}`;
  });
  constants += `\nexport const ${constant} = { ${entries.join(", ")} };\n`;
}

const source = await prettier.format(HEADER + imports + constants, { parser: "typescript", printWidth: 120 });
writeFileSync(resolve(outDir, "index.ts"), source);

console.log(`${count} PNG üretildi.`);
