import { readFile, writeFile } from "node:fs/promises";
const origin = process.argv[2] || "http://127.0.0.1:5099";
const config = JSON.parse(await readFile("firebase.json", "utf8"));
const checks = [];
for (const redirect of config.hosting.redirects) {
  const response = await fetch(origin + redirect.source, {
    redirect: "manual",
  });
  const location = response.headers.get("location");
  checks.push({
    test: "legacy-redirect",
    source: redirect.source,
    status: response.status,
    location,
    ok:
      response.status === 301 &&
      new URL(location, origin).pathname === redirect.destination,
  });
}
const missing = await fetch(origin + "/this-page-does-not-exist/");
checks.push({
  test: "custom-404",
  status: missing.status,
  ok:
    missing.status === 404 &&
    (await missing.text()).includes("Let’s get you back on track."),
});
const response = await fetch(origin + "/");
const headers = {
  "x-content-type-options": "nosniff",
  "x-frame-options": "SAMEORIGIN",
  "referrer-policy": "strict-origin-when-cross-origin",
  "permissions-policy": "camera=(), microphone=(), geolocation=()",
};
checks.push({
  test: "security-headers",
  ok: Object.entries(headers).every(
    ([key, value]) => response.headers.get(key) === value,
  ),
});
const resume = await fetch(origin + "/resume/Gokul-Raja-Resume.pdf");
checks.push({
  test: "resume",
  status: resume.status,
  ok:
    resume.status === 200 &&
    resume.headers.get("content-type")?.includes("application/pdf") &&
    Buffer.from(await resume.arrayBuffer()).equals(
      await readFile("public/resume/Gokul-Raja-Resume.pdf"),
    ),
});
await writeFile(
  "docs/firebase-emulator-checks.json",
  JSON.stringify(checks, null, 2) + "\n",
);
const failed = checks.filter((c) => !c.ok);
console.log(`${checks.length} Hosting checks; ${failed.length} failures.`);
if (failed.length) {
  console.error(failed);
  process.exit(1);
}
