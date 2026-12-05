import { test, expect } from "@playwright/test";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { parse } from "parse5";

const projects = JSON.parse(readFileSync("src/data/projects.json", "utf8")) as {
  slug: string;
  title: string;
  category: string;
}[];
const roles = JSON.parse(readFileSync("src/data/experience.json", "utf8")) as {
  slug: string;
  organization: string;
}[];
const serviceSource = readFileSync("src/data/profile.ts", "utf8")
  .split("export const services = [")[1]
  .split("export const ")[0];
const services = Array.from(
  serviceSource.matchAll(/slug: "([^"]+)"/g),
  (match) => match[1],
);
function builtHtmlFiles(directory: string, prefix = ""): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const relative = `${prefix}${entry.name}`;
    return entry.isDirectory()
      ? builtHtmlFiles(`${directory}/${entry.name}`, `${relative}/`)
      : entry.name.endsWith(".html")
        ? [relative]
        : [];
  });
}
const builtFiles = builtHtmlFiles("dist");
const englishFiles = builtFiles.filter(
  (file) => !file.startsWith("de/") && file !== "404.html",
);
const routeFor = (file: string) => "/" + file.replace(/index\.html$/, "");
const routes = englishFiles.map(routeFor).sort();

const german = Object.assign(
  {},
  ...readdirSync("src/i18n/de")
    .filter((file) => file.endsWith(".json"))
    .map((file) => JSON.parse(readFileSync(`src/i18n/de/${file}`, "utf8"))),
) as Record<string, string>;
const normalize = (value: string) => value.replace(/\s+/g, " ").trim();

test("every built source page has a German counterpart and no untranslated English prose", () => {
  expect(routes.length).toBeGreaterThanOrEqual(43);
  expect(projects.length).toBeGreaterThanOrEqual(20);
  expect(services.length).toBeGreaterThanOrEqual(11);
  for (const route of [
    "/architecture/",
    "/products/",
    "/insights/",
    "/search/",
  ])
    expect(routes).toContain(route);
  expect(
    builtFiles
      .filter((file) => file.startsWith("de/"))
      .map((file) => file.slice(3))
      .sort(),
  ).toEqual(builtFiles.filter((file) => !file.startsWith("de/")).sort());
  for (const project of projects)
    expect(routes).toContain(`/projects/${project.slug}/`);
  for (const service of services)
    expect(routes).toContain(`/services/${service}/`);
  for (const route of [...routes, "/404.html"]) {
    const relative = route.endsWith(".html")
      ? route.slice(1)
      : `${route.slice(1)}index.html`;
    for (const prefix of ["", "de/"])
      expect(
        existsSync(`dist/${prefix}${relative}`),
        `${prefix}${relative}`,
      ).toBe(true);
    const html = readFileSync(`dist/de/${relative}`, "utf8");
    const texts: string[] = [];
    const walk = (
      node:
        | ReturnType<typeof parse>
        | {
            nodeName: string;
            value?: string;
            tagName?: string;
            childNodes?: unknown[];
          },
      excluded = false,
    ) => {
      const current = node as {
        nodeName: string;
        value?: string;
        tagName?: string;
        childNodes?: (typeof node)[];
      };
      const skip =
        excluded ||
        ["script", "style", "code", "pre", "kbd", "samp"].includes(
          current.tagName || "",
        );
      if (!skip && current.nodeName === "#text")
        texts.push(normalize(current.value || ""));
      for (const child of current.childNodes || []) walk(child, skip);
    };
    walk(parse(html));
    const rendered = new Set(texts);
    for (const [english, translation] of Object.entries(german)) {
      if (english.split(/\s+/).length < 12) continue;
      const englishFunctionWords =
        english.match(
          /\b(the|this|that|with|and|from|while|through|rather|which|where|was|were|uses|provides)\b/gi,
        ) || [];
      if (englishFunctionWords.length < 3) continue;
      expect(translation, `Untranslated dictionary prose: ${english}`).not.toBe(
        english,
      );
      expect(
        rendered.has(english),
        `English prose retained on /de${route}: ${english}`,
      ).toBe(false);
    }
  }
});

test("every English and German route has matching language, canonical, hreflang and top language switch", async ({
  page,
}) => {
  // Iterates every route in both locales; exceeds the 60s default on CI runners.
  test.setTimeout(240_000);
  for (const route of routes) {
    for (const locale of ["en", "de"] as const) {
      const localized = locale === "de" ? `/de${route}` : route;
      expect((await page.goto(localized))?.status(), localized).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.locator("h1")).toHaveCount(1);
      for (const language of ["en", "de"]) {
        const link = page.locator(`[data-header-language="${language}"]`);
        await expect(link).toBeVisible();
        await expect(link).toHaveText(language.toUpperCase());
        await expect(link).toHaveAttribute(
          "href",
          `${language === "de" ? "/de" : ""}${route}`,
        );
        if (language === locale)
          await expect(link).toHaveAttribute("aria-current", "page");
        else await expect(link).not.toHaveAttribute("aria-current", "page");
      }
      const monogram = page.locator(".brand img");
      await expect(monogram).toHaveAttribute(
        "src",
        "/images/brand/gr-monogram.svg",
      );
      await expect
        .poll(() =>
          monogram.evaluate(
            (node) =>
              (node as HTMLImageElement).complete &&
              (node as HTMLImageElement).naturalWidth > 0,
          ),
        )
        .toBe(true);
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
        "content",
        `https://gokul-raja.com/images/${locale === "de" ? "social-card-de.png" : "social-card.png"}`,
      );
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        `https://gokul-raja.com${localized}`,
      );
      for (const language of ["en", "de"])
        await expect(
          page.locator(`link[rel="alternate"][hreflang="${language}"]`),
        ).toHaveAttribute(
          "href",
          `https://gokul-raja.com${language === "de" ? "/de" : ""}${route}`,
        );
      await expect(page.locator("[data-language-switch]")).toHaveAttribute(
        "href",
        locale === "de" ? route : `/de${route}`,
      );
      await expect(page.locator("[data-language-switch]")).toHaveAttribute(
        "lang",
        locale === "de" ? "en" : "de",
      );
    }
  }
});

test("German project filtering supports translated text, technology search, counts and reset", async ({
  page,
}) => {
  await page.goto("/de/projects/");
  const cards = page.locator("[data-project]:visible");
  await expect(cards).toHaveCount(12);
  await page.locator("#more-projects").click();
  await expect(cards).toHaveCount(projects.length);
  await page.locator('[data-filter="enterprise"]').click();
  await expect(cards).toHaveCount(
    projects.filter((project) => project.category === "Enterprise").length,
  );
  await page.locator('[data-filter="personal"]').click();
  await expect(cards).toHaveCount(
    projects.filter((project) => project.category === "Personal").length,
  );
  await page.locator('[data-filter="all"]').click();
  const project = projects.find(
    (project) => project.slug === "aws-engineering-knowledge-chatbot",
  )!;
  const query = german[project.title];
  expect(query).toBeTruthy();
  await page.locator("#project-search").fill(query);
  await expect(cards).toHaveCount(1);
  await expect(
    cards.locator(`a[href="/de/projects/${project.slug}/"]`).first(),
  ).toBeVisible();
  await expect(page.locator("#results-count")).toHaveText("1 Projekt");
  await page.goto(`/de/projects/?q=${encodeURIComponent(query)}`);
  await expect(page.locator("#project-search")).toHaveValue(query);
  await expect(cards).toHaveCount(1);
  await page.locator("#project-search").fill("__kein_projekt__");
  await expect(cards).toHaveCount(0);
  await expect(page.locator("#empty-projects")).toBeVisible();
  await page.locator("#reset-projects").click();
  await expect(cards).toHaveCount(projects.length);
  await expect(page.locator("#results-count")).toHaveText(
    `${projects.length} Projekte`,
  );
  await page.locator("#project-search").fill("FAISS");
  await expect(cards).toHaveCount(1);
});

test("German employer document requests preserve company selection and German endpoint language", async ({
  page,
}) => {
  for (const role of roles) {
    await page.goto(`/de/documents/?company=${role.slug}`);
    await expect(page.locator("#document-company")).toHaveValue(role.slug);
    const link = page.locator("#document-request-link");
    const endpoint = await link.getAttribute("data-endpoint");
    const href = await link.getAttribute("href");
    expect(href).toBeTruthy();
    if (endpoint) {
      const target = new URL(href!);
      expect(target.searchParams.get("company")).toBe(role.slug);
      expect(target.searchParams.get("lang")).toBe("de");
    } else expect(href).toMatch(/^mailto:/);
  }
  // Exercise the configured endpoint branch without sending a request or contacting a third party.
  await page
    .locator("#document-request-link")
    .evaluate((element) =>
      element.setAttribute(
        "data-endpoint",
        "https://example.com/document-request",
      ),
    );
  await page.locator("#document-company").selectOption(roles[0].slug);
  const target = new URL(
    (await page.locator("#document-request-link").getAttribute("href"))!,
  );
  expect(target.searchParams.get("company")).toBe(roles[0].slug);
  expect(target.searchParams.get("lang")).toBe("de");
});

test("German mobile menu updates accessible state and manual theme persists across languages", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/de/");
  const toggle = page.locator("#menu-toggle");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  const closedLabel = await toggle.getAttribute("aria-label");
  expect(closedLabel).toBeTruthy();
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(toggle).not.toHaveAttribute("aria-label", closedLabel!);
  await page.keyboard.press("Escape");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(toggle).toHaveAttribute("aria-label", closedLabel!);
  await expect(toggle).toBeFocused();
  await page.locator("#theme-select").selectOption("dark");
  await page.locator("[data-language-switch]").click();
  await expect(page).toHaveURL("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.locator("[data-language-switch]").click();
  await expect(page).toHaveURL("/de/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("both language profiles disclose the confirmed EU Blue Card and German B1 level", async ({
  page,
}) => {
  for (const [route, card] of [
    ["/contact/", /EU Blue Card holder/],
    ["/de/contact/", /Blauen Karte EU/],
  ] as const) {
    await page.goto(route);
    await expect(page.locator("main")).toContainText(card);
    await expect(page.locator("main")).toContainText(/B1/);
  }
});

test("German contact, creative and service email briefs use German subjects and body text", async ({
  page,
}) => {
  for (const route of [
    "/de/contact/",
    "/de/creative/",
    ...services.map((slug) => `/de/services/${slug}/`),
  ]) {
    await page.goto(route);
    const links = await page
      .locator('main a[href^="mailto:"]')
      .evaluateAll((anchors) =>
        anchors.map((anchor) => anchor.getAttribute("href")!),
      );
    const briefs = links
      .map((href) => new URL(href))
      .filter((url) => url.searchParams.has("body"));
    expect(briefs.length, route).toBeGreaterThan(0);
    for (const brief of briefs) {
      const subject = brief.searchParams.get("subject") || "";
      const body = brief.searchParams.get("body") || "";
      expect(subject.trim()).not.toBe("");
      expect(body).not.toMatch(
        /Hello Gokul|I would like|Our objective|Current system|Expected delivery|Goal and audience|Problem to solve|Company and role|My preferred time/,
      );
      expect(subject).not.toMatch(
        /project discussion|project brief|engineering opportunity|engineering consultation/,
      );
      expect(body).toMatch(
        /Hallo|Ziel|Unternehmen|Projekt|System|Zeit|Material|Vorhaben|Aufgabe/,
      );
    }
  }
  await page.setViewportSize({ width: 320, height: 844 });
  for (const route of ["/", "/de/"]) {
    await page.goto(route);
    for (const language of ["en", "de"])
      await expect(
        page.locator(`[data-header-language="${language}"]`),
      ).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
});
