// @ts-check
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// GitHub Pages:
// - custom domain  -> site: "https://<domain>", no base, add public/CNAME
// - <user>.github.io repo -> site: "https://<user>.github.io", no base
// - project repo   -> site: "https://<user>.github.io", base: "/<repo>"
// TODO: set the real URL once the repo / domain is decided.
export default defineConfig({
  site: "https://example.github.io",
  output: "static",
  trailingSlash: "ignore",
  integrations: [react(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
