import { readdir, stat } from "node:fs/promises";
import sharp from "sharp";

// Keep licensed source PNGs intact; serve compressed derivatives in the UI.
let originalBytes = 0;
let optimizedBytes = 0;
for (const directory of ["public/images/fluent", "public/images/technology"]) {
  for (const file of (await readdir(directory)).filter((name) =>
    name.endsWith(".png"),
  )) {
    const source = `${directory}/${file}`;
    const target = source.replace(/\.png$/, ".webp");
    await sharp(source)
      .resize({
        width: 256,
        height: 256,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: 85 })
      .toFile(target);
    originalBytes += (await stat(source)).size;
    optimizedBytes += (await stat(target)).size;
  }
}
console.log(
  `Artwork derivatives: ${originalBytes} source bytes → ${optimizedBytes} WebP bytes`,
);
