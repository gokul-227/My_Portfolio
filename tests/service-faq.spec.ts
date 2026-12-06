import { test, expect } from "@playwright/test";

for (const prefix of ["", "/de"]) {
  test(`every service provides keyboard-operable scoped engagement FAQs ${prefix || "en"}`, async ({
    page,
  }) => {
    await page.goto(`${prefix}/services/`);
    const routes = await page
      .locator("[data-service-package] a[href]")
      .evaluateAll((links) => [
        ...new Set(links.map((link) => link.getAttribute("href")!)),
      ]);
    expect(routes).toHaveLength(11);
    for (const route of routes) {
      await page.goto(route);
      const faq = page.locator(".service-faq");
      await expect(faq.getByRole("heading", { level: 2 })).toHaveText(
        prefix
          ? "Häufige Fragen zur Zusammenarbeit"
          : "Common engagement questions",
      );
      const questions = faq.locator("details");
      await expect(questions).toHaveCount(4);
      for (const question of await questions.all()) {
        await expect(question).not.toHaveAttribute("open");
        await question.locator("summary").focus();
        await page.keyboard.press("Enter");
        await expect(question).toHaveAttribute("open", "");
        await expect(question.locator("p").first()).toBeVisible();
        await page.keyboard.press("Enter");
        await expect(question).not.toHaveAttribute("open");
      }
      // Discovery and handover answers use this service's actual guidance.
      expect(await questions.nth(2).locator("li").allTextContents()).toEqual(
        await page
          .locator(".service-aside > section")
          .first()
          .locator("li")
          .allTextContents(),
      );
      expect(await questions.nth(3).locator("li").allTextContents()).toEqual(
        await page
          .locator(".service-acceptance-grid > div")
          .nth(1)
          .locator("li")
          .allTextContents(),
      );
    }
  });
}

test("service answers remain available without JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  try {
    for (const prefix of ["", "/de"]) {
      await page.goto(
        `http://127.0.0.1:4321${prefix}/services/cloud-architecture-design/`,
      );
      const question = page.locator(".service-faq details").nth(2);
      await question.locator("summary").click();
      await expect(question.locator("li").first()).toBeVisible();
    }
  } finally {
    await context.close();
  }
});
