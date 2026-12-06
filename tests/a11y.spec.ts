import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mainRoutes } from "./routes";

for (const theme of ["light", "dark"] as const)
  for (const width of [1440, 390])
    test(`WCAG 2.2 AA: no violations in ${theme} theme at ${width}px`, async ({
      page,
    }) => {
      test.setTimeout(300_000);
      await page.setViewportSize({ width, height: 900 });
      await page.addInitScript((t) => {
        localStorage.setItem("portfolio-theme", t);
      }, theme);
      const routes = [
        ...mainRoutes,
        "/portfolio/neobim-cloud-platform/",
        "/ventures/remote-ai-platform/",
        "/services/cloud-architecture-design/",
      ];
      for (const route of routes) {
        await page.goto(route);
        await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
          .analyze();
        expect(
          results.violations.map((v) => ({
            route,
            id: v.id,
            targets: v.nodes.slice(0, 3).map((n) => n.target.join(" ")),
          })),
        ).toEqual([]);
      }
    });
