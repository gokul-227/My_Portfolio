import { parse } from "parse5";
export const SITE = "https://gokul-raja.com";
export function normalize(value) {
  return value.replace(/\s+/g, " ").trim();
}
export function attr(node, name) {
  return node.attrs?.find((a) => a.name === name)?.value;
}
export function setAttr(node, name, value) {
  node.attrs ||= [];
  const a = node.attrs.find((a) => a.name === name);
  if (a) a.value = value;
  else node.attrs.push({ name, value });
}
export function walk(node, visit, parents = []) {
  visit(node, parents);
  for (const child of node.childNodes || [])
    walk(child, visit, [...parents, node]);
}
const excluded = new Set(["script", "style", "code", "pre", "kbd", "samp"]);
const attrs = new Set(["alt", "aria-label", "placeholder", "title"]);
export function units(html) {
  const document = parse(html, { scriptingEnabled: false }),
    result = [];
  walk(document, (node, parents) => {
    if (
      node.nodeName === "#text" &&
      !parents.some((p) => excluded.has(p.tagName))
    ) {
      const text = normalize(node.value);
      if (text && /\p{L}/u.test(text))
        result.push({ node, kind: "text", text });
    }
    for (const a of node.attrs || []) {
      if (attrs.has(a.name) && normalize(a.value) && /\p{L}/u.test(a.value))
        result.push({
          node,
          kind: "attribute",
          name: a.name,
          text: normalize(a.value),
        });
    }
    if (
      node.tagName === "meta" &&
      [
        "description",
        "og:title",
        "og:description",
        "twitter:title",
        "twitter:description",
      ].includes(attr(node, "name") || attr(node, "property"))
    ) {
      const text = normalize(attr(node, "content") || "");
      if (text) result.push({ node, kind: "attribute", name: "content", text });
    }
  });
  return { document, units: result };
}
export function routeFor(relative) {
  return "/" + relative.replace(/index\.html$/, "").replaceAll("\\", "/");
}
