import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

// The site starts dark; light is the visitor's stored choice
async function useTheme(page: Page, theme: "light" | "dark") {
  await page.addInitScript((value) => localStorage.setItem("theme", value), theme);
}

const pages = [
  "./",
  "impressum",
  "datenschutz",
  // Any unknown path serves the 404 page
  "gibt-es-nicht",
];

for (const path of pages) {
  for (const colorScheme of ["light", "dark"] as const) {
    test(`${path} renders without a11y violations (${colorScheme})`, async ({ page }) => {
      // Reduced motion shows every element in its final state, so contrast is measured
      // on finished content instead of mid-animation opacity.
      await page.emulateMedia({ reducedMotion: "reduce" });
      await useTheme(page, colorScheme);
      await page.goto(path);
      await expect(page.locator("html")).toHaveAttribute("lang", "de");
      // The home page h1 is the name in the profile column, sub pages have it in <main>
      await expect(page.locator("body > div h1")).toBeVisible();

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

  await page.goto("./");
  // Scroll through the whole page so every scroll animation runs
  for (let i = 0; i < 12; i++) await page.mouse.wheel(0, 900);

  expect(errors).toEqual([]);
});

test("site starts dark, switches to light and remembers it", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator("html")).toHaveClass(/dark/);

  await page.getByRole("button", { name: "Helles Design aktivieren" }).click();
  await expect(page.locator("html")).not.toHaveClass(/dark/);
  await expect(page.getByRole("button", { name: "Dunkles Design aktivieren" })).toBeVisible();
  await page.reload();
  await expect(page.locator("html")).not.toHaveClass(/dark/);
});

// GSAP undoes its reveals when motion gets turned off; the content must stay visible
test("content stays visible when reduced motion is switched on mid-visit", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("./");
  const reveal = page.locator("[data-reveal]").first();
  await expect(reveal).toBeVisible();

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(reveal).toBeVisible();
  await expect(page.locator("[data-stagger] > *").first()).toBeVisible();
});

test("section index jumps to a section and marks it", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("./");
  const link = page.getByRole("navigation", { name: "Hauptnavigation" }).getByRole("link", {
    name: "Werdegang",
  });

  await link.click();
  await expect(page).toHaveURL(/#werdegang$/);
  await expect(link).toHaveAttribute("data-active", "");
});

test("career shows the projects of each station", async ({ page }) => {
  await page.goto("./");
  const career = page.locator("#werdegang");
  await expect(career.getByRole("heading", { name: /Booking-Tool/ })).toBeVisible();
  await expect(career.getByRole("link", { name: /Choose Thrilling/ })).toHaveAttribute(
    "target",
    "_blank",
  );
});

test("profile links are on every page", async ({ page }) => {
  for (const path of ["./", "impressum", "datenschutz"]) {
    await page.goto(path);
    await expect(page.getByRole("link", { name: /GitHub/ })).toBeVisible();
    await expect(page.getByRole("link", { name: /LinkedIn/ })).toBeVisible();
    await expect(page.getByRole("link", { name: /E-Mail an/ })).toBeVisible();
  }
});
