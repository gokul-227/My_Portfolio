import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFileSync } from "node:fs";
const projects = JSON.parse(readFileSync("src/data/projects.json", "utf8")) as {
  slug: string;
  title: string;
  category: "Enterprise" | "Personal";
}[];
const routes = [
  "/",
  "/about/",
  "/experience/",
  "/projects/",
  "/skills/",
  "/education/",
  "/contact/",
  "/resume/",
  "/services/",
  "/creative/",
  "/services/cloud-architecture-design/",
  ...projects.map((p) => `/projects/${p.slug}/`),
];

test("every route renders without console errors, missing assets or broken images", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("response", (r) => {
    if (r.url().startsWith("http://127.0.0.1:4321") && r.status() >= 400)
      errors.push(`${r.status()} ${r.url()}`);
  });
  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await page.locator("footer").scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        page
          .locator("img")
          .evaluateAll((images) =>
            images.every(
              (i) =>
                (i as HTMLImageElement).complete &&
                (i as HTMLImageElement).naturalWidth > 0,
            ),
          ),
      )
      .toBe(true);
  }
  expect(errors).toEqual([]);
});

test("all project filters, search, empty state and reset work together", async ({
  page,
}) => {
  await page.goto("/projects/");
  await expect(page.locator("[data-project]:visible")).toHaveCount(
    projects.length,
  );
  await page.getByRole("button", { name: "Personal", exact: true }).click();
  await expect(page.locator("[data-project]:visible")).toHaveCount(
    projects.filter((project) => project.category === "Personal").length,
  );
  await page.getByRole("button", { name: "Enterprise", exact: true }).click();
  await expect(page.locator("[data-project]:visible")).toHaveCount(
    projects.filter((project) => project.category === "Enterprise").length,
  );
  await page
    .getByLabel("Search projects", { exact: true })
    .fill("not-a-project");
  await expect(page.getByText("No matching projects")).toBeVisible();
  await page.getByRole("button", { name: "Reset filters" }).click();
  await expect(page.locator("[data-project]:visible")).toHaveCount(
    projects.length,
  );
  await page.getByLabel("Search projects", { exact: true }).fill("chatbot");
  await expect(page.locator("[data-project]:visible")).toHaveCount(1);
  await expect(page.getByRole("status")).toHaveText("1 project");
  await page.goto("/");
  await page
    .getByLabel("Search projects and technologies", { exact: true })
    .fill("chatbot");
  await page
    .getByLabel("Search projects and technologies", { exact: true })
    .press("Enter");
  await expect(page).toHaveURL(/projects\/\?q=chatbot/);
  await expect(page.getByLabel("Search projects", { exact: true })).toHaveValue(
    "chatbot",
  );
  await expect(page.locator("[data-project]:visible")).toHaveCount(1);
});

test("theme follows system, persists manual choice and responds to system changes", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByLabel("Color theme").selectOption("light");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "About", exact: true })
    .click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByLabel("Color theme").selectOption("system");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.emulateMedia({ colorScheme: "light" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("mobile menu opens, closes with Escape and navigates", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.locator("#menu-toggle");
  await expect(
    page.getByRole("navigation", { name: "Main navigation" }),
  ).toBeHidden();
  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(menu).toBeFocused();
  await menu.click();
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Experience" })
    .click();
  await expect(page).toHaveURL(/\/experience\//);
  await expect(
    page.getByRole("heading", {
      name: "Platform engineering. Enterprise delivery.",
    }),
  ).toBeVisible();
});

test("resume is the exact approved file and all seven roles are retained", async ({
  page,
  request,
}) => {
  const response = await request.get("/resume/Gokul-Raja-Resume.pdf");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/pdf");
  expect(await response.body()).toEqual(
    readFileSync("public/resume/Gokul-Raja-Resume.pdf"),
  );
  await page.goto("/");
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.locator("a.nav-resume").click(),
  ]);
  expect(download.suggestedFilename()).toBe("Gokul-Raja-Resume.pdf");
  await page.goto("/experience/");
  for (const name of [
    "neoBIM",
    "NatWest",
    "eClerx",
    "Aligned Automation",
    "Infosys",
    "IBM",
    "IPrimed",
  ])
    await expect(
      page
        .locator(".experience-top p")
        .filter({ hasText: new RegExp("^" + name) }),
    ).toHaveCount(1);
});

for (const theme of ["light", "dark"] as const) {
  test(`WCAG automated accessibility in ${theme} theme across primary pages`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: theme });
    for (const route of [
      "/",
      "/about/",
      "/experience/",
      "/projects/",
      "/skills/",
      "/education/",
      "/contact/",
      "/services/",
      "/creative/",
      "/services/cloud-architecture-design/",
      "/resume/",
      "/projects/aws-engineering-knowledge-chatbot/",
    ]) {
      await page.goto(route);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(
        results.violations.map((v) => ({
          id: v.id,
          description: v.description,
          nodes: v.nodes.map((n) => n.target),
        })),
        `${theme} ${route}`,
      ).toEqual([]);
    }
  });
}

for (const width of [320, 390, 768, 1024, 1440, 1920]) {
  test(`layouts fit ${width}px across main pages and a case study`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of [
      "/",
      "/about/",
      "/projects/",
      "/experience/",
      "/skills/",
      "/education/",
      "/contact/",
      "/resume/",
      "/services/",
      "/creative/",
      "/projects/inhouse-cloud-archival-solution/",
    ]) {
      await page.goto(route);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        route,
      ).toBe(true);
    }
  });
}

test("keyboard skip link reaches main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main")).toBeFocused();
});

test("private project repositories are identified without sending visitors to inaccessible links", async ({
  page,
}) => {
  await page.goto("/projects/aws-engineering-knowledge-chatbot/");
  await expect(
    page.getByText("Source code is held in a private repository."),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "View on GitHub" })).toHaveCount(
    0,
  );
  await page.goto("/projects/aws-lakehouse-conversational-analytics/");
  await expect(
    page.getByRole("link", { name: "View on GitHub" }),
  ).toHaveAttribute(
    "href",
    "https://github.com/gokul-227/AWS-Lakehouse-Conversational-Analytics",
  );
});

for (const theme of ["light", "dark"] as const) {
  test(`mobile accessibility and expanded navigation in ${theme} theme`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ colorScheme: theme });
    for (const route of [
      "/",
      "/about/",
      "/experience/",
      "/projects/",
      "/skills/",
      "/education/",
      "/contact/",
      "/resume/",
      "/services/",
      "/creative/",
    ]) {
      await page.goto(route);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(
        results.violations.map((v) => ({
          id: v.id,
          nodes: v.nodes.map((n) => n.target),
        })),
        route,
      ).toEqual([]);
    }
    await page.locator("#menu-toggle").click();
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(results.violations.map((v) => v.id)).toEqual([]);
  });
}

test("current role and new engineering projects are represented with complete case studies", async ({
  page,
}) => {
  await page.goto("/experience/");
  const role = page.locator(".experience-card").filter({ hasText: "neoBIM" });
  await expect(role).toHaveCount(1);
  await expect(
    role.getByRole("heading", {
      name: "Senior Data Platform Engineer & Senior Cloud Solution Architect",
    }),
  ).toBeVisible();
  await expect(
    role.getByText("1 July 2026 – Present", { exact: true }),
  ).toBeVisible();
  for (const slug of [
    "neobim-cloud-platform",
    "pliera-platform",
    "remote-ai-platform",
    "followers-only",
  ]) {
    const project = projects.find((item) => item.slug === slug)!;
    const response = await page.goto(`/projects/${slug}/`);
    expect(response?.status()).toBe(200);
    await expect(
      page.getByRole("heading", { level: 1, name: project.title, exact: true }),
    ).toBeVisible();
    await expect(page.locator(".detail-sections section")).not.toHaveCount(0);
  }
});

test("contact offers marketplace profiles and a real 30-minute booking path", async ({
  page,
}) => {
  await page.goto("/contact/");
  await expect(
    page.getByRole("link", { name: "View Upwork profile", exact: true }),
  ).toHaveAttribute(
    "href",
    "https://www.upwork.com/freelancers/~01581c84c6480f2fbd?mp_source=share",
  );
  await expect(
    page.getByRole("link", { name: "View Fiverr profile", exact: true }),
  ).toHaveAttribute("href", "https://www.fiverr.com/s/gD7G4a9");
  const booking = page.locator("[data-booking-link]");
  const bookingTarget = await booking.getAttribute("href");
  expect(bookingTarget).toBeTruthy();
  expect(["calendar.google.com", "calendar.app.google"]).toContain(
    new URL(bookingTarget!).hostname,
  );
  await expect(
    page.getByText("Google Meet · 30 minutes", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Monday–Friday, 10:00–16:00", { exact: true }),
  ).toBeVisible();
  await expect(page.getByText(/Europe\/Berlin · adjusts/)).toBeVisible();
  await expect(
    page.getByRole("link", { name: "gokul.227.r@gmail.com", exact: true }),
  ).toHaveAttribute("href", "mailto:gokul.227.r@gmail.com");
});

test("profile identity and current professional summary remain visible on the homepage", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Gokul Raja",
  );
  await expect(page.getByAltText(/Gokul Raja/).first()).toHaveAttribute(
    "src",
    "/images/gokul-raja.webp",
  );
  await expect(page.getByText(/neoBIM/).first()).toBeVisible();
});
