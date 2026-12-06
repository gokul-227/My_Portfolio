import { test, expect } from "@playwright/test";
import { allRoutes, mainRoutes } from "./routes";

const WIDTHS = [320, 390, 768, 1024, 1440];

test("every route loads with one h1, no errors and no broken eager images", async ({
  page,
}) => {
  test.setTimeout(300_000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(`${page.url()}: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(`${page.url()}: ${m.text()}`);
  });
  for (const prefix of ["", "/de"])
    for (const [route] of allRoutes) {
      const url = `${prefix}${route}`;
      const response = await page.goto(url);
      expect(response?.status(), url).toBe(200);
      await expect(page.locator("h1"), url).toHaveCount(1);
      const broken = await page.evaluate(() =>
        [...document.images]
          .filter((i) => i.loading !== "lazy" && i.complete && i.naturalWidth === 0)
          .map((i) => i.src),
      );
      expect(broken, url).toEqual([]);
    }
  expect(errors).toEqual([]);
});

for (const width of WIDTHS)
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    test.setTimeout(240_000);
    await page.setViewportSize({ width, height: 900 });
    for (const [route] of allRoutes) {
      await page.goto(route);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, `${route} at ${width}px`).toBeLessThanOrEqual(1);
    }
  });

test("profile photo appears only once, on the home page", async ({ page }) => {
  const photo = 'img[src*="gokul-raja.webp"]';
  for (const prefix of ["", "/de"]) {
    await page.goto(`${prefix}/`);
    await expect(page.locator(photo)).toHaveCount(1);
    for (const route of mainRoutes.filter((r) => r !== "/")) {
      await page.goto(`${prefix}${route}`);
      await expect(page.locator(photo), `${prefix}${route}`).toHaveCount(0);
    }
  }
});

test("unknown routes return the custom 404 page", async ({ request }) => {
  const response = await request.get("/does-not-exist/");
  expect(response.status()).toBe(404);
});
