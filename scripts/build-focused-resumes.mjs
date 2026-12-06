/** Generate supplementary, selectable-text PDFs from the factual resume views.
 * Run after build and with the local preview running; then rebuild to copy PDFs.
 * Never writes the original supplied Gokul-Raja-Resume.pdf.
 */
import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
const base = process.env.PORTFOLIO_PREVIEW_URL || "http://127.0.0.1:4321";
await mkdir("public/resume", { recursive: true });
const browser = await chromium.launch();
try {
  const context = await browser.newContext({
    colorScheme: "light",
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  for (const focus of ["architecture", "software", "data"]) {
    await page.goto(`${base}/resume/${focus}/`);
    await page.evaluate(() => document.fonts.ready);
    await page.emulateMedia({ media: "print" });
    await page.evaluate(
      ({ base }) => {
        document.documentElement.dataset.theme = "light";
        for (const a of document.querySelectorAll("a[href]"))
          if (a.href.startsWith(base))
            a.href = a.href.replace(base, "https://gokul-raja.com");
      },
      { base },
    );
    await page.pdf({
      path: `public/resume/Gokul-Raja-${focus}.pdf`,
      format: "A4",
      printBackground: true,
      tagged: true,
      outline: true,
      preferCSSPageSize: true,
      displayHeaderFooter: true,
      headerTemplate: "<span></span>",
      footerTemplate:
        '<div style="font:9px Arial;color:#555;width:100%;margin:0 16mm;display:flex;justify-content:space-between"><span>Gokul Raja · Professional engineering profile</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>',
    });
    console.log(`Generated ${focus} PDF from the documented resume view`);
  }
  await context.close();
} finally {
  await browser.close();
}
