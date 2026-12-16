import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  use: { baseURL: "http://localhost:4321/website/", trace: "on-first-retry" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    // --ignore-lock keeps the server in the foreground even when Astro detects an AI agent
    command: "npm run build && npx astro preview --ignore-lock",
    url: "http://localhost:4321/website/",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
