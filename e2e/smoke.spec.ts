import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, test } from "@playwright/test";

// Astro removes the `ssr` attribute once an island has hydrated
async function waitForHydration(control: Locator) {
  await expect(control.page().locator("astro-island[ssr]", { has: control })).toHaveCount(0);
}

const pages = [
  "/",
  "/projekte",
  "/projekte/micro-frontends",
  "/impressum",
  "/datenschutz",
  // Any unknown path serves the 404 page
  "/gibt-es-nicht",
];

for (const path of pages) {
  for (const colorScheme of ["light", "dark"] as const) {
    test(`${path} renders without a11y violations (${colorScheme})`, async ({ page }) => {
      // Reduced motion shows every element in its final state, so contrast is measured
      // on finished content instead of mid-animation opacity.
      await page.emulateMedia({ reducedMotion: "reduce", colorScheme });
      await page.goto(path);
      await expect(page.locator("html")).toHaveAttribute("lang", "de");
      await expect(page.locator("main h1")).toBeVisible();

      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
      expect(results.violations).toEqual([]);
    });
  }
}

// WCAG 1.4.10 Reflow: no horizontal scrolling down to 320 CSS px
test("pages do not scroll sideways at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const path of pages) {
    await page.goto(path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, path).toBe(0);
  }
});

test("home page loads without console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));

  await page.goto("/");
  // Scroll through the whole page so every scroll animation and lazy island runs
  for (let i = 0; i < 12; i++) await page.mouse.wheel(0, 900);
  await expect(page.locator("astro-island[ssr]")).toHaveCount(0);

  expect(errors).toEqual([]);
});

test("theme toggle switches to dark mode and remembers it", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await page.getByRole("button", { name: "Dunkles Design aktivieren" }).click();

  await expect(page.locator("html")).toHaveClass(/dark/);
  await expect(page.getByRole("button", { name: "Helles Design aktivieren" })).toBeVisible();
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
});

// GSAP undoes its reveals when motion gets turned off; the content must stay visible
test("content stays visible when reduced motion is switched on mid-visit", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const reveal = page.locator("[data-reveal]").first();
  await expect(reveal).toBeVisible();

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(reveal).toBeVisible();
  await expect(page.locator("[data-split]").first()).toBeVisible();
});

test("copy e-mail button confirms the copy", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  const button = page.getByRole("button", { name: "E-Mail kopieren" });
  await waitForHydration(button);

  await button.click();

  await expect(page.getByRole("button", { name: "Kopiert!" })).toBeVisible();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toContain("@");
});

test("focus areas open and close", async ({ page }) => {
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Cloud & Backend" });

  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByText("Services und APIs auf Microsoft Azure")).toBeVisible();
});

test("project folder leads to the overview", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /Alle Projekte ansehen/ }).click();
  await expect(page).toHaveURL(/\/projekte\/?$/);
  await expect(page.getByRole("heading", { level: 1, name: "Projekte" })).toBeVisible();
});
