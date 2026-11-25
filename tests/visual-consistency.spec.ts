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
              const title = card.querySelector<HTMLElement>(":scope > h2")!;
              const lead = card.querySelector<HTMLElement>(":scope > p")!;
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
            expect(Math.abs(peer.title - row.title)).toBeLessThan(1);
            expect(Math.abs(peer.lead - row.lead)).toBeLessThan(1);
          }
        }
      }
    }
  });
}

test("equivalent section artwork and typography use consistent sizes across page types", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    const groups: Record<
      string,
      { box: number; image: number; font: string }[]
    > = {};
    for (const route of [
      "/",
      "/about/",
      "/experience/",
      "/education/",
      "/contact/",
      "/documents/",
      "/resume/",
      "/projects/remote-ai-platform/",
      "/services/cloud-architecture-design/",
    ]) {
      await page.goto(route);
      const headings = await page
        .locator(".chapter-heading")
        .evaluateAll((nodes) =>
          nodes.map((node) => {
            const heading = node.querySelector("h2,h3")!,
              art = node.querySelector(".chapter-art")!,
              image = art.querySelector("img")!;
            return {
              role: heading.tagName,
              box: art.getBoundingClientRect().width,
              image: image.getBoundingClientRect().width,
              font: getComputedStyle(heading).fontSize,
            };
          }),
        );
      for (const heading of headings)
        (groups[heading.role] ??= []).push(heading);
    }
    for (const [role, entries] of Object.entries(groups)) {
      expect(entries.length, role).toBeGreaterThan(5);
      expect(
        new Set(entries.map((entry) => entry.box)).size,
        `${role} artwork boxes at ${width}`,
      ).toBe(1);
      expect(
        new Set(entries.map((entry) => entry.image)).size,
        `${role} artwork images at ${width}`,
      ).toBe(1);
      expect(
        new Set(entries.map((entry) => entry.font)).size,
        `${role} typography at ${width}`,
      ).toBe(1);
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
        .locator(".content-grid > .stack")
        .evaluate((column) => {
          const rect = column.getBoundingClientRect();
          return {
            width: rect.width,
            clipped: [
              ...column.querySelectorAll<HTMLElement>(
                "h1, .button, .chapter-art",
              ),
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
