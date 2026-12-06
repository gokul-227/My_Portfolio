import { test, expect, type Page } from "@playwright/test";

const ORDER = [
  "home",
  "about",
  "experience",
  "architecture",
  "projects",
  "products",
  "skills",
  "consulting",
  "insights",
];
const GROUPS = ["architecture", "projects", "products", "consulting"];

async function openMobileMenu(page: Page) {
  const toggle = page.locator("#menu-toggle");
  if (await toggle.isVisible()) {
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
  }
}

for (const width of [320, 390, 768, 1024, 1366, 1440, 1920]) {
  test(`primary top navigation exposes all 9 items in order at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 1000 });
    for (const prefix of ["", "/de"]) {
      await page.goto(`${prefix}/`);
      await openMobileMenu(page);
      const items = page.locator(
        ".main-nav > .top-link, .main-nav > .nav-group > summary",
      );
      await expect(items).toHaveCount(9);
      for (let i = 0; i < 9; i++) await expect(items.nth(i)).toBeVisible();
      const ids = await page.$$eval(
        ".main-nav > .top-link, .main-nav > .nav-group",
        (els) =>
          els.map((el) =>
            el instanceof HTMLDetailsElement
              ? el.dataset.navGroup
              : new URL((el as HTMLAnchorElement).href).pathname
                  .replace(/^\/de/, "")
                  .replace(/\//g, "") || "home",
          ),
      );
      expect(ids).toEqual(ORDER);
      await expect(
        page.locator(`.main-nav > .top-link[href="${prefix}/"]`),
      ).toHaveAttribute("aria-current", "page");
      for (const id of GROUPS)
        await expect(
          page.locator(`[data-nav-group="${id}"] summary`),
        ).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
      ).toBe(true);
    }
  });
}

test("right-side actions: search, theme, resume and contact are present", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await expect(page.locator(".site-header a[href='/search/']")).toBeVisible();
  await expect(page.locator("#theme-select")).toBeVisible();
  await expect(page.locator(".site-header .nav-resume")).toHaveAttribute(
    "download",
    /\.pdf$/,
  );
  await page.locator(".site-header .nav-contact").click();
  await expect(page).toHaveURL(/\/contact\/$/);
  await expect(page.locator(".site-header .nav-contact")).toHaveAttribute(
    "aria-current",
    "page",
  );
});

test("top dropdowns support keyboard entry, Escape, route state and return navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  const summary = page.locator('[data-nav-group="architecture"] summary');
  await summary.focus();
  await page.keyboard.press("ArrowDown");
  await expect(
    page.locator('[data-nav-group="architecture"] a').first(),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(summary).toBeFocused();
  await expect(page.locator(".nav-group[open]")).toHaveCount(0);
  await page.keyboard.press("Enter");
  await page
    .locator('[data-nav-group="architecture"] a[href^="/architecture/#"]')
    .click();
  await expect(page).toHaveURL(/\/architecture\//);
  await expect(page.locator('[data-nav-group="architecture"]')).toHaveClass(
    /group-current/,
  );
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await page.goForward();
  await expect(page).toHaveURL(/\/architecture\//);
  await page.reload();
  await expect(page.locator('[data-nav-group="architecture"]')).toHaveClass(
    /group-current/,
  );
});

test("expanded mobile categories remain below the header and header controls dismiss dropdowns", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await openMobileMenu(page);
  for (const id of GROUPS) {
    const group = page.locator(`[data-nav-group="${id}"]`);
    await group.locator("summary").click();
    const panel = await group.locator(".nav-category-menu").boundingBox();
    const header = await page.locator(".site-header").boundingBox();
    expect(panel!.y).toBeGreaterThanOrEqual(header!.y + header!.height);
  }
  await page.locator(".language-picker").click();
  await expect(page.locator(".nav-group[open]")).toHaveCount(0);
});

const PARENTS: Array<[string, string]> = [
  ["/about/", "/about/"],
  ["/certifications/", "/about/"],
  ["/education/", "/about/"],
  ["/creative/", "/about/"],
  ["/experience/", "/experience/"],
  ["/documents/", "/experience/"],
  ["/skills/", "/skills/"],
  ["/insights/", "/insights/"],
];
test("every page highlights exactly one top-level parent", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  for (const [route, parent] of PARENTS) {
    await page.goto(route);
    const current = page.locator(
      ".site-header .main-nav > .top-link.active, .site-header .nav-group.group-current",
    );
    await expect(current).toHaveCount(1);
    await expect(current).toHaveAttribute("href", parent);
  }
  for (const [route, group] of [
    ["/architecture/", "architecture"],
    ["/projects/", "projects"],
    ["/products/remote-ai-platform/", "products"],
    ["/consulting/", "consulting"],
    ["/services/", "consulting"],
  ]) {
    await page.goto(route);
    const current = page.locator(".site-header .nav-group.group-current");
    await expect(current).toHaveCount(1);
    await expect(current).toHaveAttribute("data-nav-group", group);
  }
});
