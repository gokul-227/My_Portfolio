import { readFile, readdir } from "node:fs/promises";
import { createHash } from "node:crypto";
const origin = process.argv[2] || "https://gokul-raja-com.web.app";
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
async function files(dir, prefix = "") {
  const all = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const relative = prefix + entry.name;
    all.push(
      ...(entry.isDirectory()
        ? await files(dir + "/" + entry.name, relative + "/")
        : [relative]),
    );
  }
  return all;
}
const inventory = await files("dist");
const selected = new Set([
  "index.html",
  "de/index.html",
  "documents/index.html",
  "de/documents/index.html",
  "contact/index.html",
  "de/contact/index.html",
  "sitemap-de.xml",
]);
for (const section of ["services", "portfolio", "ventures", "skills", "certifications", "contact", "insights", "search"]) {
  const index = `${section}/index.html`;
  if (!inventory.includes(index))
    throw Error(`Missing expected release section: ${index}`);
  selected.add(index);
  selected.add("de/" + index);
  const example = inventory
    .filter(
      (file) =>
        file.startsWith(section + "/") &&
        file.endsWith("/index.html") &&
        file !== index,
    )
    .sort()[0];
  if (example) {
    selected.add(example);
    selected.add("de/" + example);
  }
}
for (const file of inventory.filter(
  (file) => file.startsWith("resume/") && file.endsWith(".pdf"),
))
  selected.add(file);
for (const locale of ["en", "de"])
  if (inventory.includes(`search-index-${locale}.json`))
    selected.add(`search-index-${locale}.json`);
const requiredHeaders = {
  "cache-control": "public, max-age=0, must-revalidate",
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "x-frame-options": "SAMEORIGIN",
};
for (const file of selected) {
  const response = await fetch(origin + "/" + file, {
    headers: { "Cache-Control": "no-cache" },
  });
  if (!response.ok) throw Error(`${file}: HTTP ${response.status}`);
  if (
    hash(Buffer.from(await response.arrayBuffer())) !==
    hash(await readFile("dist/" + file))
  )
    throw Error(`${file}: deployed bytes do not match the verified build`);
  if (file.endsWith(".html"))
    for (const [header, expected] of Object.entries(requiredHeaders))
      if (response.headers.get(header) !== expected)
        throw Error(`${file}: missing or unexpected ${header}`);
}
console.log(
  `Published ${selected.size} representative EN/DE artifacts match verified bytes; HTML security headers match expected values. Apps Script delivery and private import require separate runtime verification.`,
);
