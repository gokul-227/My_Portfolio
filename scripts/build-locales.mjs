import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { serialize } from "parse5";
import {
  SITE,
  units,
  normalize,
  walk,
  attr,
  setAttr,
  routeFor,
} from "./locale-tools.mjs";
async function files(dir) {
  const output = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    output.push(...(e.isDirectory() ? await files(f) : [f]));
  }
  return output;
}
const dictionary = {};
for (const name of (await readdir("src/i18n/de")).filter((n) =>
  n.endsWith(".json"),
)) {
  const data = JSON.parse(
    await readFile(path.join("src/i18n/de", name), "utf8"),
  );
  for (const [source, translation] of Object.entries(data)) {
    if (typeof translation !== "string" || !translation.trim())
      throw Error(`Empty German translation: ${name}: ${source}`);
    if (/^\s*\[DE\]/.test(translation))
      throw Error(`Placeholder German translation: ${name}: ${source}`);
    if (dictionary[source] && dictionary[source] !== translation)
      throw Error(`Conflicting German translation: ${source}`);
    dictionary[source] = translation;
  }
}
const htmlFiles = (await files("dist")).filter(
  (f) => f.endsWith(".html") && !f.startsWith("dist/de/"),
);
const routes = new Set(
  htmlFiles.map((f) => routeFor(path.relative("dist", f))),
);
const missing = new Set(),
  output = [];
function translated(text) {
  const value = dictionary[normalize(text)];
  if (!value) {
    missing.add(normalize(text));
    return text;
  }
  return value;
}
function localizedUrl(value) {
  if (value?.startsWith("mailto:")) {
    const url = new URL(value);
    const subject = url.searchParams.get("subject");
    const body = url.searchParams.get("body");
    if (subject?.endsWith(" — project discussion")) {
      const title = subject.slice(0, -" — project discussion".length);
      const germanTitle = translated(title);
      url.searchParams.set("subject", `${germanTitle} – Projektgespräch`);
      if (body)
        url.searchParams.set(
          "body",
          `Hallo Gokul,\n\nich möchte ${germanTitle} besprechen.\n\nUnser Ziel:\n\nVorhandenes System oder Rahmenbedingungen:\n\nErwarteter Umsetzungszeitraum:\n\n`,
        );
    } else {
      if (subject) {
        if (!dictionary[subject]) missing.add(subject);
        url.searchParams.set("subject", dictionary[subject] || subject);
      }
      if (body) {
        if (!dictionary[body]) missing.add(body);
        url.searchParams.set("body", dictionary[body] || body);
      }
    }
    return url.href.replace(url.search, url.search.replaceAll("+", "%20"));
  }
  if (
    !value ||
    value.startsWith("#") ||
    value.startsWith("tel:") ||
    value.startsWith("data:")
  )
    return value;
  let u;
  try {
    u = new URL(value, SITE);
  } catch {
    return value;
  }
  if (u.origin !== SITE) return value;
  let p = u.pathname;
  if (!routes.has(p) && routes.has(p + "/")) p += "/";
  if (!routes.has(p)) return value;
  u.pathname = "/de" + p;
  return value.startsWith("/") ? u.pathname + u.search + u.hash : u.href;
}
for (const file of htmlFiles) {
  const relative = path.relative("dist", file),
    route = routeFor(relative);
  const { document, units: pageUnits } = units(await readFile(file, "utf8"));
  for (const unit of pageUnits) {
    const value = translated(unit.text);
    if (unit.kind === "text") {
      const start = unit.node.value.match(/^\s*/)[0],
        end = unit.node.value.match(/\s*$/)[0];
      unit.node.value = start + value + end;
    } else setAttr(unit.node, unit.name, value);
  }
  walk(document, (node) => {
    if (node.tagName === "html") setAttr(node, "lang", "de");
    if (node.tagName === "link" && attr(node, "rel") === "canonical")
      setAttr(node, "href", SITE + "/de" + route);
    if (
      node.tagName === "meta" &&
      ["og:url", "twitter:url"].includes(
        attr(node, "property") || attr(node, "name"),
      )
    )
      setAttr(node, "content", SITE + "/de" + route);
    if (node.tagName === "meta" && attr(node, "property") === "og:locale")
      setAttr(node, "content", "de_DE");
    if (
      node.tagName === "meta" &&
      attr(node, "property") === "og:locale:alternate"
    )
      setAttr(node, "content", "en_GB");
    if (
      node.tagName === "meta" &&
      ["og:image", "twitter:image"].includes(
        attr(node, "property") || attr(node, "name"),
      )
    ) {
      const value = attr(node, "content");
      if (value?.endsWith("/images/social-card.png"))
        setAttr(
          node,
          "content",
          value.replace("social-card.png", "social-card-de.png"),
        );
    }
    const headerLanguage = attr(node, "data-header-language");
    if (headerLanguage === "en" || headerLanguage === "de") {
      node.attrs = node.attrs.filter(
        (a) => !["aria-current", "data-language-switch"].includes(a.name),
      );
      const classes = (attr(node, "class") || "")
        .split(/\s+/)
        .filter((c) => c !== "language-switch");
      setAttr(node, "href", headerLanguage === "de" ? "/de" + route : route);
      setAttr(
        node,
        "aria-label",
        headerLanguage === "de"
          ? "DE: Diese Seite auf Deutsch lesen"
          : "EN: Diese Seite auf Englisch lesen",
      );
      if (headerLanguage === "de") setAttr(node, "aria-current", "page");
      else {
        setAttr(node, "data-language-switch", "");
        classes.push("language-switch");
      }
      setAttr(node, "class", classes.join(" "));
      return;
    }
    if (attr(node, "data-language-switch") !== undefined) {
      setAttr(node, "href", route);
      setAttr(node, "lang", "en");
      setAttr(node, "hreflang", "en");
      setAttr(node, "aria-label", "EN: Diese Seite auf Englisch lesen");
      for (const c of node.childNodes || [])
        if (c.nodeName === "#text") c.value = "EN";
      return;
    }
    if (attr(node, "data-language-link") !== undefined) return;
    if (node.tagName === "link" && attr(node, "rel") === "alternate") return;
    for (const a of node.attrs || [])
      if (["href", "action"].includes(a.name)) a.value = localizedUrl(a.value);
    if (
      node.tagName === "script" &&
      attr(node, "type") === "application/ld+json"
    ) {
      try {
        const data = JSON.parse(node.childNodes[0]?.value || "{}");
        function localizeSchema(value) {
          if (Array.isArray(value)) return value.map(localizeSchema);
          if (!value || typeof value !== "object") return value;
          for (const [key, child] of Object.entries(value)) {
            if (
              ["url", "item", "@id", "mainEntityOfPage"].includes(key) &&
              typeof child === "string"
            )
              value[key] = localizedUrl(child);
            else if (
              ["name", "headline", "description", "jobTitle"].includes(key) &&
              typeof child === "string" &&
              dictionary[normalize(child)]
            )
              value[key] = dictionary[normalize(child)];
            else if (child && typeof child === "object")
              value[key] = localizeSchema(child);
          }
          if (
            ["Person", "Article", "TechArticle", "Service", "WebPage"].includes(
              value["@type"],
            )
          )
            value.inLanguage = "de";
          return value;
        }
        localizeSchema(data);
        node.childNodes[0].value = JSON.stringify(data).replace(
          /</g,
          "\\u003c",
        );
      } catch {
        /* Existing structured data is validated separately. */
      }
    }
  });
  // Keep English technology search terms and add the visible German content.
  walk(document, (node) => {
    if (attr(node, "data-project") !== undefined) {
      let text = "";
      walk(node, (n) => {
        if (n.nodeName === "#text") text += " " + n.value;
      });
      setAttr(
        node,
        "data-search",
        normalize((attr(node, "data-search") || "") + " " + text).toLowerCase(),
      );
    }
  });
  output.push([path.join("dist/de", relative), serialize(document)]);
}
if (missing.size) {
  await writeFile(
    "/tmp/portfolio-missing-german.json",
    JSON.stringify([...missing], null, 2),
  );
  throw Error(
    `${missing.size} German translations missing; see /tmp/portfolio-missing-german.json`,
  );
}
for (const [file, html] of output) {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html);
}
const urls = [...routes]
  .filter((r) => !r.endsWith("404.html"))
  .map((r) => `<url><loc>${SITE}/de${r}</loc></url>`)
  .join("");
await writeFile(
  "dist/sitemap-de.xml",
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
);
const sitemap = await readFile("dist/sitemap-index.xml", "utf8");
await writeFile(
  "dist/sitemap-index.xml",
  sitemap.replace(
    "</sitemapindex>",
    `<sitemap><loc>${SITE}/sitemap-de.xml</loc></sitemap></sitemapindex>`,
  ),
);
console.log(
  `Generated ${output.length} complete German pages from ${Object.keys(dictionary).length} reviewed translations; canonical, hreflang, navigation and sitemap localized.`,
);
