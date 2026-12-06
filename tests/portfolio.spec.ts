import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
const serviceSource = readFileSync("src/data/profile.ts", "utf8")
  .split("export const services = [")[1]
  .split("export const ")[0];
const services = Array.from(
  serviceSource.matchAll(/slug: "([^"]+)",\s+title: "([^"]+)"/g),
  (match) => ({ slug: match[1], title: match[2] }),
);
const experience = JSON.parse(
  readFileSync("src/data/experience.json", "utf8"),
) as { slug: string; organization: string; projectSlugs: string[] }[];
const certificates = JSON.parse(
  readFileSync("src/data/certification-files.json", "utf8"),
) as { url: string; sha256: string; source: string }[];
const projects = JSON.parse(readFileSync("src/data/projects.json", "utf8")) as {
  slug: string;
  title: string;
  category: "Enterprise" | "Personal";
}[];
const routes = [
  "/",
  "/about/",
  "/experience/",
  "/projects/",
  "/skills/",
  "/education/",
  "/contact/",
  "/resume/",
  "/services/",
  "/creative/",
  "/certifications/",
  "/documents/",
  "/architecture/",
  "/products/",
  "/insights/",
  "/search/",
  "/resume/ats/",
  "/resume/architecture/",
  "/resume/software/",
  "/resume/data/",
  ...services.map((service) => `/services/${service.slug}/`),
  ...projects.map((p) => `/projects/${p.slug}/`),
];

test("every route renders without console errors, missing assets or broken images", async ({
  page,
}) => {
  test.setTimeout(120000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("response", (r) => {
    if (r.url().startsWith("http://127.0.0.1:4321") && r.status() >= 400)
      errors.push(`${r.status()} ${r.url()}`);
  });
  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    const images = await page.locator("img").evaluateAll(async (nodes) =>
      Promise.all(
        nodes.map(async (node) => {
          const image = node as HTMLImageElement;
          // Verify every asset, including artwork in closed menus and lazy
          // images below the viewport, without serial browser round trips.
          image.loading = "eager";
          try {
            await image.decode();
            return {
              src: image.getAttribute("src"),
              loaded: image.complete && image.naturalWidth > 0,
            };
          } catch {
            return { src: image.getAttribute("src"), loaded: false };
          }
        }),
      ),
    );
    for (const image of images)
      expect(image.loaded, `${route}: ${image.src}`).toBe(true);
  }
  expect(errors).toEqual([]);
});

test("all project filters, search, empty state and reset work together", async ({
  page,
}) => {
  const query = projects.find(
    (project) => project.slug === "aws-engineering-knowledge-chatbot",
  )!.title;
  await page.goto("/projects/");
  await expect(page.locator("[data-project]:visible")).toHaveCount(12);
  await page.locator("#more-projects").click();
  await expect(page.locator("[data-project]:visible")).toHaveCount(
    projects.length,
  );
  await page.getByRole("button", { name: "Independent", exact: true }).click();
  await expect(page.locator("[data-project]:visible")).toHaveCount(
    projects.filter((project) => project.category === "Personal").length,
  );
  await page.getByRole("button", { name: "Enterprise", exact: true }).click();
  await expect(page.locator("[data-project]:visible")).toHaveCount(
    projects.filter((project) => project.category === "Enterprise").length,
  );
  await page
    .getByLabel("Search projects", { exact: true })
    .fill("not-a-project");
  await expect(page.getByText("No matching projects")).toBeVisible();
  await page.getByRole("button", { name: "Reset filters" }).click();
  await expect(page.locator("[data-project]:visible")).toHaveCount(
    projects.length,
  );
  await page.getByLabel("Search projects", { exact: true }).fill(query);
  await expect(page.locator("[data-project]:visible")).toHaveCount(1);
  await expect(page.getByRole("status")).toHaveText("1 project");
  await page.goto("/");
  await page.getByRole("link", { name: "Search portfolio" }).click();
  const siteSearch = page.locator('main input[type="search"]');
  await siteSearch.fill(query);
  await siteSearch.press("Enter");
  await expect(page).toHaveURL(/\/search\//);
  await expect
    .poll(() => new URL(page.url()).searchParams.get("q"))
    .toBe(query);
  await expect(page.locator('main input[type="search"]')).toHaveValue(query);
  await expect(
    page.locator('main a[href="/projects/aws-engineering-knowledge-chatbot/"]'),
  ).toBeVisible();
});

test("theme follows system, persists manual choice and responds to system changes", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByLabel("Color theme").selectOption("light");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.locator('.sidebar-links a[href="/about/"]').click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByLabel("Color theme").selectOption("system");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.emulateMedia({ colorScheme: "light" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("mobile menu opens, closes with Escape and navigates", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.locator("#menu-toggle");
  await expect(
    page.getByRole("navigation", { name: "Main navigation" }),
  ).toBeVisible();
  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(menu).toBeFocused();
  await menu.click();
  await page.locator('[data-nav-group="profile"] summary').click();
  await page
    .locator('[data-nav-group="profile"]')
    .getByRole("link", { name: "Experience", exact: true })
    .click();
  await expect(page).toHaveURL(/\/experience\//);
  await expect(
    page.getByRole("heading", {
      name: "Platform engineering. Enterprise delivery.",
    }),
  ).toBeVisible();
});

test("resume is the exact approved file and all eight roles are retained", async ({
  page,
  request,
}) => {
  const response = await request.get("/resume/Gokul-Raja-Resume.pdf");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/pdf");
  expect(await response.body()).toEqual(
    readFileSync("public/resume/Gokul-Raja-Resume.pdf"),
  );
  await page.goto("/");
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.locator("a.nav-resume").click(),
  ]);
  expect(download.suggestedFilename()).toBe("Resume_Gokul.pdf");
  await page.goto("/experience/");
  expect(experience).toHaveLength(8);
  for (const role of experience) {
    const card = page.locator(`.experience-card#${role.slug}`);
    await expect(card.locator(".employer-name")).toContainText(
      role.organization,
    );
    await expect(
      card.locator(`a[href="/documents/?company=${role.slug}"]`),
    ).toHaveCount(1);
    await expect(card.locator('a[href^="/projects/"]')).toHaveCount(
      role.projectSlugs.length,
    );
  }
});

for (const theme of ["light", "dark"] as const) {
  test(`WCAG automated accessibility in ${theme} theme across primary pages`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: theme });
    for (const route of [
      "/",
      "/about/",
      "/experience/",
      "/projects/",
      "/skills/",
      "/education/",
      "/contact/",
      "/services/",
      "/creative/",
      "/certifications/",
      "/documents/",
      "/architecture/",
      "/architecture/enterprise-archival-platform/",
      "/products/remote-ai-platform/",
      "/insights/metadata-driven-pipelines/",
      "/products/",
      "/insights/",
      "/search/",
      "/resume/ats/",
      "/services/cloud-architecture-design/",
      "/resume/",
      "/projects/aws-engineering-knowledge-chatbot/",
    ]) {
      await page.goto(route);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(
        results.violations.map((v) => ({
          id: v.id,
          description: v.description,
          nodes: v.nodes.map((n) => n.target),
        })),
        `${theme} ${route}`,
      ).toEqual([]);
    }
  });
}

for (const width of [320, 390, 768, 1024, 1440, 1920]) {
  test(`layouts fit ${width}px across main pages and a case study`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of [
      "/",
      "/about/",
      "/projects/",
      "/experience/",
      "/skills/",
      "/education/",
      "/contact/",
      "/resume/",
      "/services/",
      "/creative/",
      "/certifications/",
      "/documents/",
      "/architecture/",
      "/products/",
      "/insights/",
      "/search/",
      "/resume/ats/",
      "/projects/inhouse-cloud-archival-solution/",
    ]) {
      await page.goto(route);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        route,
      ).toBe(true);
    }
  });
}

test("keyboard skip link reaches main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main")).toBeFocused();
});

test("private project repositories are identified without sending visitors to inaccessible links", async ({
  page,
}) => {
  await page.goto("/projects/aws-engineering-knowledge-chatbot/");
  await expect(
    page.getByText("Source code is held in a private repository."),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "View on GitHub" })).toHaveCount(
    0,
  );
  await page.goto("/projects/aws-lakehouse-conversational-analytics/");
  await expect(
    page.getByText("Source code is held in a private repository."),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "View on GitHub" })).toHaveCount(
    0,
  );
});

for (const theme of ["light", "dark"] as const) {
  test(`mobile accessibility and expanded navigation in ${theme} theme`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ colorScheme: theme });
    for (const route of [
      "/",
      "/about/",
      "/experience/",
      "/projects/",
      "/skills/",
      "/education/",
      "/contact/",
      "/resume/",
      "/services/",
      "/creative/",
      "/certifications/",
      "/documents/",
      "/architecture/",
      "/products/",
      "/insights/",
      "/search/",
      "/resume/ats/",
    ]) {
      await page.goto(route);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(
        results.violations.map((v) => ({
          id: v.id,
          nodes: v.nodes.map((n) => n.target),
        })),
        route,
      ).toEqual([]);
    }
    await page.locator("#menu-toggle").click();
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations.map((v) => v.id)).toEqual([]);
  });
}

test("current role and new engineering projects are represented with complete case studies", async ({
  page,
}) => {
  await page.goto("/experience/");
  const role = page.locator(".experience-card").filter({ hasText: "neoBIM" });
  await expect(role).toHaveCount(1);
  await expect(
    role.getByRole("heading", {
      name: "Senior Data Platform Engineer & Senior Cloud Solution Architect",
    }),
  ).toBeVisible();
  await expect(
    role.getByText("1 July 2026 – Present", { exact: true }),
  ).toBeVisible();
  expect(projects).toHaveLength(20);
  for (const project of projects) {
    const slug = project.slug;
    const response = await page.goto(`/projects/${slug}/`);
    expect(response?.status()).toBe(200);
    await expect(
      page.getByRole("heading", { level: 1, name: project.title, exact: true }),
    ).toBeVisible();
    const sections = page.locator("[data-case-study-section]");
    expect(await sections.count()).toBeGreaterThanOrEqual(10);
    for (const section of await sections.all()) {
      await expect(section.locator("h2")).not.toBeEmpty();
      expect((await section.innerText()).trim().length).toBeGreaterThan(60);
    }
    for (const heading of [
      "Business context",
      "Personal contribution",
      "Architecture overview",
      "Data flow",
      "Architecture decisions",
      "Security & governance",
      "Testing & validation",
      "Operations & delivery",
      "Results",
    ]) {
      await expect(
        sections.getByRole("heading", { name: heading, exact: true }),
      ).toHaveCount(1);
    }
    expect(
      (await sections.allTextContents()).join(" ").split(/\s+/).length,
    ).toBeGreaterThan(450);
  }
});

test("contact offers marketplace profiles and a real 30-minute booking path", async ({
  page,
}) => {
  await page.goto("/contact/");
  await expect(
    page.getByRole("link", { name: "View Upwork profile", exact: true }),
  ).toHaveAttribute(
    "href",
    "https://www.upwork.com/freelancers/~01581c84c6480f2fbd?mp_source=share",
  );
  await expect(
    page.getByRole("link", { name: "View Fiverr profile", exact: true }),
  ).toHaveAttribute("href", "https://www.fiverr.com/s/gD7G4a9");
  const booking = page.locator("[data-booking-link]");
  const bookingTarget = await booking.getAttribute("href");
  expect(bookingTarget).toBeTruthy();
  expect(["calendar.google.com", "calendar.app.google"]).toContain(
    new URL(bookingTarget!).hostname,
  );
  await expect(
    page.getByText("Google Meet · 30 minutes", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Monday–Friday, 10:00–16:00", { exact: true }),
  ).toBeVisible();
  await expect(page.getByText(/Europe\/Berlin · adjusts/)).toBeVisible();
  await expect(
    page.getByRole("link", { name: "contact@gokul-raja.com", exact: true }),
  ).toHaveAttribute("href", "mailto:contact@gokul-raja.com");
});

test("profile identity and current professional summary remain visible on the homepage", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Gokul Raja",
  );
  const hero = page.locator(".executive-hero");
  await expect(
    hero.getByText("Senior Cloud & Software Engineer", { exact: true }),
  ).toBeVisible();
  await expect(hero.getByText("Gokul Raja", { exact: true })).toBeVisible();
  await expect(
    hero.getByText("Berlin, Germany", { exact: true }),
  ).toBeVisible();
  await expect(
    hero.getByText("EU Blue Card holder; details on request", { exact: true }),
  ).toBeVisible();
  await expect(
    hero.getByRole("link", { name: "Download resume", exact: true }),
  ).toHaveAttribute("download", "Resume_Gokul.pdf");
  await expect(page.getByAltText(/Gokul Raja/).first()).toHaveAttribute(
    "src",
    "/images/gokul-raja.webp",
  );
  await expect(
    page
      .locator(".social-career")
      .getByText(/neoBIM/)
      .first(),
  ).toBeVisible();
});

test("all seven original certification records are linked and unchanged", async ({
  page,
  request,
}) => {
  expect(certificates).toHaveLength(7);
  await page.goto("/certifications/");
  for (const certificate of certificates) {
    await expect(
      page.locator(`a[href="${certificate.url}"]`).first(),
    ).toBeVisible();
    const response = await request.get(certificate.url);
    expect(response.status()).toBe(200);
    expect(
      createHash("sha256")
        .update(await response.body())
        .digest("hex"),
    ).toBe(certificate.sha256);
    const original = `../Certifications/${certificate.source}`;
    if (existsSync(original)) {
      expect(
        createHash("sha256").update(readFileSync(original)).digest("hex"),
      ).toBe(certificate.sha256);
    }
    expect(
      createHash("sha256")
        .update(readFileSync(`public${certificate.url}`))
        .digest("hex"),
    ).toBe(certificate.sha256);
  }
});

test("eleven services have detailed pages and Engineering navigation supports keyboard access", async ({
  page,
}) => {
  expect(services).toHaveLength(11);
  await page.goto("/services/");
  for (const service of services) {
    await expect(
      page.locator(`main a[href="/services/${service.slug}/"]`).first(),
    ).toBeVisible();
    await page.goto(`/services/${service.slug}/`);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      service.title,
    );
    expect(
      (await page.locator("main").innerText()).split(/\s+/).length,
    ).toBeGreaterThan(150);
    await page.goto("/services/");
  }
  const more = page.locator('[data-nav-group="engineering"] summary');
  await more.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator('[data-nav-group="engineering"]')).toHaveAttribute(
    "open",
    "",
  );
  await expect(more).toHaveText("Engineering");
  for (const label of [
    "Architecture & Engineering",
    "Projects",
    "Technical Expertise",
    "Products & ventures",
  ])
    await expect(
      page
        .locator('[data-nav-group="engineering"]')
        .getByRole("link", { name: label, exact: true }),
    ).toBeVisible();
  for (const label of [
    "Education",
    "Certifications",
    "Documents",
    "Creative work",
  ])
    await expect(
      page.locator("footer").getByRole("link", { name: label, exact: true }),
    ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(
    page.locator('[data-nav-group="engineering"]'),
  ).not.toHaveAttribute("open", "");
  await expect(more).toBeFocused();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator("#menu-toggle").click();
  await more.click();
  await page
    .locator('[data-nav-group="engineering"]')
    .getByRole("link", { name: "Architecture & Engineering", exact: true })
    .click();
  await expect(page).toHaveURL(/\/architecture\//);
});

test("document requests preserve each selected employer without exposing private records", async ({
  page,
}) => {
  for (const role of experience) {
    await page.goto(`/documents/?company=${role.slug}`);
    await expect(page.locator("#document-company")).toHaveValue(role.slug);
    const href = await page
      .locator("#document-request-link")
      .getAttribute("href");
    expect(href).toBeTruthy();
    if (href!.startsWith("mailto:"))
      expect(decodeURIComponent(href!)).toContain(role.organization);
    else expect(new URL(href!).searchParams.get("company")).toBe(role.slug);
  }
  const pdfLinks = await page
    .locator('main a[href$=".pdf"]')
    .evaluateAll((links) => links.map((link) => link.getAttribute("href")));
  expect(
    pdfLinks.every((href) =>
      ["/resume/Gokul-Raja-Resume.pdf", "/resume/Resume_Gokul.pdf"].includes(
        href || "",
      ),
    ),
  ).toBe(true);
});
