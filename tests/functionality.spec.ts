import { test, expect } from "@playwright/test";
import {
  projects,
  roles,
  serviceCatalog,
  serviceCategories,
} from "./routes";

test("experience shows one distinct block per role, anchored by slug", async ({
  page,
}) => {
  await page.goto("/experience/");
  await expect(page.locator(".job")).toHaveCount(roles.length);
  for (const role of roles)
    await expect(page.locator(`.job#${role.slug}`)).toHaveCount(1);
});

test("portfolio separates enterprise and personal projects and filters", async ({
  page,
}) => {
  await page.goto("/portfolio/");
  const enterprise = projects.filter((p) => p.category === "Enterprise");
  const personal = projects.filter((p) => p.category === "Personal");
  for (const [id, items] of [
    ["enterprise", enterprise],
    ["personal", personal],
  ] as const) {
    const section = page.locator(`section:has(#${id})`);
    await expect(section.locator("[data-project]")).toHaveCount(items.length);
    for (const p of items)
      await expect(
        section.locator(`a[href="/portfolio/${p.slug}/"]`),
      ).toHaveCount(1);
  }
  const visible = page.locator("[data-project]:visible");
  const total = await visible.count();
  expect(total).toBeGreaterThanOrEqual(projects.length);
  await page.locator("#portfolio-search").fill("glue");
  await expect.poll(() => visible.count()).toBeLessThan(total);
  expect(await visible.count()).toBeGreaterThan(0);
  await page.locator("#portfolio-search").fill("zzzz-no-match");
  await expect(visible).toHaveCount(0);
  await page.locator("#portfolio-search").fill("");
  await expect(visible).toHaveCount(total);
});

test("project detail pages carry the full case-study structure", async ({
  page,
}) => {
  for (const p of projects.slice(0, 3)) {
    await page.goto(`/portfolio/${p.slug}/`);
    await expect(page.locator("h1")).toHaveText(p.title);
    expect(await page.locator(".detail-section").count()).toBeGreaterThanOrEqual(10);
    await expect(page.locator("#technology-stack")).toBeVisible();
  }
});

test("services list every catalogue entry under its category, each with a detail page", async ({
  page,
}) => {
  await page.goto("/services/");
  for (const c of serviceCategories)
    await expect(page.locator(`#${c.key}`)).toHaveCount(1);
  const cards = page.locator('main a[href^="/services/"][href$="/"]:not([href="/services/"])');
  const hrefs = new Set(
    await cards.evaluateAll((a) => a.map((l) => l.getAttribute("href"))),
  );
  expect(hrefs.size).toBe(serviceCatalog.length);
  for (const s of serviceCatalog) {
    expect(hrefs.has(`/services/${s.slug}/`)).toBe(true);
  }
  expect(serviceCatalog.length).toBeGreaterThanOrEqual(19);
});

test("ventures list all three products with detail pages", async ({ page }) => {
  await page.goto("/ventures/");
  for (const slug of [
    "remote-ai-platform",
    "meet-date-party",
    "agentic-cloud-factory",
  ])
    await expect(
      page.locator(`main a[href="/ventures/${slug}/"]`).first(),
    ).toBeVisible();
  await expect(page.locator("main")).toContainText("Agentic Cloud Factory");
});

test("contact offers phone, Google Meet, email and career documents", async ({
  page,
}) => {
  await page.goto("/contact/");
  const main = page.locator("main");
  await expect(main.locator('a[href^="tel:"]').first()).toBeVisible();
  await expect(
    main.locator('a[href*="calendar.google.com"]').first(),
  ).toBeVisible();
  await expect(main.locator('a[href^="mailto:"]').first()).toBeVisible();
  await expect(main.locator('a[href^="/documents/"]').first()).toBeVisible();
});

test("resume PDF downloads", async ({ request }) => {
  const response = await request.get("/resume/Gokul-Raja-Resume.pdf");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/pdf");
});

test("document requests preserve each selected employer", async ({ page }) => {
  for (const prefix of ["", "/de"])
    for (const role of roles) {
      await page.goto(`${prefix}/documents/?company=${role.slug}`);
      await expect(page.locator("#document-company")).toHaveValue(role.slug);
      const href = await page
        .locator("#document-request-link")
        .getAttribute("href");
      expect(href).toBeTruthy();
      if (!href!.startsWith("mailto:"))
        expect(new URL(href!).searchParams.get("company")).toBe(role.slug);
    }
});

test("German pages declare language, canonical and hreflang", async ({
  page,
}) => {
  for (const route of ["/", "/services/", "/portfolio/", "/contact/"]) {
    for (const prefix of ["", "/de"]) {
      await page.goto(`${prefix}${route}`);
      await expect(page.locator("html")).toHaveAttribute(
        "lang",
        prefix ? "de" : "en",
      );
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        `https://gokul-raja.com${prefix}${route}`,
      );
      for (const [lang, p] of [
        ["en", ""],
        ["de", "/de"],
      ])
        await expect(
          page.locator(`link[rel="alternate"][hreflang="${lang}"]`),
        ).toHaveAttribute("href", `https://gokul-raja.com${p}${route}`);
    }
  }
});

test("search page offers a search field", async ({ page }) => {
  await page.goto("/search/");
  await expect(page.locator('main input[type="search"]').first()).toBeVisible();
});
