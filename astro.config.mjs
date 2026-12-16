// @ts-check
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// GitHub Pages:
// - custom domain  -> site: "https://<domain>", no base, add public/CNAME
// - <user>.github.io repo -> site: "https://<user>.github.io", no base
// - project repo   -> site: "https://<user>.github.io", base: "/<repo>"
// Currently a project repo (github.com/saerbas/website). Switch to the custom domain
// (www.savas-erbas.de) later: site -> that domain, drop base, add public/CNAME.
export default defineConfig({
  site: "https://saerbas.github.io",
  base: "/website/",
  output: "static",
  trailingSlash: "ignore",
  integrations: [react(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
