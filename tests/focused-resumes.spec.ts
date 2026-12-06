import { test, expect } from "@playwright/test";
import { createHash } from "node:crypto";

test("focused resume views expose three distinct PDFs and preserve the original CV", async ({
  page,
  request,
}) => {
  const hashes = new Set<string>();
  for (const prefix of ["", "/de"]) {
    await page.goto(`${prefix}/resume/`);
    for (const focus of ["architecture", "software", "data"]) {
      const href = `/resume/Gokul-Raja-${focus}.pdf`;
      await expect(page.locator(`a[href="${href}"]`)).toHaveAttribute(
        "download",
        "",
      );
      const response = await request.get(href);
      expect(response.status()).toBe(200);
      const bytes = await response.body();
      expect(bytes.subarray(0, 5).toString()).toBe("%PDF-");
      expect(bytes.length).toBeGreaterThan(10_000);
      hashes.add(createHash("sha256").update(bytes).digest("hex"));
      await page.goto(`${prefix}/resume/${focus}/`);
      await expect(page.locator(`a[href="${href}"]`)).toBeVisible();
      await expect(page.locator(".resume-role")).toHaveCount(8);
      await expect(
        page.locator('a[href="/resume/Gokul-Raja-Resume.pdf"]').first(),
      ).toBeVisible();
      await page.goto(`${prefix}/resume/`);
    }
  }
  expect(hashes.size).toBe(3);
});
