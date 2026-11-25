import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("skill categories retain their complete toolkit and reveal practice through keyboard disclosures", async ({
  page,
}) => {
  for (const prefix of ["", "/de"]) {
    await page.goto(`${prefix}/skills/`);
    const categories = page.locator("[data-skill-category]");
    await expect(categories).toHaveCount(14);
    await expect(page.locator(".cloud-skill")).toHaveCount(4);
    for (const category of await categories.all()) {
      const toolkit = category.locator("[data-skill-disclosure]");
      await expect(toolkit).not.toHaveAttribute("open", "");
      expect(await toolkit.locator(".badge").count()).toBeGreaterThan(5);
      await expect(toolkit.locator(".badge").first()).toBeHidden();
      await toolkit.locator("summary").focus();
      await page.keyboard.press("Enter");
      await expect(toolkit).toHaveAttribute("open", "");
      await expect(toolkit.locator(".badge").first()).toBeVisible();
      await page.keyboard.press("Enter");
      await expect(toolkit).not.toHaveAttribute("open", "");
      const practice = category.locator(".skill-application");
      if (await practice.count()) {
        await practice.locator("summary").click();
        await expect(
          practice.locator(".skill-evidence-links a").first(),
        ).toBeVisible();
      }
    }
  }
});

test("all eleven visual service cards preserve expandable work packages and detail navigation", async ({
  page,
}) => {
  for (const prefix of ["", "/de"]) {
    await page.goto(`${prefix}/services/`);
    const packages = page.locator("[data-service-package]");
    await expect(packages).toHaveCount(11);
    for (const card of await packages.all()) {
      await expect(card.locator(".technology-band")).toBeVisible();
      const disclosure = card.locator("details");
      await expect(disclosure.locator("li").first()).toBeHidden();
      await disclosure.locator("summary").click();
      await expect(disclosure.locator("li").first()).toBeVisible();
      await expect(
        card.locator('a[href^="' + prefix + '/services/"]'),
      ).toHaveCount(1);
    }
  }
  await page.goto("/services/cloud-architecture-design/");
  expect(await page.locator(".visual-timeline li").count()).toBeGreaterThan(2);
  await expect(page.locator(".visual-acceptance > div")).toHaveCount(2);
});

test("technology marks load locally and reduced motion disables decorative motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const route of [
    "/skills/",
    "/services/",
    "/services/cloud-architecture-design/",
    "/de/skills/",
  ]) {
    await page.goto(route);
    const logos = page.locator(".technology-band img");
    expect(await logos.count()).toBeGreaterThan(0);
    for (const logo of await logos.all()) {
      await logo.scrollIntoViewIfNeeded();
      await expect(logo).toHaveAttribute("alt", "");
      expect(await logo.getAttribute("src")).toMatch(/^\/images\//);
      await expect
        .poll(() =>
          logo.evaluate(
            (node) =>
              (node as HTMLImageElement).complete &&
              (node as HTMLImageElement).naturalWidth > 0,
          ),
        )
        .toBe(true);
    }
    const motion = await page
      .locator(".technology-medallion, .visual-service, .visual-skill")
      .evaluateAll((nodes) =>
        nodes.map((node) => {
          const style = getComputedStyle(node);
          return {
            animation: style.animationName,
            transition: style.transitionDuration,
            transform: style.transform,
          };
        }),
      );
    for (const style of motion)
      expect(style).toEqual({
        animation: "none",
        transition: "0s",
        transform: "none",
      });
  }
});

test("enhanced German skills and services remain accessible and fit a narrow screen", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 844 });
  for (const route of [
    "/de/skills/",
    "/de/services/",
    "/de/services/cloud-architecture-design/",
  ]) {
    await page.goto(route);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(
      result.violations.map((item) => ({
        id: item.id,
        nodes: item.nodes.map((node) => node.target),
      })),
      route,
    ).toEqual([]);
  }
});
