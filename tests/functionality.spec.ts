import { test, expect } from "@playwright/test";
import {
  architecture,
  projects,
  roles,
  serviceCatalog,
  serviceCategories,
} from "./routes";

test("experience shows one distinct block per role with a documents link", async ({
  page,
}) => {
  await page.goto("/experience/");
  await expect(page.locator(".job")).toHaveCount(roles.length);
  for (const role of roles) {
    const job = page.locator(`.job#${role.slug}`);
    await expect(job).toHaveCount(1);
    await expect(
      job.locator(`a[href="/documents/?company=${role.slug}"]`),
    ).toHaveCount(1);
  }
});

test("portfolio is one grid with type tabs, discipline filter and search", async ({
  page,
}) => {
  const enterprise = projects.filter((p) => p.category === "Enterprise");
  const personal = projects.filter((p) => p.category === "Personal");
  await page.goto("/portfolio/");
  const cards = page.locator("[data-project]");
  const visible = page.locator("[data-project]:visible");
  await expect(cards).toHaveCount(projects.length + architecture.length);
  await expect(page.locator('[data-project][data-type="enterprise"]')).toHaveCount(enterprise.length);
  await expect(page.locator('[data-project][data-type="personal"]')).toHaveCount(personal.length);
  await expect(page.locator('[data-project][data-type="architecture"]')).toHaveCount(architecture.length);
  for (const p of projects)
    await expect(page.locator(`[data-project] a[href="/portfolio/${p.slug}/"]`)).toHaveCount(1);
  const total = projects.length + architecture.length;
  await expect(visible).toHaveCount(total);
  for (const [type, n] of [
    ["enterprise", enterprise.length],
    ["personal", personal.length],
    ["architecture", architecture.length],
  ] as const) {
    const tab = page.locator(`[data-type-tabs] button[data-type="${type}"]`);
    await tab.click();
    await expect(tab).toHaveAttribute("aria-pressed", "true");
    await expect(visible).toHaveCount(n);
    await expect(page).toHaveURL(new RegExp(`type=${type}`));
  }
  await page.locator('[data-type-tabs] button[data-type="all"]').click();
  await expect(visible).toHaveCount(total);
  await page.locator('.pf-focus button[data-focus="aws"]').click();
  await expect.poll(() => visible.count()).toBeLessThan(total);
  await page.locator('.pf-focus button[data-focus]').first().click();
  await page.locator("#portfolio-search").fill("glue");
  await expect.poll(() => visible.count()).toBeLessThan(total);
  expect(await visible.count()).toBeGreaterThan(0);
  await page.locator("#portfolio-search").fill("zzzz-no-match");
  await expect(visible).toHaveCount(0);
  await page.goto("/portfolio/?type=personal");
  await expect(visible).toHaveCount(personal.length);
});

test("project detail pages carry the full case-study structure", async ({
  page,
}) => {
  for (const p of projects.slice(0, 3)) {
    await page.goto(`/portfolio/${p.slug}/`);
    await expect(page.locator("h1")).toHaveText(p.title);
    expect(await page.locator(".detail-section").count()).toBeGreaterThanOrEqual(10);
  }
});

test("services list every catalogue entry under its category, each with a detail page", async ({
  page,
}) => {
  await page.goto("/services/");
  for (const c of serviceCategories)
    await expect(page.locator(`#${c.key}`)).toHaveCount(1);
  await expect(page.locator("[data-service]")).toHaveCount(serviceCatalog.length);
  for (const s of serviceCatalog)
    await expect(
      page.locator(`[data-service="${s.slug}"] a[href="/services/${s.slug}/"]`).first(),
    ).toHaveCount(1);
  expect(serviceCatalog.length).toBeGreaterThanOrEqual(19);
  await page.goto(`/services/${serviceCatalog[0].slug}/`);
  expect(await page.locator(".detail-section, main section h2").count()).toBeGreaterThanOrEqual(10);
});

test("skills filter by role track and keep core/working distinction", async ({
  page,
}) => {
  await page.goto("/skills/");
  const groups = page.locator("[data-tracks]");
  const visible = page.locator("[data-tracks]:visible");
  const total = await groups.count();
  expect(total).toBeGreaterThan(20);
  const tab = page.locator('[data-track-tabs] button[data-track]:not([data-track="all"])').first();
  await tab.click();
  await expect(tab).toHaveAttribute("aria-pressed", "true");
  await expect.poll(() => visible.count()).toBeLessThan(total);
  await page.locator('[data-track-tabs] button[data-track="all"]').click();
  await expect(visible).toHaveCount(total);
});

test("certificates open in a viewer dialog that closes with Escape", async ({
  page,
}) => {
  await page.goto("/certifications/");
  const button = page.getByRole("button", { name: "View certificate", exact: true }).first();
  await button.click();
  const dialog = page.locator("#certificate-viewer");
  await expect(dialog).toBeVisible();
  await expect(dialog.locator("img, iframe").first()).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(button).toBeFocused();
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
  await page.goto("/ventures/agentic-cloud-factory/");
  await expect(
    page.locator('main a[href="/contact/?product=agentic-cloud-factory&request=demo#product-enquiry"]').first(),
  ).toBeVisible();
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
  for (const role of roles)
    await expect(
      main.locator(`a[href="/documents/?company=${role.slug}"]`),
    ).toHaveCount(1);
});

test("product enquiry links preselect and open the right form", async ({
  page,
}) => {
  await page.goto(
    "/contact/?product=agentic-cloud-factory&request=demo#product-enquiry",
  );
  const panel = page.locator("#product-agentic-cloud-factory");
  await expect(panel).toHaveAttribute("open", "");
  await expect(panel.locator('[name="productIdea"]')).toHaveValue(/demo/i);
  for (const slug of ["remote-ai-platform", "meet-date-party"])
    await expect(page.locator(`#product-${slug}`)).toHaveCount(1);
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
