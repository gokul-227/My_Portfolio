import { test, expect } from "@playwright/test";
import { readFileSync, readdirSync } from "node:fs";

function htmlFiles(directory: string, prefix = ""): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? htmlFiles(`${directory}/${entry.name}`, `${prefix}${entry.name}/`)
      : entry.name.endsWith(".html")
        ? [`${prefix}${entry.name}`]
        : [],
  );
}
const inventory = htmlFiles("dist");
const routeFor = (file: string) => "/" + file.replace(/index\.html$/, "");
const english = inventory.filter(
  (file) => !file.startsWith("de/") && file !== "404.html",
);

test("architecture, products and insights expose substantive, distinct detail destinations in both languages", async ({
  page,
}) => {
  test.setTimeout(120_000);
  for (const [section, minimum] of [
    ["architecture", 5],
    ["products", 2],
    ["insights", 4],
  ] as const) {
    const details = english.filter(
      (file) =>
        file.startsWith(section + "/") && file !== `${section}/index.html`,
    );
    expect(details.length, section).toBeGreaterThanOrEqual(minimum);
    for (const locale of ["", "/de"]) {
      await page.goto(`${locale}/${section}/`);
      await expect(page.locator("h1")).toHaveCount(1);
      for (const file of details) {
        const route = locale + routeFor(file);
        await expect(
          page.locator(`main a[href="${route}"]`).first(),
        ).toBeVisible();
      }
      const headings = new Set<string>();
      for (const file of details) {
        const route = locale + routeFor(file);
        expect((await page.goto(route))?.status(), route).toBe(200);
        const title = await page.locator("h1").innerText();
        expect(headings.has(title), `Duplicate detail heading: ${route}`).toBe(
          false,
        );
        headings.add(title);
        expect(
          (await page.locator("main").innerText()).split(/\s+/).length,
          route,
        ).toBeGreaterThan(200);
        expect(
          await page.locator("main h2").count(),
          route,
        ).toBeGreaterThanOrEqual(3);
      }
    }
  }
});

test("local site search indexes every content route with matching German destinations and finds work beyond projects", async ({
  page,
  request,
}) => {
  for (const language of ["en", "de"]) {
    const response = await request.get(`/search-index-${language}.json`);
    expect(response.status()).toBe(200);
    const entries = (await response.json()) as {
      url: string;
      title: string;
      text: string;
      category: string;
    }[];
    const prefix = language === "de" ? "/de" : "";
    const expected = english
      .map(routeFor)
      .filter((route) => route !== "/search/")
      .map((route) => prefix + route)
      .sort();
    expect(entries.map((entry) => entry.url).sort()).toEqual(expected);
    expect(new Set(entries.map((entry) => entry.url)).size).toBe(
      entries.length,
    );
    for (const category of [
      "projects",
      "skills",
      "experience",
      "services",
      "architecture",
      "products",
      "insights",
    ])
      expect(
        entries.some((entry) => entry.category === category),
        `${language}: ${category}`,
      ).toBe(true);
    await page.goto(`${prefix}/search/?q=Iceberg`);
    const input = page.locator('main input[type="search"]');
    await expect(input).toHaveValue("Iceberg");
    await expect(
      page.locator(`main a[href^="${prefix}/projects/"]`).first(),
    ).toBeVisible();
    await input.fill("__no_possible_portfolio_match_7861__");
    await expect(
      page.locator(`main a[href^="${prefix}/projects/"]`),
    ).toHaveCount(0);
    await input.fill("metadata");
    await expect(
      page.locator(`main a[href^="${prefix}/insights/"]`).first(),
    ).toBeVisible();
  }
});

test("contact deep links reveal the correct journey and unpublished forms honestly retain email fallback", async ({
  page,
}) => {
  const enabled = /contactFormsEnabled\s*=\s*true/.test(
    readFileSync("src/data/contactBriefs.ts", "utf8"),
  );
  for (const prefix of ["", "/de"]) {
    for (const journey of ["hiring", "consulting", "founder"]) {
      await page.goto(`${prefix}/contact/#${journey}-inquiry`);
      const details = page.locator(`#${journey}-inquiry`);
      await expect(details).toHaveAttribute("open", "");
      const form = details.locator("form");
      await expect(form).toHaveAttribute("method", "post");
      expect(await form.getAttribute("action")).toMatch(
        /^https:\/\/script\.google\.com\/macros\/s\//,
      );
      await expect(form.locator('[name="journey"]')).toHaveValue(journey);
      await expect(form.locator('[name="language"]')).toHaveValue(
        prefix ? "de" : "en",
      );
      await expect(form.locator('[name="consent"]')).toHaveAttribute(
        "required",
        "",
      );
      if (!enabled) {
        await expect(form.locator('button[type="submit"]')).toBeDisabled();
        await expect(page.locator(".contact-service-notice")).toBeVisible();
      } else await expect(form.locator('button[type="submit"]')).toBeEnabled();
      await expect(
        page.locator('main a[href="mailto:contact@gokul-raja.com"]').first(),
      ).toBeVisible();
    }
    await page.goto(`${prefix}/contact/`);
    await page.evaluate(() => {
      location.hash = "consulting-inquiry";
    });
    await expect(page.locator("#consulting-inquiry")).toHaveAttribute(
      "open",
      "",
    );
  }
});

test("release HTML preserves public contact privacy, structured metadata and isolated Hosting targets", () => {
  const config = JSON.parse(readFileSync("firebase.json", "utf8"));
  expect(config.hosting.site).toBe("gokul-raja-com");
  expect(config.hosting.public).toBe("dist");
  const headers = config.hosting.headers.find(
    (rule: { source: string }) => rule.source === "**",
  ).headers as { key: string; value: string }[];
  for (const name of [
    "X-Content-Type-Options",
    "Referrer-Policy",
    "X-Frame-Options",
    "Permissions-Policy",
  ])
    expect(headers.some((header) => header.key === name)).toBe(true);
  for (const file of inventory) {
    const html = readFileSync(`dist/${file}`, "utf8");
    expect(html, file).not.toMatch(/[a-z0-9._%+-]+@gmail\.com/i);
    expect(html, file).not.toMatch(
      /BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY|AIza[0-9A-Za-z_-]{30,}/,
    );
    expect(html, file).toContain('rel="canonical"');
    expect(html, file).toContain('hreflang="de"');
    expect(html, file).toContain("application/ld+json");
  }
});

test("homepage connects founder evidence and engineering process to distinct contact journeys in both languages", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  for (const prefix of ["", "/de"]) {
    await page.goto(`${prefix}/`);
    const hero = page.locator(".executive-hero");
    const bounds = await hero.boundingBox();
    expect(
      bounds?.width,
      "Executive opening must use the page width rather than a narrow social feed",
    ).toBeGreaterThan(1000);
    await expect(
      page.locator("main .social-shortcuts, main .social-right-rail"),
    ).toHaveCount(0);
    await expect(
      hero.locator(`a[href="${prefix}/contact/#consulting-inquiry"]`),
    ).toBeVisible();
    await expect(hero.locator(`a[href="${prefix}/projects/"]`)).toBeVisible();
    const founder = page.locator("#work-feed");
    for (const slug of ["remote-ai-platform", "meet-date-party"]) {
      const link = founder
        .locator(`a[href="${prefix}/products/${slug}/"]`)
        .first();
      await expect(link).toBeVisible();
      await link.click();
      await expect(page.locator("h1")).toHaveCount(1);
      await page.goBack();
      await expect(founder).toBeVisible();
    }
    await expect(page.locator("#engineering-approach li")).toHaveCount(9);
    await page
      .locator(`.feed-end a[href="${prefix}/contact/#hiring-inquiry"]`)
      .click();
    await expect(page.locator("#hiring-inquiry")).toHaveAttribute("open", "");
    await page.goBack();
    await page
      .locator(`.feed-end a[href="${prefix}/contact/#founder-inquiry"]`)
      .click();
    await expect(page.locator("#founder-inquiry")).toHaveAttribute("open", "");
  }
});

test("every published content page fits desktop, tablet and mobile in both languages", async ({
  page,
}) => {
  test.setTimeout(180_000);
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const prefix of ["", "/de"]) {
      for (const file of english) {
        const route = prefix + routeFor(file);
        expect((await page.goto(route))?.status(), route).toBe(200);
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth + 1,
          ),
          `${route} at ${width}px`,
        ).toBe(true);
        if (file === "index.html") {
          const layout = await page.evaluate(() => ({
            headingWidths: [
              ...document.querySelectorAll(".section-bar .chapter-heading h2"),
            ]
              .filter((node) => (node.textContent?.length || 0) > 35)
              .map((node) => node.getBoundingClientRect().width),
            clippedActions: [
              ...document.querySelectorAll(".profile-actions a"),
            ].filter((node) => {
              const rect = node.getBoundingClientRect();
              const parent = node.parentElement!.getBoundingClientRect();
              return (
                rect.left < parent.left - 1 || rect.right > parent.right + 1
              );
            }).length,
          }));
          expect(layout.clippedActions, route).toBe(0);
          for (const width of layout.headingWidths)
            expect(width, route).toBeGreaterThan(130);
          await page.locator("img").evaluateAll(async (images) => {
            await Promise.all(
              images.map(async (node) => {
                const image = node as HTMLImageElement;
                image.loading = "eager";
                await image.decode();
              }),
            );
          });
          await page.screenshot({
            path: `/tmp/portfolio-completion-${prefix ? "de" : "en"}-${width}.png`,
            fullPage: true,
          });
        }
      }
    }
  }
});
