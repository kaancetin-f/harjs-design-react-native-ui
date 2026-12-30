// tsc uzantısız yazılmış göreli import'ları olduğu gibi bırakır. Paket ESM olduğu için webpack ve Node
// tam yol ister; derlenen dosyalarda ".js" ya da "/index.js" eklenir.
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const distRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../../dist");
const relativeImport = /((?:from|import)\s*["'])(\.[^"']+)(["'])/g;

const files = readdirSync(distRoot, { recursive: true }).filter((file) => /\.(js|d\.ts)$/.test(file));

for (const name of files) {
  const file = join(distRoot, name);
  const source = readFileSync(file, "utf8");
  const output = source.replace(relativeImport, (match, prefix, path, suffix) => {
    if (extname(path) === ".js") return match;
    const target = resolve(dirname(file), path);
    if (existsSync(`${target}.js`)) return `${prefix}${path}.js${suffix}`;
    if (existsSync(join(target, "index.js"))) return `${prefix}${path === "." ? "./" : `${path}/`}index.js${suffix}`;
    throw new Error(`${name}: ${path} çözülemedi`);
  });
  if (output !== source) writeFileSync(file, output);
}

console.log(`${files.length} dosya hazırlandı.`);
