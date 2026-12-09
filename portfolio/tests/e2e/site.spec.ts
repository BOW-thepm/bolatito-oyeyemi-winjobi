import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", title: /Bolatito Oyeyemi Winjobi/ },
  { path: "/projects", title: /^Projects — / },
  { path: "/about", title: /^About — / },
  { path: "/contact", title: /^Contact — / },
  { path: "/projects/bubblr", title: /^Bubblr — / },
  { path: "/projects/paydayhub", title: /^PaydayHub — / },
  { path: "/projects/cosmic-defender", title: /^Cosmic Defender — / },
  { path: "/projects/msc", title: /^Medicare Supply Chain \(MSC\) — / },
  { path: "/styleguide", title: /^Style guide — / },
];

for (const { path, title } of pages) {
  test.describe(`page ${path}`, () => {
    test("loads with one h1, a title and no horizontal overflow", async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page).toHaveTitle(title);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.getByRole("main")).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });

    test("has no detectable accessibility violations", async ({ page }) => {
      await page.goto(path);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(results.violations).toEqual([]);
    });
  });
}

test("unknown paths serve the 404 page", async ({ page }) => {
  const response = await page.goto("/does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.getByRole("link", { name: "View projects" })).toBeVisible();
});

test("coming-soon slugs redirect to their card on /projects", async ({ page }) => {
  await page.goto("/projects/feetz");
  await expect(page).toHaveURL(/\/projects#project-feetz$/);
  // The carousel turns Feetz to the front.
  await expect(page.locator("[aria-live]").filter({ hasText: /of 8/ })).toHaveText(
    "Feetz, coming soon, 7 of 8",
  );
});

test.describe("projects carousel", () => {
  test("shows all eight projects and only links case studies", async ({ page }) => {
    await page.goto("/projects");
    const items = page.locator('li[aria-roledescription="slide"]');
    await expect(items).toHaveCount(8);
    for (const slug of ["todo-plus-plus", "jeangenie", "feetz", "refucare"]) {
      await expect(page.locator(`#project-${slug} a`)).toHaveCount(0);
    }
    for (const slug of ["bubblr", "paydayhub", "cosmic-defender", "msc"]) {
      await expect(page.locator(`#project-${slug} a`)).toHaveAttribute("href", `/projects/${slug}`);
    }
  });

  test("turns with buttons and keys, and opens the front case study", async ({ page }) => {
    await page.goto("/projects");
    const live = page.locator("[aria-live]").filter({ hasText: /of 8/ });
    await expect(live).toHaveText("Bubblr, 1 of 8");
    const next = page.getByRole("button", { name: "Next project" });
    await next.click();
    await expect(live).toHaveText("PaydayHub, 2 of 8");
    await next.press("ArrowRight");
    await expect(live).toHaveText("Cosmic Defender, 3 of 8");
    await page.waitForTimeout(1000); // let the ring finish turning
    await page.locator("#project-cosmic-defender a").click();
    await expect(page).toHaveURL(/\/projects\/cosmic-defender$/);
  });
});

test("case studies link to the next project in sequence", async ({ page }) => {
  await page.goto("/projects/bubblr");
  const next = page.getByRole("navigation", { name: "Next project" }).getByRole("link");
  await expect(next).toHaveAttribute("href", "/projects/msc");
  await next.click();
  await expect(page).toHaveURL(/\/projects\/msc$/);
  await expect(page.locator("h1")).toHaveText("Medicare Supply Chain (MSC)");
});

test("case-study pages show no unconfirmed category or year", async ({ page }) => {
  for (const [path, words] of [
    ["/projects/bubblr", ["Social", "2026"]],
    ["/projects/paydayhub", ["Fintech", "2025"]],
    ["/projects/cosmic-defender", ["Web Game", "2026"]],
    ["/projects/msc", ["E-commerce", "2025"]],
  ] as const) {
    await page.goto(path);
    const main = page.getByRole("main");
    // Footer copyright year is outside <main>, so it can't cause a false failure.
    for (const word of words) await expect(main).not.toContainText(word);
  }
});

test("skip link moves focus to the main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: /skip to content/i });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main#main")).toBeFocused();
});

test.describe("mobile navigation", () => {
  test("opens, navigates and closes", async ({ page }, info) => {
    test.skip(info.project.name !== "mobile", "Menu only appears below md");
    await page.goto("/");
    const toggle = page.locator("header button[aria-controls]");
    await expect(toggle).toHaveAccessibleName("Open menu");
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(toggle).toHaveAccessibleName("Close menu");
    const menu = page.getByRole("navigation", { name: "Mobile" });
    await expect(menu).toBeVisible();
    await menu.getByRole("link", { name: "About" }).click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(menu).toBeHidden();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator("main#main")).toBeFocused();
  });
});
