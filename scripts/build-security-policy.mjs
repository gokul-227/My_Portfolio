import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import { parse } from "parse5";
import { walk, attr } from "./locale-tools.mjs";
async function files(dir) {
  const result = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    result.push(
      ...(e.isDirectory() ? await files(p) : p.endsWith(".html") ? [p] : []),
    );
  }
  return result;
}
const hashes = new Set();
for (const file of await files("dist")) {
  const doc = parse(await readFile(file, "utf8"));
  walk(doc, (node) => {
    if (
      node.tagName === "script" &&
      !attr(node, "src") &&
      attr(node, "type") !== "application/ld+json"
    ) {
      const code = (node.childNodes || []).map((c) => c.value || "").join("");
      if (code.trim())
        hashes.add(
          `'sha256-${createHash("sha256").update(code).digest("base64")}'`,
        );
    }
  });
}
const config = JSON.parse(await readFile("firebase.json", "utf8"));
const headers = config.hosting.headers.find((h) => h.source === "**").headers;
const csp = headers.find((h) => h.key === "Content-Security-Policy");
if (!csp) throw Error("Missing CSP configuration");
csp.value = `default-src 'self'; script-src 'self' ${[...hashes].sort().join(" ")}; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'self'; frame-src 'self'; frame-ancestors 'self'; base-uri 'self'; form-action 'self' https://script.google.com; upgrade-insecure-requests`;
await writeFile("firebase.json", JSON.stringify(config, null, 2) + "\n");
console.log(
  `Generated CSP with ${hashes.size} exact inline-script hashes; no inline-script wildcard`,
);
