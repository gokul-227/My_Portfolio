import { readFile, writeFile } from "node:fs/promises";
import { chromium } from "playwright";
import sharp from "sharp";
const projects = JSON.parse(await readFile("src/data/projects.json", "utf8"));
const settings = [
  [
    "neobim-cloud-platform",
    "cloud",
    ["aws.png", "python.svg", "postgresql.png"],
    "#267f87",
  ],
  [
    "pliera-platform",
    "desktop",
    ["react.svg", "typescript.svg", "postgresql.png"],
    "#386ca5",
  ],
  [
    "remote-ai-platform",
    "brain",
    ["python.svg", "docker.svg", "react.svg"],
    "#5a56b8",
  ],
  [
    "followers-only",
    "globe",
    ["typescript.svg", "postgresql.png", "react.svg"],
    "#9163ad",
  ],
];
const escape = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");
const data = async (name, mime) =>
  `data:${mime};base64,${(await readFile(name)).toString("base64")}`;
const font = await data("public/fonts/InterVariable.woff2", "font/woff2");
const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});
for (const [stem, illustration, marks, accent] of settings) {
  const project = projects.find(
    (p) =>
      p.image === `/images/${stem}.svg` || p.image === `/images/${stem}.webp`,
  );
  if (!project) throw new Error(`Missing ${stem}`);
  const object = await data(
    `public/images/fluent/${illustration}.png`,
    "image/png",
  );
  const logos = await Promise.all(
    marks.map(
      async (name) =>
        `<span class="logo"><img src="${await data(`public/images/technology/${name}`, name.endsWith(".svg") ? "image/svg+xml" : "image/png")}" /></span>`,
    ),
  );
  await page.setContent(
    `<style>@font-face{font-family:Inter;src:url('${font}')}*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;overflow:hidden;background:radial-gradient(ellipse at 90% 25%,${accent}75,transparent 60%),#10243c;font-family:Inter,sans-serif;color:white}.copy{position:absolute;left:66px;top:65px;width:630px}.kicker{font-size:15px;letter-spacing:3px;color:#9fddd9;font-weight:650}.title{font-size:49px;line-height:1.15;letter-spacing:-2.2px;margin:35px 0 25px;font-weight:650;max-width:650px}.org{font-size:21px;color:#bed0df;line-height:1.6}.footer{position:absolute;left:66px;bottom:48px;display:flex;align-items:center;gap:16px;color:#aec7db;font-size:17px}.rule{width:45px;height:3px;background:#53c4b9}.art{position:absolute;right:42px;top:85px;width:390px;height:450px;perspective:900px}.halo{position:absolute;inset:0;border:1px solid #9bd7e425;border-radius:50%;transform:rotateX(52deg) rotateZ(-22deg)}.platform{position:absolute;left:25px;top:200px;width:320px;height:190px;border-radius:40px;background:linear-gradient(145deg,#f5fbff,#b8d4e4);transform:rotateX(52deg) rotateZ(-25deg);box-shadow:0 18px 0 ${accent},0 34px 0 #1d3f60,0 50px 55px #0005;border:1px solid #ffffff90}.object{position:absolute;width:230px;height:230px;object-fit:contain;left:73px;top:70px;filter:drop-shadow(0 25px 22px #0003)}.logos{position:absolute;bottom:0;left:30px;display:flex;gap:18px;transform:rotate(-5deg)}.logo{width:88px;height:88px;border-radius:22px;background:#fff;display:grid;place-items:center;box-shadow:0 12px 28px #0002;border:1px solid #d9e7ef}.logo img{width:56px;height:56px;object-fit:contain}.brand{position:absolute;right:55px;bottom:45px;font-size:18px;letter-spacing:-.4px;color:#d2e6f3}</style><div class="copy"><div class="kicker">${escape(project.category === "Enterprise" ? "ENTERPRISE ENGINEERING" : "INDEPENDENT PRODUCT")}</div><h1 class="title">${escape(project.title)}</h1><div class="org">${escape(project.organization)}</div></div><div class="art"><div class="halo"></div><div class="platform"></div><img class="object" src="${object}"/><div class="logos">${logos.join("")}</div></div><div class="footer"><span class="rule"></span>Architecture · Engineering · Delivery</div><div class="brand">Gokul Raja</div>`,
  );
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((i) => i.decode()));
  });
  await sharp(await page.screenshot())
    .webp({ quality: 91 })
    .toFile(`public/images/${stem}.webp`);
  project.image = `/images/${stem}.webp`;
  console.log(`Generated ${stem}.webp`);
}
await browser.close();
await writeFile(
  "src/data/projects.json",
  JSON.stringify(projects, null, 2) + "\n",
);
