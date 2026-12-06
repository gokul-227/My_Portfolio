import { readFileSync, readdirSync, existsSync } from "node:fs";

/**
 * serviceCatalog.ts cannot be imported under Playwright's loader (its JSON
 * imports lack import attributes), so service slugs come from the build.
 */
export const serviceCatalog = existsSync("dist/services")
  ? readdirSync("dist/services", { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => ({ slug: d.name }))
  : [];
export const serviceCategories = [
  { key: "architecture" },
  { key: "engineering" },
  { key: "operations" },
  { key: "creative" },
];

export const projects = JSON.parse(
  readFileSync("src/data/projects.json", "utf8"),
) as { slug: string; title: string; category: "Enterprise" | "Personal" }[];
export const roles = JSON.parse(
  readFileSync("src/data/experience.json", "utf8"),
) as { slug: string; organization: string }[];
export const architecture = JSON.parse(
  readFileSync("src/data/architecture.json", "utf8"),
) as { slug: string }[];
export const ventures = [
  "remote-ai-platform",
  "meet-date-party",
  "agentic-cloud-factory",
];

export const NAV = [
  ["/", "Home"],
  ["/about/", "About"],
  ["/experience/", "Experience"],
  ["/services/", "Services"],
  ["/portfolio/", "Portfolio"],
  ["/ventures/", "Ventures"],
  ["/skills/", "Skills"],
  ["/certifications/", "Certifications"],
  ["/contact/", "Contact"],
] as const;

/** Primary routes (one per page type). */
export const mainRoutes = [
  "/",
  "/about/",
  "/experience/",
  "/services/",
  "/portfolio/",
  "/ventures/",
  "/skills/",
  "/certifications/",
  "/contact/",
  "/education/",
  "/resume/",
  "/documents/",
  "/insights/",
  "/search/",
];

/** Every route with the top-level nav item expected to be current. */
export const allRoutes: [route: string, nav: string][] = [
  ["/", "/"],
  ["/about/", "/about/"],
  ["/education/", "/about/"],
  ["/experience/", "/experience/"],
  ["/resume/", "/experience/"],
  ["/documents/", "/experience/"],
  ["/services/", "/services/"],
  ...serviceCatalog.map(
    (s) => [`/services/${s.slug}/`, "/services/"] as [string, string],
  ),
  ["/portfolio/", "/portfolio/"],
  ...projects.map(
    (p) => [`/portfolio/${p.slug}/`, "/portfolio/"] as [string, string],
  ),
  ...architecture.map(
    (a) => [`/architecture/${a.slug}/`, "/portfolio/"] as [string, string],
  ),
  ["/insights/", "/portfolio/"],
  ["/ventures/", "/ventures/"],
  ...ventures.map((v) => [`/ventures/${v}/`, "/ventures/"] as [string, string]),
  ["/skills/", "/skills/"],
  ["/certifications/", "/certifications/"],
  ["/contact/", "/contact/"],
  ["/search/", ""],
];
