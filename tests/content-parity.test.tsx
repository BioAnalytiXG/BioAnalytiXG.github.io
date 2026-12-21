import HomePage from "@/app/page";
import { teamMembers } from "@/lib/team";
import { pressArticles } from "@/lib/site-config";
import { existsSync } from "node:fs";
import { join } from "node:path";

import { render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  ProductFeatures,
  DEFAULT_FEATURES,
} from "@/components/sections/product-features";

const ROOT = process.cwd();
const APP_DIR = join(ROOT, "app");

describe("Property 1: Content parity — primary routes exist (Req 1.1)", () => {
  // One route file per page. The 404 is a catch-all handled by `not-found.tsx`
  // at the app root; the others are `page.tsx` files under their segments.
  const ROUTE_FILES: Array<{ label: string; path: string }> = [
    { label: "Home", path: join(APP_DIR, "page.tsx") },
    { label: "About Us", path: join(APP_DIR, "about", "page.tsx") },
    {
      label: "Our Product / Orasis AI",
      path: join(APP_DIR, "product", "page.tsx"),
    },
    { label: "Press & News", path: join(APP_DIR, "press", "page.tsx") },
    { label: "Contact", path: join(APP_DIR, "contact", "page.tsx") },
    { label: "Partnerships", path: join(APP_DIR, "data-partner", "page.tsx") },
    { label: "Careers", path: join(APP_DIR, "careers", "page.tsx") },
    {
      label: "Privacy Policy",
      path: join(APP_DIR, "privacy-policy", "page.tsx"),
    },
    {
      label: "Terms & Conditions",
      path: join(APP_DIR, "terms-conditions", "page.tsx"),
    },
    { label: "404 (catch-all)", path: join(APP_DIR, "not-found.tsx") },
  ];

  it("covers all primary routes and the 404 page", () => {
    expect(ROUTE_FILES).toHaveLength(10);
  });

  it.each(ROUTE_FILES)("provides a route file for $label", ({ path }) => {
    expect(existsSync(path), `${path} must exist`).toBe(true);
  });
});

describe("Homepage destinations", () => {
  it("links to the product walkthrough, hospital partnerships, team and latest news", () => {
    render(<HomePage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /Rethink\s*radiology/,
    );
    const links = screen
      .getAllByRole("link")
      .map((a) => a.getAttribute("href"));
    expect(links).toEqual(
      expect.arrayContaining([
        "/product",
        "/product#how-it-works",
        "/data-partner",
        "/about",
        "/press",
        `/press/releases/${pressArticles[0].slug}`,
        ...teamMembers.map((m) => `/about/${m.slug}`),
      ]),
    );
  });
});

describe("Property 1: Content parity — product features renders exactly six (Req 1.4)", () => {
  beforeEach(() => {
    // ProductFeatures wraps cards in ScrollReveal, which reads the reduced-motion
    // preference. Forcing reduced motion makes it render the static final frame
    // (no IntersectionObserver), so the render is deterministic in jsdom.
    vi.stubGlobal(
      "matchMedia",
      vi.fn().mockImplementation((query: string) => ({
        matches: query.includes("prefers-reduced-motion"),
        media: query,
        onchange: null,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        addListener: vi.fn(),
        removeListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("ships exactly six default features in source", () => {
    expect(DEFAULT_FEATURES).toHaveLength(6);
  });

  it("renders exactly six feature cards", () => {
    render(<ProductFeatures />);

    // Each feature is a list item; the section's only list is the feature grid.
    const list = screen.getByRole("list");
    const cards = within(list).getAllByRole("listitem");
    expect(cards).toHaveLength(6);
  });

  it("renders exactly six feature titles (one h3 per card)", () => {
    render(<ProductFeatures />);

    const titles = screen.getAllByRole("heading", { level: 3 });
    expect(titles).toHaveLength(6);
  });

  it("renders each provided feature exactly once", () => {
    render(<ProductFeatures />);

    for (const feature of DEFAULT_FEATURES) {
      expect(
        screen.getByRole("heading", { level: 3, name: feature.title }),
      ).toBeInTheDocument();
    }
  });
});
