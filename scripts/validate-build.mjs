import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
const root = path.resolve("dist");
async function walk(dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const name = path.join(dir, entry.name);
    files.push(...(entry.isDirectory() ? await walk(name) : [name]));
  }
  return files;
}
const files = await walk(root),
  htmlFiles = files.filter((f) => f.endsWith(".html")),
  errors = [];
const cache = new Map();
async function exists(file) {
  try {
    return (await stat(file)).isFile();
  } catch {
    return false;
  }
}
function decode(value) {
  return value.replaceAll("&amp;", "&");
}
for (const file of htmlFiles) {
  const html = await readFile(file, "utf8");
  cache.set(file, html);
  if (!/<h1\b/.test(html)) errors.push(`${file}: missing h1`);
  if ((html.match(/<h1\b/g) || []).length !== 1)
    errors.push(`${file}: expected one h1`);
  if (!/<meta name="description" content="[^"]+"/.test(html))
    errors.push(`${file}: missing description`);
  if (!/<link rel="canonical"/.test(html))
    errors.push(`${file}: missing canonical`);
  const fileUrl = new URL(
    "https://local.test/" +
      path.relative(root, file).replace(/index\.html$/, ""),
  );
  for (const match of html.matchAll(/\b(?:href|src|data)="([^"]+)"/g)) {
    const raw = decode(match[1]);
    if (
      !raw ||
      raw.startsWith("mailto:") ||
      raw.startsWith("tel:") ||
      raw.startsWith("data:")
    )
      continue;
    const url = new URL(raw, fileUrl);
    if (url.origin !== fileUrl.origin) continue;
    const candidate = path.join(root, decodeURIComponent(url.pathname));
    let target = (await exists(candidate))
      ? candidate
      : path.join(candidate, "index.html");
    if (!(await exists(target))) {
      errors.push(`${path.relative(root, file)}: missing ${raw}`);
      continue;
    }
    if (url.hash && target.endsWith(".html")) {
      const contents = cache.get(target) || (await readFile(target, "utf8"));
      const id = decodeURIComponent(url.hash.slice(1));
      if (!contents.includes(`id="${id}"`))
        errors.push(`${path.relative(root, file)}: broken fragment ${raw}`);
    }
  }
}
const config = JSON.parse(await readFile("firebase.json", "utf8"));
if (
  config.hosting.public !== "dist" ||
  config.hosting.site !== "gokul-raja-com"
)
  errors.push("Unexpected Firebase site or public directory");
for (const redirect of config.hosting.redirects) {
  const target = path.join(root, redirect.destination, "index.html");
  if (!(await exists(target)))
    errors.push(
      `Redirect ${redirect.source} points to missing ${redirect.destination}`,
    );
}
for (const file of files) {
  if (/\.(?:php|docx|log|env)$/.test(file) || file.includes("/."))
    errors.push(`Unexpected public file: ${file}`);
}
const pdf = await readFile("dist/resume/Gokul-Raja-Resume.pdf");
if (pdf.subarray(0, 5).toString() !== "%PDF-")
  errors.push("Resume is not a PDF");
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(
  `Validated ${htmlFiles.length} HTML pages, their local assets and fragment links, ${config.hosting.redirects.length} legacy redirects, metadata, public allowlist and resume PDF.`,
);
