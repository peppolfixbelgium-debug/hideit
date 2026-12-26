import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");

mkdirSync(resolve(dist, "icons"), { recursive: true });

const manifest = JSON.parse(readFileSync(resolve(root, "src/manifest.json"), "utf8"));
writeFileSync(resolve(dist, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);

for (const size of [16, 32, 48, 128]) {
  copyFileSync(resolve(root, `public/icons/icon${size}.png`), resolve(dist, `icons/icon${size}.png`));
}

console.log("Copied manifest and icons into dist/");
