import { test, expect } from "@playwright/test";

for (const width of [320, 768, 1440]) {
  test(`catalog artwork stays inside cards and shared rows align at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const prefix of ["", "/de"]) {
      for (const route of ["services", "creative"]) {
        await page.goto(`${prefix}/${route}/`);
        await page.evaluate(() => document.fonts.ready);
        const rows = await page
          .locator(
            route === "services"
              ? ".service-catalog > article"
              : ".creative-catalog > section",
          )
          .evaluateAll((cards) =>
            cards.map((card) => {
              const panel = card.querySelector<HTMLElement>(
                ".service-visual-top, :scope > .icon-tile",
              )!;
              const title = card.querySelector<HTMLElement>("h2")!;
              const lead = card.querySelector<HTMLElement>("p")!;
              const c = card.getBoundingClientRect(),
                a = panel.getBoundingClientRect();
              const style = getComputedStyle(card);
              return {
                top: c.top,
                title: title.getBoundingClientRect().top,
                lead: lead.getBoundingClientRect().top,
                panelHeight: a.height,
                inside:
                  a.left >= c.left + parseFloat(style.paddingLeft) - 1 &&
                  a.right <= c.right - parseFloat(style.paddingRight) + 1,
                logosInside: [
                  ...panel.querySelectorAll<HTMLElement>(".technology-logo"),
                ].every((logo) => {
                  const r = logo.getBoundingClientRect();
                  return (
                    r.left >= a.left &&
                    r.right <= a.right + 1 &&
                    r.top >= a.top &&
                    r.bottom <= a.bottom + 1
                  );
                }),
              };
            }),
          );
        expect(rows.length).toBeGreaterThan(5);
        for (let index = 0; index < rows.length; index++) {
          const row = rows[index];
          expect(
            row.inside,
            `${prefix}/${route}/ card ${index}: artwork clipped`,
          ).toBe(true);
          expect(
            row.logosInside,
            `${prefix}/${route}/ card ${index}: logo clipped`,
          ).toBe(true);
          expect(Math.abs(row.panelHeight - rows[0].panelHeight)).toBeLessThan(
            1,
          );
          const peer = rows[index + 1];
          if (peer && Math.abs(peer.top - row.top) < 1) {
            expect(
              Math.abs(peer.title - row.title),
              `${prefix}/${route} row ${index}: title start alignment`,
            ).toBeLessThan(1);
            expect(
              Math.abs(peer.lead - row.lead),
              `${prefix}/${route} row ${index}: lead start alignment`,
            ).toBeLessThan(1);
          }
        }
      }
    }
  });
}

test("shared page typography and cards remain visually consistent", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const route of [
      "/",
      "/about/",
      "/experience/",
      "/architecture/",
      "/projects/",
      "/products/",
      "/insights/",
      "/services/",
      "/skills/",
      "/contact/",
    ]) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      const measurements = await page
        .locator("main h1, main h2:not(.sidebar-heading)")
        .evaluateAll((nodes) =>
          nodes.filter((node) => node.checkVisibility()).map((node) => ({
            font: getComputedStyle(node).fontFamily,
            size: parseFloat(getComputedStyle(node).fontSize),
            width: node.getBoundingClientRect().width,
            overflow: node.scrollWidth > node.clientWidth + 1,
          })),
        );
      expect(measurements.length, route).toBeGreaterThan(1);
      expect(
        measurements.every((m) => m.font && m.size >= 16 && !m.overflow),
        route,
      ).toBe(true);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        route,
      ).toBe(true);
    }
  }
});

test("About retains a usable content column and unclipped controls at tablet widths", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [768, 1024, 1280]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const prefix of ["", "/de"]) {
      await page.goto(`${prefix}/about/`);
      await page.evaluate(() => document.fonts.ready);
      const layout = await page
        .locator(".about-layout > .stack")
        .evaluate((column) => {
          const rect = column.getBoundingClientRect();
          return {
            width: rect.width,
            clipped: [
              ...column.querySelectorAll<HTMLElement>("h1,.button"),
            ].some((element) => {
              const r = element.getBoundingClientRect();
              return (
                r.width > 0 &&
                (r.left < rect.left - 1 || r.right > rect.right + 1)
              );
            }),
          };
        });
      expect(layout.width).toBeGreaterThanOrEqual(560);
      expect(layout.clipped).toBe(false);
    }
  }
});
