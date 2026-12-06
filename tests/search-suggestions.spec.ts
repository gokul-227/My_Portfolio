import { test, expect } from "@playwright/test";

for (const prefix of ["", "/de"]) {
  test(`suggested topics support keyboard discovery and certification filtering ${prefix || "en"}`, async ({
    page,
  }) => {
    await page.goto(`${prefix}/search/`);
    const topics = page.locator(".search-suggestions a");
    await expect(topics).toHaveCount(5);
    await expect(topics.first()).toHaveAttribute(
      "href",
      `${prefix}/search/?q=AWS`,
    );
    await topics.first().focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(new RegExp(`${prefix}/search/\\?q=AWS$`));
    await expect(page.locator("#site-query")).toHaveValue("AWS");
    await expect(page.locator("#search-results a").first()).toBeVisible();
    await page.locator("#search-category").selectOption("certifications");
    await expect(
      page.locator("#search-results .search-result-group"),
    ).toHaveCount(1);
    await expect(page.locator("#search-results h2")).toHaveText(
      prefix ? "Zertifizierungen" : "Certifications",
    );
    await expect(page.locator("#search-results a")).toHaveAttribute(
      "href",
      `${prefix}/certifications/`,
    );
    await page.reload();
    await expect(page.locator("#search-category")).toHaveValue(
      "certifications",
    );
    await expect(page.locator("#search-results a")).toHaveAttribute(
      "href",
      `${prefix}/certifications/`,
    );
  });
}

test("search suggestions and the browsing fallback remain available without JavaScript", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    baseURL,
  });
  try {
    const page = await context.newPage();
    await page.goto("/search/");
    await expect(page.locator(".search-suggestions a")).toHaveCount(5);
    await expect(page.locator("main noscript p")).toBeVisible();
    // Playwright's text matcher intentionally skips noscript nodes. Native
    // innerText verifies the fallback that the script-disabled browser renders.
    expect(await page.locator("main").innerText()).toContain(
      "Browse the project, architecture, service and article libraries",
    );
    const engineering = page.locator('[data-nav-group="engineering"]');
    await engineering.locator("summary").click();
    await engineering.locator('a[href="/projects/"]').click();
    await expect(page.locator("h1")).toHaveText("Engineering Portfolio");
  } finally {
    await context.close();
  }
});
