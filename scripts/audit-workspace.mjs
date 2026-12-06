/** Read-only browser audit of every built route and the top-only workspace. */
import { chromium } from "@playwright/test";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
const baseline = JSON.parse(
  await readFile("docs/audit/route-baseline.json", "utf8"),
);
const output = "docs/implementation/browser-audit";
await mkdir(output, { recursive: true });
const browser = await chromium.launch();
const records = [];
const base = process.env.PORTFOLIO_PREVIEW_URL || "http://127.0.0.1:4321";
try {
  // Each browser context owns a theme and viewport; no real form is submitted.
  await Promise.all(
    [390, 1440].flatMap((width) =>
      ["light", "dark"].map(async (theme) => {
        const context = await browser.newContext({
          viewport: { width, height: 1000 },
          colorScheme: theme,
          reducedMotion: "reduce",
        });
        const page = await context.newPage();
        for (const route of baseline) {
          const errors = [];
          const onError = (error) => errors.push(error.message);
          page.on("pageerror", onError);
          const response = await page.goto(base + route.url);
          await page.evaluate(() => document.fonts.ready);
          const checks = await page.evaluate(() => ({
            overflow: document.documentElement.scrollWidth > globalThis.innerWidth + 1,
            h1: document.querySelectorAll("h1").length,
            sideRails: document.querySelectorAll(
              ".profile-rail, .network-context",
            ).length,
            footerNavigation: document.querySelectorAll("footer nav").length,
            mainNavigation: !!document.querySelector(
              ".site-header #main-navigation",
            ),
            brokenImages: [...document.images]
              .filter((img) => img.complete && !img.naturalWidth)
              .map((img) => img.getAttribute("src")),
            observedTheme: document.documentElement.dataset.theme,
            title: document.title,
            canonical: !!document.querySelector("link[rel=canonical]"),
          }));
          const name = `${route.url.replace(/[^a-z0-9]+/gi, "-") || "home"}-${width}-${theme}.jpg`;
          await page.screenshot({
            path: path.join(output, name),
            type: "jpeg",
            quality: 65,
          });
          records.push({
            url: route.url,
            width,
            theme,
            status: response.status(),
            ...checks,
            errors,
            screenshot: name,
          });
          page.off("pageerror", onError);
        }
        await context.close();
      }),
    ),
  );
} finally {
  await browser.close();
}
records.sort(
  (a, b) =>
    a.url.localeCompare(b.url) ||
    a.width - b.width ||
    a.theme.localeCompare(b.theme),
);
await writeFile(
  path.join(output, "results.json"),
  JSON.stringify(records, null, 2) + "\n",
);
const failures = records.filter(
  (r) =>
    r.status !== 200 ||
    r.overflow ||
    r.h1 !== 1 ||
    r.sideRails ||
    r.footerNavigation ||
    !r.mainNavigation ||
    r.brokenImages.length ||
    r.errors.length ||
    r.observedTheme !== r.theme ||
    !r.canonical,
);
await writeFile(
  path.join(output, "index.html"),
  `<!doctype html><html lang="en"><meta charset="utf-8"><title>Portfolio route review</title><style>body{font:14px system-ui;background:#f0f2f5;color:#1c1e21;margin:24px}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px}figure{margin:0;background:white;padding:12px;border-radius:8px}img{width:100%;height:380px;object-fit:contain;object-position:top}figcaption{overflow-wrap:anywhere}</style><h1>Every route · desktop/mobile · light/dark</h1><p>${records.length} checks. ${failures.length} failures. Screenshots are local build evidence.</p><main>${records.map((r) => `<figure><a href="${r.screenshot}"><img loading="lazy" src="${r.screenshot}" alt="${r.url} at ${r.width}px in ${r.theme} mode"></a><figcaption>${r.url} · ${r.width}px · ${r.theme}</figcaption></figure>`).join("")}</main></html>`,
);
console.log(
  JSON.stringify(
    {
      checks: records.length,
      failures: failures.length,
      details: failures.map(
        ({ url, width, theme, overflow, h1, brokenImages, errors }) => ({
          url,
          width,
          theme,
          overflow,
          h1,
          brokenImages,
          errors,
        }),
      ),
    },
    null,
    2,
  ),
);
if (failures.length) process.exitCode = 1;
