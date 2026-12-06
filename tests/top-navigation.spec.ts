import { test, expect } from "@playwright/test";

for (const width of [360, 390, 768, 1024, 1280, 1440]) {
  test(`categorized top navigation exposes every section at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 1000 });
    for (const prefix of ["", "/de"]) {
      await page.goto(`${prefix}/`);
      await expect(page.locator(".nav-group")).toHaveCount(4);
      await expect(page.locator(".nav-more")).toHaveCount(0);
      const destinations: Record<string, string[]> = {
        profile: ["about", "experience", "education", "resume"],
        engineering: ["projects", "architecture", "skills", "products"],
        resources: ["insights", "certifications", "documents", "creative"],
        connect: ["services", "contact"],
      };
      for (const [group, routes] of Object.entries(destinations)) {
        const details = page.locator(`[data-nav-group="${group}"]`);
        await expect(details.locator("summary")).toBeVisible();
        await details.locator("summary").click();
        await expect(page.locator(".nav-group[open]")).toHaveCount(1);
        for (const route of routes)
          await expect(
            details.locator(`a[href="${prefix}/${route}/"]`),
          ).toBeVisible();
        const bounds = await details
          .locator(".nav-category-menu")
          .boundingBox();
        expect(bounds!.x).toBeGreaterThanOrEqual(0);
        expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(width + 1);
      }
      await page.mouse.click(2, 200);
      await expect(page.locator(".nav-group[open]")).toHaveCount(0);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
      ).toBe(true);
    }
  });
}

test("top dropdowns support keyboard entry, Escape, route state and return navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  const summary = page.locator('[data-nav-group="engineering"] summary');
  await summary.focus();
  await page.keyboard.press("ArrowDown");
  await expect(
    page.locator('[data-nav-group="engineering"] a').first(),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(summary).toBeFocused();
  await expect(page.locator(".nav-group[open]")).toHaveCount(0);
  await page.keyboard.press("Enter");
  await page
    .locator('[data-nav-group="engineering"] a[href="/architecture/"]')
    .click();
  await expect(page.locator("h1")).toHaveText(
    "Architecture, System Design & Engineering Decisions",
  );
  await expect(page.locator('[data-nav-group="engineering"]')).toHaveClass(
    /group-current/,
  );
  await page.goBack();
  await expect(page.locator("h1")).toHaveText("Gokul Raja");
});

test("expanded mobile categories remain above their panels and header controls dismiss dropdowns", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.locator("#menu-toggle").click();
  for (const id of ["profile", "engineering", "resources", "connect"]) {
    const group = page.locator(`[data-nav-group="${id}"]`);
    await group.locator("summary").click();
    const panel = await group.locator(".nav-category-menu").boundingBox();
    const header = await page.locator(".site-header").boundingBox();
    expect(panel!.y).toBeGreaterThanOrEqual(header!.y + header!.height);
  }
  await page.locator(".language-picker").click();
  await expect(page.locator(".nav-group[open]")).toHaveCount(0);
});
