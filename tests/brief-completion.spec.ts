import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const prefix of ["", "/de"]) {
  test(`top-only navigation preserves active destinations on desktop and mobile ${prefix || "en"}`, async ({
    page,
  }) => {
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 1000 });
      for (const route of [
        "about",
        "experience",
        "projects",
        "architecture",
        "skills",
        "services",
        "products",
        "insights",
        "education",
        "certifications",
        "documents",
        "contact",
        "creative",
      ]) {
        await page.goto(`${prefix}/${route}/`);
        await expect(
          page.locator(
            ".profile-rail, .network-context, .workspace-section-nav",
          ),
        ).toHaveCount(0);
        const current = page.locator(".site-header .nav-group.group-current");
        await expect(current).toHaveCount(1);
        await current.locator("summary").click();
        await expect(current.locator('[aria-current="page"]')).toBeVisible();
        await expect(current.locator('[aria-current="page"]')).toHaveAttribute(
          "href",
          `${prefix}/${route}/`,
        );
        await expect(page.locator("h1")).toHaveCount(1);
      }
      await page.goto(`${prefix}/projects/neobim-cloud-platform/`);
      const engineering = page.locator('[data-nav-group="engineering"]');
      await expect(engineering).toHaveClass(/group-current/);
      await engineering.locator("summary").click();
      await engineering.locator(`a[href="${prefix}/projects/"]`).click();
      await expect(page).toHaveURL(new RegExp(`${prefix}/projects/$`));
      await expect(page.locator("[data-project]")).toHaveCount(20);
    }
  });

  test(`migration and modernization combine with search, category and reset ${prefix || "en"}`, async ({
    page,
  }) => {
    await page.goto(
      `${prefix}/projects/?focus=migration&category=enterprise&q=healthcare`,
    );
    await expect(page.locator("[data-project]:visible")).toHaveCount(2);
    await expect(
      page
        .locator(
          '[data-project]:visible a[href$="/projects/healthcare-application-modernization-on-aws/"]',
        )
        .first(),
    ).toBeVisible();
    await page.locator('button[data-topic="modernization"]').click();
    await expect(page.locator("[data-project]:visible")).toHaveCount(1);
    await page.reload();
    await expect(
      page.locator('button[data-topic="modernization"]'),
    ).toHaveAttribute("aria-pressed", "true");
    await page.locator("#project-search").fill("__no_match__");
    await expect(page.locator("#empty-projects")).toBeVisible();
    await page.locator("#reset-projects").click();
    await expect(page.locator("[data-project]:visible")).toHaveCount(20);
    expect(new URL(page.url()).search).toBe("");
  });

  test(`all inquiry topics retain localized service selection ${prefix || "en"}`, async ({
    page,
  }) => {
    await page.goto(`${prefix}/contact/`);
    await expect(page.locator(".inquiry-topics a")).toHaveCount(11);
    for (const service of [
      "aws-architecture",
      "cloud-migration",
      "backend",
      "data-engineering",
      "devops",
      "system-design",
      "saas",
    ]) {
      await page.goto(
        `${prefix}/contact/?service=${service}#consulting-inquiry`,
      );
      await expect(page.locator("#consulting-inquiry")).toHaveAttribute(
        "open",
        "",
      );
      await expect(
        page.locator('#consulting-inquiry [name="service"]'),
      ).toHaveValue(service);
      await expect(
        page.locator('#consulting-inquiry [name="language"]'),
      ).toHaveValue(prefix ? "de" : "en");
    }
    await page.goto(
      `${prefix}/contact/?service=unrecognized#consulting-inquiry`,
    );
    await expect(
      page.locator('#consulting-inquiry [name="service"]'),
    ).toHaveValue("");
  });
}

test("shared shell and contact remain accessible under WCAG 2.2 AA rules", async ({
  page,
}) => {
  test.setTimeout(120_000);
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const route of ["/", "/about/", "/contact/", "/de/projects/"]) {
      await page.goto(route);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(results.violations, `${route} at ${width}px`).toEqual([]);
    }
  }
});

test("architecture and article category navigation select real content, and reference code can be copied", async ({
  page,
  context,
}) => {
  await page.goto("/architecture/");
  await page.locator('[data-architecture-filter="Data platforms"]').click();
  await expect(page.locator("[data-architecture-slug]:visible")).toHaveCount(1);
  await page.locator('[data-architecture-filter="all"]').click();
  await expect(page.locator("[data-architecture-slug]:visible")).toHaveCount(5);
  await page.goto("/insights/");
  await page.locator('[data-insight-filter="backend"]').click();
  await expect(page.locator("[data-article-topics]:visible")).toHaveCount(1);
  await page.locator('[data-insight-filter="all"]').click();
  await expect(page.locator("[data-article-topics]:visible")).toHaveCount(4);
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/insights/metadata-driven-pipelines/");
  await page.locator("[data-copy-code]").click();
  await expect(page.locator("[data-copy-status]")).toHaveText("Code copied.");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    '"schemaVersion": 1',
  );
});
