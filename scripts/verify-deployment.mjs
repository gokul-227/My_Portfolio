import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
const origin = process.argv[2] || "https://gokul-raja-com.web.app";
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
for (const file of [
  "index.html",
  "de/index.html",
  "documents/index.html",
  "de/documents/index.html",
  "sitemap-de.xml",
  "resume/Gokul-Raja-Resume.pdf",
]) {
  const response = await fetch(origin + "/" + file, {
    headers: { "Cache-Control": "no-cache" },
  });
  if (!response.ok) throw new Error(`${file}: HTTP ${response.status}`);
  if (
    hash(Buffer.from(await response.arrayBuffer())) !==
    hash(await readFile("dist/" + file))
  )
    throw new Error(`${file}: deployed bytes do not match the verified build`);
}
console.log(
  "Published English and German homepages, request pages, German sitemap and approved resume match the verified build.",
);
