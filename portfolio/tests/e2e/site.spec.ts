import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

// The splash plays once per session; skip it everywhere except in its own tests.
test.beforeEach(async ({ page }, info) => {
  if (!info.title.startsWith("splash")) {
    await page.addInitScript(() => sessionStorage.setItem("bow-intro-seen", "1"));
  }
});

const pages = [
  { path: "/", title: /Bolatito Oyeyemi Winjobi/ },
  { path: "/projects", title: /^Projects — / },
  { path: "/about", title: /^About — / },
  { path: "/projects/bubblr", title: /^Bubblr — / },
  { path: "/projects/paydayhub", title: /^PaydayHub — / },
  { path: "/projects/cosmic-defender", title: /^Cosmic Defender — / },
  { path: "/projects/msc", title: /^Medicare Supply Chain \(MSC\) — / },
  { path: "/projects/property-boss", title: /^Property Boss — / },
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
      // Let entrance animations finish so text is checked at its final colour.
      await page.evaluate(() =>
        Promise.all(
          document
            .getAnimations()
            .filter((a) => a.effect?.getTiming().iterations !== Infinity)
            .map((a) => a.finished.catch(() => undefined)),
        ),
      );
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

/** The carousel's spoken status (the wrapper's own live region). */
const carouselStatus = (page: Page) => page.locator("p[aria-live]").filter({ hasText: / of 9$/ });

test("coming-soon slugs redirect to their card on /projects", async ({ page }) => {
  await page.goto("/projects/feetz");
  await expect(page).toHaveURL(/\/projects#project-feetz$/);
  // The carousel brings Feetz to the centre once its intro ends. The test browser draws
  // WebGL in software, far slower than a real one, hence the longer wait.
  await expect(carouselStatus(page)).toHaveText("Feetz, 2025, coming soon, 7 of 9", {
    timeout: 20_000,
  });
});

test("the removed Contact page leads to the homepage's Contact section", async ({ page }) => {
  await page.goto("/contact");
  await expect(page).toHaveURL(/\/#contact$/);
  await expect(page.locator("#contact h2")).toBeVisible();
});

test.describe("projects carousel", () => {
  test("uses the same FlexCarousel and only case studies lead to a page", async ({ page }) => {
    await page.goto("/projects");
    const region = page.getByRole("region", { name: "Projects" });
    await expect(region).toHaveAttribute("aria-roledescription", "carousel");
    await expect(region.locator("canvas")).toHaveCount(1);
    await expect(carouselStatus(page)).toHaveText("Bubblr, 2026, 1 of 9");
    const next = page.getByRole("button", { name: "Next project" });
    await next.click();
    await next.click();
    await expect(carouselStatus(page)).toHaveText("Cosmic Defender, 3 of 9");
    await page.getByRole("link", { name: "View case study: Cosmic Defender" }).click();
    await expect(page).toHaveURL(/\/projects\/cosmic-defender$/);
  });

  test("coming-soon projects show their name and year and lead nowhere", async ({ page }) => {
    await page.goto("/projects");
    const region = page.getByRole("region", { name: "Projects" });
    await expect(carouselStatus(page)).toHaveText(/^Bubblr/);
    await region.focus();
    for (let i = 0; i < 4; i++) await page.keyboard.press("ArrowRight");
    await expect(carouselStatus(page)).toHaveText("Todo++, 2024, coming soon, 5 of 9");
    await expect(region.locator(".flex-carousel__title")).toHaveText("Todo++ · 2024");
    await expect(page.getByRole("link", { name: /View case study/ })).toHaveCount(0);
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

test("Bubblr case study follows the original page's sequence, copy and assets", async ({
  page,
}) => {
  await page.goto("/projects/bubblr");
  const main = page.getByRole("main");
  await expect(main.locator("h1")).toHaveText("Bubblr");
  await expect(main.getByText("2026 • Social Media")).toBeVisible();
  for (const [label, value] of [
    ["Year", "2026"],
    ["Platform", "Mobile App"],
    ["Category", "Social Media"],
    ["Scope", "End-to-End UI/UX Design"],
  ])
    await expect(main.locator("dl")).toContainText(`${label}${value}`);
  const headings = await main.getByRole("heading", { level: 2 }).allTextContents();
  expect(headings).toEqual([
    "Brand Design",
    "Problem Statement",
    "Target Audience",
    "Typography and Color System",
    "Splash and Onboarding",
    "Home page",
    "Explore page",
    "Profile",
    "bubblr Impact & Solution",
  ]);
  // The original View prototype destination, in the hero.
  await expect(main.getByRole("link", { name: /View prototype/ })).toHaveAttribute(
    "href",
    /^https:\/\/www\.figma\.com\/proto\/m2vzxfc2tcxsYgXIeAt6Vo\/Bubblr-1\?/,
  );
  // Original copy, verbatim (spot checks of each kind of content).
  await expect(main).toContainText("Rarely self-monitoring or limiting their own screen time");
  await expect(main).toContainText("#7B5CFF → #45C6FF");
  await expect(main).toContainText("by Ek Type. It's a rounded, heavy sans-serif font");
  await expect(main).toContainText("Encourages imagination while blending fun with education.");
  // The 26 original images (album slides included); no placeholder frames.
  const images = main.locator("img");
  await expect(images).toHaveCount(26);
  for (const src of await images.evaluateAll((els) => els.map((e) => e.getAttribute("src"))))
    expect(src).toMatch(/\/assets\/.*\.webp$/);
  await expect(main.getByText("Image pending")).toHaveCount(0);
  // Closes with the original next-project treatment.
  const next = page.getByRole("navigation", { name: "Next project" });
  await expect(next.getByRole("link")).toHaveText(/^MSC/);
  await expect(next).toContainText("2026");
});

test("Bubblr albums step through their slides and captions with the controls", async ({ page }) => {
  await page.goto("/projects/bubblr");
  const section = page.locator("#onboarding");
  const album = page.getByRole("region", { name: "Splash and Onboarding album" });
  const counter = album.getByText(/^Album · /);
  await expect(counter).toHaveText("Album · 01 / 04");
  await expect(section).toContainText("The splash screen sets the first impression");
  await album.getByRole("button", { name: "Next image" }).click();
  await expect(counter).toHaveText("Album · 02 / 04");
  await expect(section).toContainText("parents are required to create a profile");
  await expect(album.getByRole("img", { name: "Grown-up email onboarding screen" })).toBeVisible();
  // Keyboard: Previous twice from 02 wraps round to the fourth slide, the bubble pattern login.
  await album.getByRole("button", { name: "Previous image" }).focus();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Enter");
  await expect(counter).toHaveText("Album · 04 / 04");
  await expect(section).toContainText("unique pattern login system");
  await expect(album.getByRole("img", { name: "Bubble pattern login screen" })).toBeVisible();

  // Home page: the only album that advances by itself; it can be paused.
  const home = page.getByRole("region", { name: "Home page album" });
  await expect(home.getByText(/^Album · /)).toHaveText("Album · 01 / 03");
  await expect(home.getByRole("button", { name: "Pause album" })).toBeVisible();
  await home.getByRole("button", { name: "Next image" }).click();
  await expect(page.locator("#home")).toContainText(
    "I designed the profile Page as a safe, engaging space",
  );
  await expect(home.getByRole("button", { name: "Play album" })).toBeVisible();
});

test.describe("under reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("Bubblr's Home album stays still", async ({ page }) => {
    await page.goto("/projects/bubblr");
    const home = page.getByRole("region", { name: "Home page album" });
    await home.scrollIntoViewIfNeeded();
    await expect(home.getByRole("button", { name: "Play album" })).toBeVisible();
    await page.waitForTimeout(5000);
    await expect(home.getByText(/^Album · /)).toHaveText("Album · 01 / 03");
  });
});

test("MSC opens with the story opening and its original hero album", async ({ page }) => {
  await page.goto("/projects/msc");
  const main = page.getByRole("main");
  const header = main.locator("header#overview");
  await expect(header.locator("h1")).toHaveText("Medicare Supply Chain (MSC)");
  await expect(header.getByText("2026 • E-Commerce")).toBeVisible();
  await expect(header).toContainText(
    "A digital platform that connects licensed pharmacies with verified pharmaceutical suppliers and distributors in Nigeria.",
  );
  for (const [label, value] of [
    ["Year", "2025 · Ongoing project"],
    ["Platform", "Mobile & Desktop"],
    ["Team", "1 PM, 1 UX, 3 Devs"],
    ["Scope", "End-to-End UI/UX Design"],
  ])
    await expect(header.locator("dl")).toContainText(`${label}${value}`);
  const album = header.getByRole("region", { name: "Medicare Supply Chain (MSC) overview album" });
  const counter = album.getByText(/^Album · /);
  await expect(counter).toHaveText("Album · 01 / 03");
  await expect(
    album.getByRole("img", { name: "MSC storefront on desktop and mobile" }),
  ).toBeVisible();
  await album.getByRole("button", { name: "Next image" }).click();
  await expect(counter).toHaveText("Album · 02 / 03");
  await expect(album.getByRole("img", { name: "MSC Buyer Center dashboard" })).toBeVisible();
  await album.getByRole("button", { name: "Previous image" }).click();
  await album.getByRole("button", { name: "Previous image" }).click();
  await expect(counter).toHaveText("Album · 03 / 03");
  await expect(
    album.getByRole("img", { name: "MSC Admin dashboard with analytics" }),
  ).toBeVisible();
  // The rest of the page is unchanged: it still opens with The challenge.
  await expect(main.getByRole("heading", { level: 2 }).first()).toHaveText("The challenge");
});

test("PaydayHub reproduces its original page in the shared layout", async ({ page }) => {
  await page.goto("/projects/paydayhub");
  const main = page.getByRole("main");
  const header = main.locator("header#overview");
  await expect(header.locator("h1")).toHaveText("PaydayHub");
  await expect(header.getByText("2025 • Fintech")).toBeVisible();
  await expect(header).toContainText(
    "PaydayHub is a digital lending experience. This redesign focused on reducing cognitive load, improving financial clarity and creating a more confident path from discovering a loan to completing an application.",
  );
  await expect(header.getByRole("link", { name: /Visit live site/ })).toHaveAttribute(
    "href",
    "https://paydayhubonline.com/",
  );
  for (const [label, value] of [
    ["Year", "2025"],
    ["Platform", "Mobile & Desktop"],
    ["Project", "Fintech Redesign"],
    ["Scope", "UX · UI · Interaction"],
  ])
    await expect(header.locator("dl")).toContainText(`${label}${value}`);
  // The opening album: the dashboard, then the landing page, over the dimmed backdrop.
  const album = header.getByRole("region", { name: "PaydayHub overview album" });
  const counter = album.getByText(/^Album · /);
  await expect(counter).toHaveText("Album · 01 / 02");
  await expect(album.getByRole("img", { name: "PaydayHub dashboard overview" })).toBeVisible();
  await album.getByRole("button", { name: "Next image" }).click();
  await expect(counter).toHaveText("Album · 02 / 02");
  await expect(album.getByRole("img", { name: "PaydayHub landing page" })).toBeVisible();
  // Sections in the original order, with their original labels.
  await expect(main.getByRole("heading", { level: 2 })).toHaveText([
    "The overview",
    "The challenges",
    "Process",
    "Design",
    "Application",
    "Responsive",
    "Outcome",
  ]);
  // Original copy, verbatim (spot checks of each kind of content).
  await expect(main).toContainText("Guided application");
  await expect(main).toContainText("Applications create friction");
  await expect(main).toContainText("Understand → Structure → Simplify → Validate");
  await expect(main).toContainText(
    "Reorganized information around the user's decision: what is this, can I qualify, what will I repay, and what happens next?",
  );
  await expect(main).toContainText(
    "“Good financial experiences don't simply help people complete transactions. They help people feel confident about the decisions they're making.”",
  );
  // The owner's figures, as on the original page.
  const stats = main.locator("dl").last();
  for (const [value, label] of [
    ["10,000+", "Users reached"],
    ["4", "Loan categories"],
    ["15%", "Drop-off reduction"],
    ["Live", "Production experience"],
  ])
    await expect(stats).toContainText(`${label}${value}`);
  // The responsive album has one slide, so no controls (as in the original).
  const responsive = main.getByRole("region", { name: "Responsive album" });
  await expect(responsive.getByText("Album · 01 / 01")).toBeVisible();
  await expect(responsive.getByRole("button")).toHaveCount(0);
  // The original page's screens only (the backdrop is decorative): no placeholder frames.
  for (const name of [
    "Document management screen",
    "Apply for loan screen",
    "Loan details step",
    "Guarantor step",
    "Review application step",
    "Apply for loan dashboard, desktop view",
  ])
    await expect(main.getByRole("img", { name, exact: true })).toHaveCount(1);
  await expect(main.getByText("Image pending")).toHaveCount(0);
});

test("case-study pages show no unconfirmed category or year", async ({ page }) => {
  for (const [path, words] of [["/projects/cosmic-defender", ["Web Game", "2026"]]] as const) {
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
    await expect(menu.getByRole("link", { name: "About" })).toHaveCount(0);
    await menu.getByRole("link", { name: "Projects" }).click();
    await expect(page).toHaveURL(/\/projects$/);
    await expect(menu).toBeHidden();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator("main#main")).toBeFocused();
  });
});

test.describe("splash", () => {
  test("splash plays once per session and never blocks the page", async ({ page }) => {
    await page.goto("/");
    const overlay = page.locator(".intro-overlay");
    await expect(overlay).toBeVisible();
    // Content is in the page underneath the whole time.
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(overlay).toBeHidden({ timeout: 4000 });
    await page.goto("/projects");
    await expect(overlay).toBeHidden();
  });

  test("splash ends at once on a key press", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".intro-overlay")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator(".intro-overlay")).toBeHidden();
  });

  test("splash is brief with reduced motion", async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto("/");
    await expect(page.locator(".intro-overlay")).toBeHidden({ timeout: 1500 });
    await ctx.close();
  });
});

test.describe("services", () => {
  test("lists five numbered services with real work and no proficiency scores", async ({
    page,
  }) => {
    await page.goto("/");
    const section = page.locator('section[aria-labelledby="services-title"]');
    await expect(section).toContainText("(02) Services");
    await expect(section.getByRole("heading", { level: 2 })).toHaveText(
      "From problem to prototype.",
    );
    const rows = section.locator("ol > li");
    await expect(rows).toHaveCount(5);
    await expect(section.getByRole("heading", { level: 3 })).toHaveText([
      "Product Design",
      "Web & Mobile UX/UI Design",
      "UX Audit & Product Redesign",
      "Design Systems",
      "Prototyping",
    ]);
    for (const [i, n] of ["01", "02", "03", "04", "05"].entries())
      await expect(rows.nth(i)).toContainText(n);
    await expect(page.getByRole("meter")).toHaveCount(0);
    await expect(page.locator("main")).not.toContainText("Skills & expertise");
  });
});

test.describe("Property Boss case study (open for review)", () => {
  test("is a marked, unindexed draft with no testimonial section", async ({ page }) => {
    await page.goto("/projects/property-boss");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Property Boss");
    await expect(page.locator("main")).toContainText("Draft for review");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
    await expect(page.locator("#testimonial")).toHaveCount(0);
    await expect(page.locator("main")).not.toContainText("Nnamdi Chidozie Nna");
    // Part of the next-project sequence: Property Boss → RefuCare.
    await expect(
      page.getByRole("navigation", { name: "Next project" }).getByRole("link"),
    ).toHaveAttribute("href", "/projects/refucare");
  });
});

test.describe("RefuCare case study (open for review)", () => {
  test("is an unindexed draft whose landing page tours itself inside a browser frame", async ({
    page,
  }) => {
    await page.goto("/projects/refucare");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("RefuCare");
    await expect(page.locator("main")).toContainText("Draft for review");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
    const viewport = page.getByRole("region", { name: "The RefuCare landing page, scrollable" });
    await viewport.scrollIntoViewIfNeeded();
    await expect(viewport.getByRole("img")).toHaveAttribute("alt", /Find your way to care/);
    // It holds on the opening screen, then scrolls inside the frame by itself.
    await expect
      .poll(() => viewport.evaluate((el) => el.scrollTop), { timeout: 10_000 })
      .toBeGreaterThan(40);
    // Pause stops it; Replay returns to the top.
    await page.getByRole("button", { name: "Pause the tour" }).click();
    const paused = await viewport.evaluate((el) => el.scrollTop);
    await page.waitForTimeout(600);
    expect(await viewport.evaluate((el) => el.scrollTop)).toBe(paused);
    await page.getByRole("button", { name: "Replay the tour from the top" }).click();
    expect(await viewport.evaluate((el) => el.scrollTop)).toBe(0);
    // Property Boss → RefuCare → Bubblr.
    await expect(
      page.getByRole("navigation", { name: "Next project" }).getByRole("link"),
    ).toHaveAttribute("href", "/projects/bubblr");
  });

  test("never plays by itself with reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/projects/refucare");
    const viewport = page.getByRole("region", { name: "The RefuCare landing page, scrollable" });
    await viewport.scrollIntoViewIfNeeded();
    await page.waitForTimeout(3500);
    expect(await viewport.evaluate((el) => el.scrollTop)).toBe(0);
    await expect(page.getByRole("button", { name: "Play the tour", exact: true })).toBeVisible();
  });
});

test.describe("testimonial wall", () => {
  test("each letter opens from its envelope and closes again", async ({ page }, info) => {
    await page.goto("/");
    const wall = page.locator("#testimonials");
    await expect(wall.getByRole("heading", { level: 2 })).toHaveText("Letters from collaborators");
    await expect(wall).toContainText("Kind words");
    const envelopes = wall.getByRole("button", { name: /^Letter from / });
    await expect(envelopes).toHaveCount(3);
    for (const name of ["Sajad Haidary", "Adebosipo Badiru", "Nnamdi Chidozie Nna"])
      await expect(
        wall.getByRole("button", { name: new RegExp(`^Letter from ${name},`) }),
      ).toHaveAttribute("aria-expanded", "false");
    // Every letter is complete in the page, open or not (screen readers can always read it).
    await expect(wall).toContainText(
      "Working with Bolatito on the product design for PropertyBoss Africa Limited has been an absolute pleasure. From the outset, she showed professionalism, deep expertise, and a proactive hands-on approach to every stage of our design process.",
    );
    await expect(wall).toContainText(
      "She brought thoughtful solutions to the table to make navigating PropertyBoss seamless for our users. Any team looking for a dedicated, sharp, and user-focused product designer would be lucky to have her.",
    );
    await expect(wall).toContainText("Founder & Chief Executive Officer, PropertyBoss");

    const first = envelopes.nth(0);
    const third = envelopes.nth(2);
    const letter = (button: typeof first) =>
      button.getAttribute("aria-controls").then((id) => page.locator(`#${id}`));

    // Mouse (settled page): hovering opens it, leaving puts the letter back.
    if (info.project.name === "desktop") {
      await envelopes.nth(1).hover();
      await expect(envelopes.nth(1)).toHaveAttribute("aria-expanded", "true");
      await page.mouse.move(5, 5);
      await expect(envelopes.nth(1)).toHaveAttribute("aria-expanded", "false");
    }

    // Click (or tap) opens a letter and keeps it open; opening another closes it.
    await third.scrollIntoViewIfNeeded();
    await third.click();
    await expect(third).toHaveAttribute("aria-expanded", "true");
    await expect(await letter(third)).toBeInViewport({ ratio: 0.2 });
    await first.click();
    await expect(first).toHaveAttribute("aria-expanded", "true");
    await expect(third).toHaveAttribute("aria-expanded", "false");

    // Keyboard: Enter or Space toggles, Escape closes.
    await first.focus();
    await page.keyboard.press("Enter");
    await expect(first).toHaveAttribute("aria-expanded", "false");
    await page.keyboard.press(" ");
    await expect(first).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(first).toHaveAttribute("aria-expanded", "false");
  });
});

test.describe("homepage", () => {
  test("keeps the former portfolio's sections in order", async ({ page }) => {
    await page.goto("/");
    const headings = await page.locator("main h2").allTextContents();
    const expected = [
      /empathy/,
      /to prototype/,
      /Tools that shape/,
      /considered work/,
      /Letters from collaborators/,
      /before you ask/,
      /Let's build it/,
    ];
    expect(headings).toHaveLength(expected.length);
    headings.forEach((h, i) => expect(h).toMatch(expected[i]!));
  });

  test("selected work uses the React Bits FlexCarousel; only case studies open", async ({
    page,
  }) => {
    await page.goto("/");
    const work = page.locator("#work");
    await work.scrollIntoViewIfNeeded();
    const region = work.getByRole("region", { name: "Selected work" });
    await expect(region).toHaveAttribute("aria-roledescription", "carousel");
    await expect(region.locator("canvas")).toHaveCount(1);
    const live = carouselStatus(page);
    const focusOpen = region.locator(".flex-carousel__count[data-hidden]");
    await expect(live).toHaveText("Bubblr, 2026, 1 of 9");
    await expect(work.getByRole("link", { name: "View case study: Bubblr" })).toHaveAttribute(
      "href",
      "/projects/bubblr",
    );

    await work.getByRole("button", { name: "Next project" }).click();
    await expect(live).toHaveText("PaydayHub, 2 of 9");

    // Property Boss, the ninth project, opens its case study (open for the owner's review).
    await region.focus();
    await page.keyboard.press("End");
    await expect(live).toHaveText("Property Boss, 2026, 9 of 9");
    // Under the card: the project name and year.
    await expect(region.locator(".flex-carousel__title")).toHaveText("Property Boss · 2026");
    await expect(
      work.getByRole("link", { name: "View case study: Property Boss" }),
    ).toHaveAttribute("href", "/projects/property-boss");

    // RefuCare, eighth, also opens its case study (open for the owner's review).
    await page.keyboard.press("ArrowLeft");
    await expect(live).toHaveText("RefuCare, 2024, 8 of 9");
    await expect(region.locator(".flex-carousel__title")).toHaveText("RefuCare · 2024");
    await expect(work.getByRole("link", { name: "View case study: RefuCare" })).toHaveAttribute(
      "href",
      "/projects/refucare",
    );

    // Coming soon: labelled, no case-study link, and Enter does not enlarge it.
    await page.keyboard.press("ArrowLeft");
    await expect(live).toHaveText("Feetz, 2025, coming soon, 7 of 9");
    await expect(region.locator(".flex-carousel__title")).toHaveText("Feetz · 2025");
    await expect(work.getByText("Coming soon", { exact: true }).last()).toBeVisible();
    await expect(work.getByRole("link", { name: /View case study/ })).toHaveCount(0);
    await page.keyboard.press("Enter");
    await page.waitForTimeout(600);
    await expect(focusOpen).toHaveCount(0);

    // A case study enlarges on Enter (focusOnClick) and closes on Escape.
    await page.keyboard.press("Home");
    await expect(live).toHaveText("Bubblr, 2026, 1 of 9");
    await expect(region.locator(".flex-carousel__title")).toHaveText("Bubblr · 2026");
    await page.waitForTimeout(800);
    await page.keyboard.press("Enter");
    await expect(focusOpen).toHaveCount(1);
    await page.keyboard.press("Escape");
    await expect(focusOpen).toHaveCount(0);
  });

  test("selected work falls back to the accessible carousel without WebGL2", async ({ page }) => {
    await page.addInitScript(() => {
      const original = HTMLCanvasElement.prototype.getContext;
      // Test double: report no WebGL2 support, pass every other context through.
      Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
        value(this: HTMLCanvasElement, type: string, ...args: unknown[]) {
          return type === "webgl2"
            ? null
            : (original as (...a: unknown[]) => unknown).call(this, type, ...args);
        },
      });
    });
    await page.goto("/");
    const work = page.locator("#work");
    await work.scrollIntoViewIfNeeded();
    await expect(work.locator(".flex-carousel")).toHaveCount(0);
    await expect(work.locator('li[aria-roledescription="slide"]')).toHaveCount(9);
    await expect(work.locator('li[aria-roledescription="slide"] a')).toHaveCount(6);
  });

  test("About / Education switch with clicks and arrow keys", async ({ page }) => {
    await page.goto("/");
    const about = page.locator("#about");
    const list = about.getByRole("tablist", { name: "About" });
    await expect(about.locator("img")).toHaveCount(0);
    await expect(about.getByText(/I didn't start my career as a Product Designer/)).toBeVisible();
    // See more reveals the rest of the original text; See less folds it again.
    const more = about.getByRole("button", { name: "See more" });
    await expect(about.getByText(/I'm driven by curiosity/)).toBeHidden();
    await more.click();
    await expect(about.getByText(/I'm driven by curiosity/)).toBeVisible();
    await expect(about.getByText(/One of my favorite parts/)).toBeVisible();
    const less = about.getByRole("button", { name: "See less" });
    await expect(less).toHaveAttribute("aria-expanded", "true");
    await less.click();
    await expect(about.getByText(/I'm driven by curiosity/)).toBeHidden();
    await list.getByRole("tab", { name: /Education/ }).click();
    await expect(about.getByRole("heading", { name: "Formal Education" })).toBeVisible();
    await expect(about.getByText("B.Sc. Biotechnology — (IUSEBA)")).toBeVisible();
    await page.keyboard.press("ArrowUp");
    await expect(list.getByRole("tab", { name: /About/ })).toBeFocused();
    await expect(list.getByRole("tab", { name: /About/ })).toHaveAttribute("aria-selected", "true");
  });

  test("Contact keeps heading, copy, email and action, without profile links", async ({ page }) => {
    await page.goto("/");
    const contact = page.locator("#contact");
    await expect(contact.getByRole("heading", { level: 2 })).toHaveText(/Let's build it/);
    await expect(contact.getByRole("link", { name: "Start a conversation" })).toHaveAttribute(
      "href",
      /^mailto:/,
    );
    await expect(contact.locator('a[href^="mailto:"]')).toHaveCount(2);
    for (const name of ["LinkedIn", "Behance", "X", "TikTok"]) {
      await expect(contact.getByRole("link", { name, exact: true })).toHaveCount(0);
    }
  });

  test("FAQ accordion opens one answer at a time", async ({ page }) => {
    await page.goto("/");
    const faq = page.locator("#faq");
    const first = faq.getByRole("button", { name: /What kind of projects/ });
    const second = faq.getByRole("button", { name: /early-stage startups/ });
    await first.click();
    await expect(first).toHaveAttribute("aria-expanded", "true");
    await expect(faq.getByText(/I focus on product design for web and mobile/)).toBeVisible();
    await second.press("Enter");
    await expect(first).toHaveAttribute("aria-expanded", "false");
    await expect(second).toHaveAttribute("aria-expanded", "true");
  });

  test("the header shows only Home and Projects; the footer has no About", async ({
    page,
  }, info) => {
    test.skip(info.project.name === "mobile", "The header links sit in the menu on phones");
    await page.goto("/");
    await expect(page.getByRole("navigation", { name: "Primary" }).getByRole("link")).toHaveText([
      "Home",
      "Projects",
    ]);
    await expect(
      page.getByRole("navigation", { name: "Footer" }).getByRole("link", { name: "About" }),
    ).toHaveCount(0);
    await expect(
      page.getByRole("navigation", { name: "Footer" }).getByRole("link", { name: "Testimonials" }),
    ).toBeVisible();
  });
});
