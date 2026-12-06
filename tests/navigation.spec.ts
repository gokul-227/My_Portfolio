import { test, expect } from "@playwright/test";
import { NAV, allRoutes } from "./routes";

test("top navigation has nine flat links in order and no dropdowns", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const prefix of ["", "/de"]) {
    await page.goto(`${prefix}/`);
    const links = page.locator(".main-nav > a");
    await expect(links).toHaveCount(NAV.length);
    expect(await links.evaluateAll((a) => a.map((l) => l.getAttribute("href")))).toEqual(
      NAV.map(([href]) => `${prefix}${href}`),
    );
    if (!prefix)
      expect(
        (await links.allInnerTexts()).map((t) => t.trim()),
      ).toEqual(NAV.map(([, label]) => label));
    await expect(page.locator(".main-nav details")).toHaveCount(0);
    for (const link of await links.all()) await expect(link).toBeVisible();
  }
});

for (const prefix of ["", "/de"]) {
  test(`exactly one correct nav item is current on every route ${prefix || "en"}`, async ({
    page,
  }) => {
    test.setTimeout(240_000);
    for (const [route, nav] of allRoutes) {
      await page.goto(`${prefix}${route}`);
      const current = page.locator('.main-nav > a[aria-current="page"]');
      if (!nav) {
        await expect(current, route).toHaveCount(0);
        continue;
      }
      await expect(current, route).toHaveCount(1);
      await expect(current, route).toHaveAttribute("href", `${prefix}${nav}`);
    }
  });
}

test("mobile menu opens, closes with Escape, restores focus and navigates", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.locator("#menu-toggle");
  const nav = page.locator("#main-navigation");
  await expect(toggle).toBeVisible();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(nav.locator('a[href="/skills/"]')).toBeHidden();
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(nav.locator('a[href="/skills/"]')).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(toggle).toBeFocused();
  await toggle.click();
  await nav.locator('a[href="/experience/"]').click();
  await expect(page).toHaveURL(/\/experience\/$/);
  await expect(
    page.locator('.main-nav > a[aria-current="page"]'),
  ).toHaveAttribute("href", "/experience/");
});

test("language switch marks the active language and links to the counterpart", async ({
  page,
}) => {
  for (const [route, lang] of [
    ["/experience/", "en"],
    ["/de/experience/", "de"],
  ] as const) {
    await page.goto(route);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(
      page.locator(`.lang-switch a[lang="${lang}"]`),
    ).toHaveAttribute("aria-current", "page");
    await expect(
      page.locator(`.lang-switch a[lang="${lang === "en" ? "de" : "en"}"]`),
    ).not.toHaveAttribute("aria-current", "page");
    await expect(page.locator("[data-language-switch]")).toHaveAttribute(
      "href",
      lang === "en" ? "/de/experience/" : "/experience/",
    );
  }
});

test("theme toggle flips the colour theme and persists across pages", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const html = page.locator("html");
  const before = await html.getAttribute("data-theme");
  await page.locator("#theme-toggle").click();
  const after = before === "dark" ? "light" : "dark";
  await expect(html).toHaveAttribute("data-theme", after);
  await page.goto("/skills/");
  await expect(html).toHaveAttribute("data-theme", after);
  await page.locator("#theme-toggle").click();
  await expect(html).toHaveAttribute("data-theme", before!);
});

test("browser back, forward and refresh keep routes and nav state", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.locator('.main-nav > a[href="/services/"]').click();
  await expect(page).toHaveURL(/\/services\/$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await page.goForward();
  await expect(page).toHaveURL(/\/services\/$/);
  await page.reload();
  await expect(
    page.locator('.main-nav > a[aria-current="page"]'),
  ).toHaveAttribute("href", "/services/");
});
