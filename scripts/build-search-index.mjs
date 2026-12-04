import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { parse } from "parse5";
import { walk, attr, normalize } from "./locale-tools.mjs";
async function files(dir) {
  const all = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    all.push(
      ...(e.isDirectory() ? await files(f) : f.endsWith(".html") ? [f] : []),
    );
  }
  return all;
}
function text(node) {
  let value = "";
  walk(node, (n, parents) => {
    if (
      n.nodeName === "#text" &&
      !parents.some((p) =>
        ["script", "style", "code", "pre", "nav"].includes(p.tagName),
      )
    )
      value += " " + n.value;
  });
  return normalize(value);
}
const all = await files("dist");
const deTranslations = {};
for (const name of (await readdir("src/i18n/de")).filter((n) =>
  n.endsWith(".json"),
))
  Object.assign(
    deTranslations,
    JSON.parse(await readFile(path.join("src/i18n/de", name), "utf8")),
  );
const englishText = new Map();
for (const language of ["en", "de"]) {
  const entries = [];
  for (const file of all) {
    const german = file.startsWith("dist/de/");
    if ((language === "de") !== german || file.endsWith("404.html")) continue;
    const url = "/" + path.relative("dist", file).replace(/index\.html$/, "");
    if (url === "/search/" || url === "/de/search/") continue;
    const doc = parse(await readFile(file, "utf8"));
    let title = "",
      description = "",
      main;
    walk(doc, (n) => {
      if (n.tagName === "h1") title = text(n);
      if (n.tagName === "meta" && attr(n, "name") === "description")
        description = attr(n, "content");
      if (n.tagName === "main") main = n;
    });
    if (!title || !main) throw Error(`Missing search content: ${file}`);
    const parts = url
      .replace(/^\/de\//, "/")
      .split("/")
      .filter(Boolean);
    const body = text(main);
    if (language === "en") englishText.set(url, body);
    const searchable =
      body +
      (language === "de"
        ? " " +
          (englishText.get(url.replace(/^\/de/, "")) || "") +
          " " +
          Object.entries(deTranslations)
            .filter(
              ([english, german]) =>
                body.includes(german) && english.length >= 5,
            )
            .map(([english]) => english.toLowerCase())
            .join(" ")
        : "");
    const terms = [
      ...new Set(searchable.toLowerCase().split(/[^\p{L}\p{N}+#.-]+/u)),
    ].join(" ");
    entries.push({
      title,
      description,
      url,
      category: parts[0] || "profile",
      text:
        terms +
        (language === "de"
          ? " " +
            Object.entries(deTranslations)
              .filter(
                ([english, german]) =>
                  body.includes(german) && english.length >= 5,
              )
              .map(([english]) => english.toLowerCase())
              .join(" ")
          : ""),
    });
  }
  await writeFile(
    `dist/search-index-${language}.json`,
    JSON.stringify(entries),
  );
  console.log(
    `Indexed ${entries.length} ${language} pages for local site-wide search`,
  );
}
