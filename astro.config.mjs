import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
export default defineConfig({
  site: "https://gokul-raja.com",
  integrations: [sitemap()],
  output: "static",
  build: { format: "directory" },
});
