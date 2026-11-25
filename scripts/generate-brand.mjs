import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";
const logo = await readFile("public/images/brand/gr-monogram.svg", "utf8");
const inner = logo.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
const portrait = (
  await sharp(await readFile("public/images/gokul-raja.webp"))
    .png()
    .toBuffer()
).toString("base64");
for (const lang of ["en", "de"]) {
  const de = lang === "de";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><defs><clipPath id="photo"><circle cx="988" cy="300" r="134"/></clipPath></defs><rect width="1200" height="630" fill="#f2f6fa"/><path d="M0 0h1200v14H0z" fill="#10354d"/><svg x="64" y="62" width="82" height="82" viewBox="0 0 64 64">${inner}</svg><text x="172" y="108" font-family="Arial,sans-serif" font-size="46" font-weight="700" fill="#12334a">Gokul Raja</text><text x="174" y="139" font-family="Arial,sans-serif" font-size="16" letter-spacing="1.5" fill="#46637b">ENGINEERING &amp; ${de ? "ARCHITEKTUR" : "ARCHITECTURE"}</text><text x="64" y="242" font-family="Arial,sans-serif" font-size="52" font-weight="700" fill="#12334a">${de ? "Cloud-Architektur." : "Cloud architecture."}</text><text x="64" y="309" font-family="Arial,sans-serif" font-size="52" font-weight="700" fill="#12334a">${de ? "Datenplattformen." : "Data platforms."}</text><text x="64" y="376" font-family="Arial,sans-serif" font-size="48" font-weight="700" fill="#12334a">${de ? "Verlässliches Engineering." : "Reliable engineering."}</text><text x="64" y="442" font-family="Arial,sans-serif" font-size="23" fill="#46637b">${de ? "Berlin, Deutschland" : "Berlin, Germany"} · AWS · Python · SQL</text><circle cx="988" cy="300" r="144" fill="#d9e7ee"/><image x="854" y="166" width="268" height="268" preserveAspectRatio="xMidYMid slice" href="data:image/png;base64,${portrait}" clip-path="url(#photo)"/><path d="M64 488h1068" stroke="#cbd9e3"/><text x="64" y="550" font-family="Arial,sans-serif" font-size="25" font-weight="700" fill="#0a66c2">gokul-raja.com${de ? "/de/" : ""}</text><text x="64" y="585" font-family="Arial,sans-serif" font-size="18" fill="#46637b">${de ? "Cloud · Data Engineering · Backend · Angewandte KI" : "Cloud · Data engineering · Backend · Applied AI"}</text></svg>`;
  await writeFile(`public/images/brand/social-card-${lang}.svg`, svg);
  await sharp(Buffer.from(svg))
    .png()
    .toFile(`public/images/social-card${de ? "-de" : ""}.png`);
}
console.log("Generated GR brand mark and English/German share images.");
