import sharp from "sharp";
import { readFile } from "node:fs/promises";
const sourceRoot = process.argv[2];
if (!sourceRoot)
  throw new Error(
    "Usage: node scripts/optimize-images.mjs /path/to/original/portfolio",
  );
const images = JSON.parse(
  await readFile(new URL("./image-sources.json", import.meta.url), "utf8"),
);
for (const [source, destination] of Object.entries(images)) {
  await sharp(sourceRoot + "/" + source)
    .rotate()
    .resize({
      width: destination.includes("gokul-raja") ? 480 : 1400,
      withoutEnlargement: true,
    })
    .webp({ quality: 82 })
    .toFile("public" + destination);
}
console.log(`Optimized ${Object.keys(images).length} public images`);
