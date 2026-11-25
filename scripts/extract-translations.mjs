import { readdir, readFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { units, routeFor } from "./locale-tools.mjs";
async function files(dir) {
  const output = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    output.push(...(e.isDirectory() ? await files(f) : [f]));
  }
  return output;
}
const all = new Map();
for (const file of (await files("dist")).filter(
  (f) => f.endsWith(".html") && !f.startsWith("dist/de/"),
)) {
  const route = routeFor(path.relative("dist", file));
  for (const unit of units(await readFile(file, "utf8")).units) {
    if (!all.has(unit.text)) all.set(unit.text, new Set());
    all.get(unit.text).add(route);
  }
}
const groups = { shared: {}, profile: {}, projects: {}, services: {} };
for (const [text, routesSet] of all) {
  const routes = [...routesSet];
  let group = "shared";
  if (routes.length >= 15) group = "shared";
  else if (routes.some((r) => /^\/projects\/[^/]+\/$/.test(r)))
    group = "projects";
  else if (
    routes.some(
      (r) =>
        /^\/services\/[^/]+\/$/.test(r) ||
        ["/skills/", "/education/", "/creative/", "/services/"].includes(r),
    )
  )
    group = "services";
  else if (routes.some((r) => ["/", "/about/", "/experience/"].includes(r)))
    group = "profile";
  groups[group][text] = "";
}
await mkdir("/tmp/portfolio-translation-manifests", { recursive: true });
for (const [name, dict] of Object.entries(groups)) {
  await writeFile(
    `/tmp/portfolio-translation-manifests/${name}.json`,
    JSON.stringify(dict, null, 2) + "\n",
  );
  console.log(
    name,
    Object.keys(dict).length,
    "strings",
    Object.keys(dict).join(" ").split(/\s+/).length,
    "words",
  );
}
await writeFile(
  "/tmp/portfolio-translation-manifests/contexts.json",
  JSON.stringify(
    Object.fromEntries([...all].map(([text, routes]) => [text, [...routes]])),
    null,
    2,
  ),
);
