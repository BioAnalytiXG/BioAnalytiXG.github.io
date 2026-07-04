import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Brain,
  GraduationCap,
  HeartPulse,
  type LucideIcon,
} from "lucide-react";

import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { absoluteUrl, routeMetadata, siteConfig } from "@/lib/site-config";

/**
 * Products overview page (`/products`).
 *
 * BioAnalytiX ships more than one product, so the navbar "Products" link and
 * the home hero "Our Products" CTA land here — a single overview that presents
 * both products and routes to each detail page — rather than on the Orasis-only
 * `/product` page.
 *
 * Follows the shared cross-page template: a light page-header band, token-only
 * styling, the `max-w-7xl` container, the `py-16 md:py-24` rhythm, lucide
 * iconography, and reduced-motion-aware {@link ScrollReveal} entrances. The
 * navbar and footer come from the root layout.
 */

const meta = routeMetadata.products;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: absoluteUrl(meta.path) },
  openGraph: {
    type: meta.ogType,
    siteName: siteConfig.name,
    title: meta.title,
    description: meta.description,
    url: absoluteUrl(meta.path),
    images: [{ url: meta.ogImage, width: 1200, height: 630, alt: meta.title }],
  },
  twitter: {
    card: meta.twitterCard,
    title: meta.title,
    description: meta.description,
    images: [meta.ogImage],
  },
};

interface ProductCard {
  name: string;
  category: string;
  icon: LucideIcon;
  logo: string;
  logoClassName: string;
  description: string;
  highlights: string[];
  href: string;
  cta: string;
}

const PRODUCTS: ProductCard[] = [
  {
    name: "Orasis AI",
    category: "Healthcare",
    icon: Brain,
    logo: "/images/orasisai-transparent.png",
    logoClassName: "h-auto w-full max-w-[16rem] brightness-0",
    description:
      "AI-assisted triage, detection, and structured reporting for non-contrast head CT — built to help radiologists read faster and more confidently.",
    highlights: [
      "Brain CT triage & prioritization",
      "Explainable detections with heatmaps",
      "PACS & RIS workflow integration",
    ],
    href: "/product",
    cta: "Explore Orasis AI",
  },
  {
    name: "Gnosis AI",
    category: "Education",
    icon: GraduationCap,
    logo: "/images/gnosisai-transparent.png",
    logoClassName: "h-auto w-full max-w-[11rem]",
    description:
      "An AI study companion for university students: personalized study plans, grounded explanations, quizzes, and flashcards — all rooted in official course material.",
    highlights: [
      "Personalized, course-grounded learning",
      "Explanations tied to your material",
      "Quizzes & flashcards to test recall",
    ],
    href: "/gnosis-ai",
    cta: "Explore Gnosis AI",
  },
];

const STAGGER_STEP_MS = 100;

export default function ProductsPage() {
  return (
    <>
      {/* Page-header band */}
      <section className="border-b border-border bg-background py-16 md:py-24">
        <div className="container">
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-primary">
              Our products
            </p>
            <h1 className="mt-4 text-foreground">
              Two AI platforms, one vision
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              BioAnalytiX builds trustworthy AI for healthcare and education.
              Explore each product below to see how we help professionals and
              learners make faster, smarter, more confident decisions.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Product cards */}
      <section
        aria-labelledby="products-heading"
        className="bg-background py-16 md:py-24"
      >
        <div className="container">
          <h2 id="products-heading" className="sr-only">
            BioAnalytiX products
          </h2>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {PRODUCTS.map((product, index) => {
              const Icon = product.icon;
              return (
                <ScrollReveal
                  key={product.name}
                  delay={index * STAGGER_STEP_MS}
                  className="h-full min-w-0"
                >
                  <article className="group flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md sm:p-8">
                    <div className="flex items-center gap-4">
                      <span className="inline-flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Icon
                          aria-hidden="true"
                          className="size-6"
                          strokeWidth={1.75}
                        />
                      </span>
                      <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-semibold text-brand-ink">
                        {product.category}
                      </span>
                    </div>

                    <img
                      src={product.logo}
                      alt={product.name}
                      className={`mt-6 ${product.logoClassName}`}
                    />

                    <p className="mt-4 text-base leading-relaxed text-muted">
                      {product.description}
                    </p>

                    <ul className="mt-6 space-y-2.5">
                      {product.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-foreground"
                        >
                          <HeartPulse
                            aria-hidden="true"
                            className="mt-0.5 size-4 shrink-0 text-primary"
                            strokeWidth={2}
                          />
                          {point}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-8">
                      <Link
                        href={product.href}
                        className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                      >
                        {product.cta}
                        <ArrowRight aria-hidden="true" className="size-4" />
                      </Link>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
