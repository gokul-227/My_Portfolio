import { test, expect } from "@playwright/test";

for (const width of [390, 1440]) {
  test(`workspace headings, covers and filter controls stay readable at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 1000 });
    for (const theme of ["light", "dark"] as const) {
      await page.emulateMedia({ colorScheme: theme });
      for (const prefix of ["", "/de"]) {
        // These use the shared PageHeading rather than the independent home/about hero.
        for (const route of [
          "projects",
          "architecture",
          "products",
          "services",
          "experience",
          "insights",
        ]) {
          await page.goto(`${prefix}/${route}/`);
          const heading = page.locator(".page-heading h1");
          await expect(heading).toBeVisible();
          const contrast = await heading.evaluate((element) => {
            const color = getComputedStyle(element).color;
            const surface = getComputedStyle(
              element.closest(".page-heading")!,
            ).backgroundColor;
            const luminance = (value: string) => {
              const channels = value
                .match(/[\d.]+/g)!
                .slice(0, 3)
                .map(Number)
                .map((channel) => {
                  const ratio = channel / 255;
                  return ratio <= 0.04045
                    ? ratio / 12.92
                    : ((ratio + 0.055) / 1.055) ** 2.4;
                });
              return (
                channels[0] * 0.2126 +
                channels[1] * 0.7152 +
                channels[2] * 0.0722
              );
            };
            const foreground = luminance(color),
              background = luminance(surface);
            return {
              color,
              surface,
              ratio:
                (Math.max(foreground, background) + 0.05) /
                (Math.min(foreground, background) + 0.05),
            };
          });
          expect(
            contrast.color,
            `${prefix}/${route}/ ${theme}: invisible title`,
          ).not.toBe(contrast.surface);
          expect(
            contrast.ratio,
            `${prefix}/${route}/ ${theme}: heading contrast`,
          ).toBeGreaterThanOrEqual(4.5);
          await expect(
            page.locator(".profile-rail, .network-context, footer nav"),
          ).toHaveCount(0);
        }

        await page.goto(`${prefix}/projects/neobim-cloud-platform/`);
        const cover = await page.locator(".case-study-header").boundingBox();
        const content = await page
          .locator(".network-page-content")
          .boundingBox();
        expect(Math.abs(cover!.x - content!.x)).toBeLessThanOrEqual(1);
        expect(Math.abs(cover!.width - content!.width)).toBeLessThanOrEqual(1);

        for (const route of ["architecture", "insights"]) {
          await page.goto(`${prefix}/${route}/`);
          const controls = await page
            .locator("nav.tag-list > a.tag")
            .evaluateAll((links) =>
              links.map((link) => {
                const rect = link.getBoundingClientRect();
                return {
                  width: rect.width,
                  height: rect.height,
                  right: rect.right,
                };
              }),
            );
          expect(controls.length).toBeGreaterThan(1);
          for (const control of controls) {
            expect(control.height).toBeGreaterThanOrEqual(44);
            expect(control.width).toBeGreaterThanOrEqual(44);
            expect(control.right).toBeLessThanOrEqual(width);
          }
        }
      }
    }
  });
}
