import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1440, height: 1050 },
  deviceScaleFactor: 1,
  colorScheme: "light",
  reducedMotion: "reduce",
});
const out = "docs/screenshots";
await mkdir(out, { recursive: true });
const shots = [];
async function shot(name, route, fullPage = false) {
  await page.goto("http://127.0.0.1:4321" + route);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${out}/${name}.png`, fullPage });
  shots.push({ name, route, width: page.viewportSize().width });
}
await shot("home-light", "/");
await shot("home-light-full", "/", true);
await page.getByLabel("Color theme").selectOption("dark");
await page.screenshot({ path: `${out}/home-dark.png` });
shots.push({ name: "home-dark", route: "/", width: 1440 });
await page.getByLabel("Color theme").selectOption("light");
for (const [name, route] of [
  ["profile", "/about/"],
  ["projects", "/projects/"],
  ["experience", "/experience/"],
  ["skills", "/skills/"],
  ["education", "/education/"],
  ["project-detail", "/projects/aws-engineering-knowledge-chatbot/"],
  ["contact", "/contact/"],
  ["services", "/services/"],
  ["creative", "/creative/"],
  ["resume", "/resume/"],
])
  await shot(name, route);
await page.setViewportSize({ width: 390, height: 844 });
await shot("mobile-home", "/");
await shot("mobile-home-full", "/", true);
await page.getByRole("button", { name: "Open navigation" }).click();
await page.screenshot({ path: `${out}/mobile-navigation.png` });
shots.push({ name: "mobile-navigation", route: "/", width: 390 });
await page.getByLabel("Color theme").selectOption("dark");
await page.getByRole("button", { name: "Close navigation" }).click();
await page.screenshot({ path: `${out}/mobile-dark.png` });
shots.push({ name: "mobile-dark", route: "/", width: 390 });
await writeFile(
  "docs/screenshots/index.json",
  JSON.stringify(shots, null, 2) + "\n",
);
await browser.close();
console.log("Saved", shots.length, "preview screenshots.");
