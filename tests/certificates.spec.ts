import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("all seven certificate originals preview with native dialog and retain download links", async ({
  page,
}) => {
  await page.goto("/certifications/");
  const links = page.locator(".button[data-cert-preview]");
  await expect(links).toHaveCount(7);
  for (const link of await links.all()) {
    const href = await link.getAttribute("href");
    await link.click();
    const dialog = page.getByRole("dialog", { name: "Certificate preview" });
    await expect(dialog).toBeVisible();
    const preview =
      (await link.getAttribute("data-cert-preview-image")) || href!;
    await expect(dialog.locator("img")).toHaveJSProperty(
      "src",
      new URL(preview, page.url()).href,
    );
    await expect(dialog.locator("iframe")).toHaveCount(0);
    expect(
      await dialog.locator("img").evaluate(async (image) => {
        await (image as HTMLImageElement).decode();
        return (image as HTMLImageElement).naturalWidth > 0;
      }),
    ).toBe(true);
    await expect(
      dialog.getByRole("link", { name: "Download original certificate" }),
    ).toHaveAttribute("href", new URL(href!, page.url()).href);
    await page.keyboard.press("Tab");
    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();
    await expect(link).toBeFocused();
  }
});

test("preview works at 320px and native modal keeps keyboard focus inside", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/certifications/");
  await page.locator(".button[data-cert-preview]").first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  for (let i = 0; i < 5; i++) {
    await page.keyboard.press("Tab");
    expect(
      await dialog.evaluate((node) => node.contains(document.activeElement)),
    ).toBeTruthy();
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBeTruthy();
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await page.getByRole("button", { name: "Close preview" }).click();
  await expect(dialog).not.toBeVisible();
});

test("German preview controls are localized", async ({ page }) => {
  await page.goto("/de/certifications/");
  await page.locator(".button[data-cert-preview]").last().click();
  const dialog = page.getByRole("dialog", { name: "Zertifikatsvorschau" });
  await expect(dialog).toBeVisible();
  await expect(
    dialog.getByRole("button", { name: "Vorschau schließen" }),
  ).toBeVisible();
  await expect(dialog.locator("img")).toHaveAttribute(
    "alt",
    /^Zertifikatsvorschau: /,
  );
});

test("without JavaScript certificates remain direct original links", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:4321/certifications/");
  const links = page.locator(".button[data-cert-preview]");
  await expect(links).toHaveCount(7);
  for (const link of await links.all()) {
    const href = await link.getAttribute("href");
    expect(href).toMatch(/^\/certifications\/.*\.(jpg|pdf)$/);
    expect(
      (await page.request.get(new URL(href!, page.url()).href)).ok(),
    ).toBeTruthy();
  }
  await context.close();
});
