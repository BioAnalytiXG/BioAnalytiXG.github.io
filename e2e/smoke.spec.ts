import { expect, test } from "@playwright/test";

/**
 * End-to-end smoke tests (Task 13.1).
 *
 * Coverage:
 *  - Every public route renders with its key heading and a 200 status
 *    (Requirements 1.1, 1.6).
 *  - An unknown path renders the branded 404 with a 404 status (Requirement 1.6).
 *  - A legacy URL (`/About_us`) redirects to the rebuilt `/about` (Requirement 1.5).
 *  - Navbar links and footer contact link navigate to standalone routes.
 *  - The contact form happy path succeeds and shows its confirmation, exercising
 *    the Server Action against the stubbed provider endpoint (Requirement 3.9).
 */

/** Each indexable route paired with the exact heading it should render. */
const ROUTES: { path: string; heading: string | RegExp }[] = [
  { path: "/", heading: /Rethink radiology/i },
  { path: "/about", heading: "Our team." },
  { path: "/product", heading: "Orasis AI." },
  { path: "/press", heading: /News/i },
  { path: "/careers", heading: /Join our team/i },
  { path: "/contact", heading: "Get in touch." },
  { path: "/data-partner", heading: /Design Orasis AI\s*with us/i },
  { path: "/privacy-policy", heading: "Privacy Policy" },
  { path: "/terms-conditions", heading: "Terms & Conditions" },
];

test.describe("route rendering", () => {
  for (const { path, heading } of ROUTES) {
    test(`renders ${path} with a 200 and its heading`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status(), `status for ${path}`).toBe(200);

      await expect(
        page.getByRole("heading", { name: heading, level: 1 }),
      ).toBeVisible();
    });
  }

  test("unknown path renders the branded 404", async ({ page }) => {
    const response = await page.goto("/this-route-does-not-exist");
    expect(response?.status()).toBe(404);

    await expect(
      page.getByRole("heading", { name: "Page not found", level: 1 }),
    ).toBeVisible();
  });
});

test("the homepage cycles only the second word and keeps Rethink fixed", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const heading = page.getByRole("heading", { level: 1 });
  await expect(heading).toHaveAttribute("data-playing", "true");
  await expect(heading).toHaveAccessibleName("Rethink radiology.");
  await expect(heading).not.toContainText("BIOANALYTIX");
  await expect(heading.locator("span").first()).toHaveCSS("animation-name", "none");
  const frames = await heading.evaluate((title) => {
    const words = Array.from(title.querySelectorAll("span"));
    const animations = words.flatMap((word) => word.getAnimations());
    return [1000, 5000, 9000, 13000].map((time) => {
      for (const animation of animations) {
        animation.pause();
        animation.currentTime = time;
      }
      return {
        text: words.filter((word) => getComputedStyle(word).opacity === "1")
          .map((word) => word.textContent?.trim()).join(" "),
        top: title.nextElementSibling!.getBoundingClientRect().top,
      };
    });
  });
  expect(frames.map(({ text }) => text)).toEqual([
    "Rethink radiology.",
    "Rethink intelligence.",
    "Rethink radiology.",
    "Rethink intelligence.",
  ]);
  expect(new Set(frames.map(({ top }) => top)).size).toBe(1);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(heading).toHaveText(/Rethink radiology/);
  await expect(heading.getByText("intelligence.", { exact: true })).toBeHidden();
});

test("titles enter once and respect reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const hero = page.getByRole("heading", { level: 1 });
  await expect(hero).toHaveCSS("animation-name", "title-rise");
  for (const id of ["orasis", "partners"]) {
    const label = page.locator(`#${id} .dot`);
    const heading = page.locator(`#${id} h2`);
    await expect(label).toHaveAttribute("data-reveal", "waiting");
    await heading.evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    await expect(label).toHaveCSS("animation-name", "label-reveal");
    await expect(heading).toHaveCSS("animation-name", "title-rise");
    await expect(label).toHaveCSS("clip-path", "none");
    await expect(heading).toHaveCSS("opacity", "1");
    await hero.scrollIntoViewIfNeeded();
    await heading.scrollIntoViewIfNeeded();
    for (const item of [label, heading]) {
      await expect(item).toHaveAttribute("data-reveal", "entered");
      expect(await item.evaluate((el) => el.getAnimations().length)).toBe(0);
    }
  }

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/about");
  await expect(hero).toHaveCSS("animation-name", "none");
  await expect(page.locator("#story .dot")).toHaveCSS("animation-name", "none");
  await expect(page.locator("#story .dot")).toHaveCSS("opacity", "1");
  await expect(page.locator("#story h2")).toHaveCSS("opacity", "1");
});

test.describe("legacy redirects", () => {
  test("/About_us redirects to /about", async ({ page }) => {
    await page.goto("/About_us");

    await expect(page).toHaveURL(/\/about$/);
    await expect(
      page.getByRole("heading", {
        name: "Our team.",
        level: 1,
      }),
    ).toBeVisible();
  });
});

test.describe("navigation", () => {
  test("the navbar stays above section links on desktop and mobile", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const width of [1280, 390]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/product");
      await page.locator('a[href="#how-it-works"]').first().click();
      const section = page.locator("#how-it-works");
      await expect(section).toBeInViewport();
      const header = await page.getByRole("banner").boundingBox();
      expect(header?.y).toBe(0);
      expect(Math.round((await section.boundingBox())!.y)).toBeGreaterThanOrEqual(
        header!.height,
      );
    }
  });

  test("the mark plays once per page and respects reduced motion", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    const header = page.getByRole("banner");
    const mark = header.locator(".brand-symbol svg");
    const still = header.locator(".brand-symbol img");
    await expect(mark).toBeVisible();
    await expect(still).toBeHidden();
    await expect(
      page.getByRole("contentinfo").locator(".brand-symbol svg"),
    ).toHaveCount(0);

    const frames = await mark.evaluate((svg: SVGSVGElement) => {
      svg.pauseAnimations();
      const strokes = [...svg.querySelectorAll("path")];
      return [0, 0.8, 1.6, 2.4, 3.3, 5, 11].map((time) => {
        svg.setCurrentTime(time);
        return strokes.map((path) => {
          const point = path.getPointAtLength(0);
          return {
            x: Math.round(point.x),
            y: Math.round(point.y),
            length: Math.round(path.getTotalLength()),
          };
        });
      });
    });
    expect(frames[0]).toHaveLength(11);
    expect(frames[0].every((stroke) => stroke.length > 0)).toBe(true);
    const dots = frames.slice(1, 4);
    expect(dots.flat().every((stroke) => stroke.length === 0)).toBe(true);
    expect(dots[0]).not.toEqual(dots[1]);
    expect(dots[2]).not.toEqual(dots[1]);
    for (const { x, y } of dots[2]) {
      expect(Math.abs(Math.hypot(x - 62, y - 56) - 40)).toBeLessThan(1);
    }
    expect(frames.slice(4)).toEqual([frames[0], frames[0], frames[0]]);
    await header.getByRole("button", { name: "Menu" }).click();
    expect(await mark.evaluate((svg: SVGSVGElement) => svg.animationsPaused())).toBe(true);
    await header.getByRole("link", { name: "Careers" }).click();
    await expect(page).toHaveURL(/\/careers$/);
    await expect
      .poll(() => mark.evaluate((svg: SVGSVGElement) => svg.animationsPaused()))
      .toBe(false);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(mark).toBeHidden();
    await expect(still).toBeVisible();
  });

  test("navbar link routes to a standalone page", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("button", { name: "Menu" }).click();
    const primaryNav = page.getByRole("navigation", { name: "Main" });
    await primaryNav
      .getByRole("link", { name: "Our team", exact: true })
      .click();

    await expect(page).toHaveURL(/\/about$/);
    await expect(
      page.getByRole("heading", {
        name: "Our team.",
        level: 1,
      }),
    ).toBeVisible();
  });

  test("the footer opens the dedicated contact page", async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("contentinfo")
      .getByRole("link", { name: "Contact", exact: true })
      .click();
    await expect(page).toHaveURL(/\/contact$/);
    await expect(
      page.getByRole("heading", { name: "Write to us." }),
    ).toBeVisible();
  });
});

test("the footer wave loads in view and respects reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const wave = page.locator("footer video");
  await expect(wave).not.toHaveAttribute("src");
  await wave.scrollIntoViewIfNeeded();
  await expect(wave).toHaveJSProperty("paused", false);
  await expect(wave).toHaveJSProperty("loop", true);
  await expect(wave).toHaveJSProperty("muted", true);
  await expect(wave).toHaveCSS("opacity", "1");
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(wave).toHaveJSProperty("paused", true);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await wave.scrollIntoViewIfNeeded();
  await expect(wave).not.toHaveAttribute("src");
  await expect(wave).toHaveCSS("opacity", "0");
  await expect(page.locator(".footer-wave")).toHaveCSS(
    "background-image",
    /footer-wave\.webp/,
  );
});

test.describe("contact form", () => {
  test("happy path submits and shows the success confirmation", async ({
    page,
  }) => {
    await page.goto("/contact");

    await page.getByLabel("Name").fill("Ada Lovelace");
    await page.getByLabel("Email").fill("ada@example.com");
    await page
      .getByLabel("Message")
      .fill("Hello BioAnalytiX team — this is an end-to-end smoke test.");

    await page.getByRole("button", { name: "Send message" }).click();

    // The Server Action delivers to the stubbed provider (200) and the form
    // swaps in its success confirmation (Requirement 3.9).
    await expect(page.getByText("Message sent")).toBeVisible();
    await expect(page.getByText(/your message has been sent/i)).toBeVisible();
  });
});
