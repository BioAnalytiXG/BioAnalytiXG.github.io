import Link from "next/link";
import { ArrowRight, Construction } from "lucide-react";

import { HeroIllustration } from "@/components/hero-illustration";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { Card } from "@/components/ui/card";
import MarqueePartners from "@/components/marquee-partners";

/**
 * Home hero (split layout).
 *
 * Left column carries the brand positioning copy — an eyebrow, a bold display
 * headline with a teal "sees deeper." accent, supporting lead, two CTAs, and a
 * low-key "trusted by" partner strip. The right column renders {@link HeroVisual},
 * a lightweight CSS/SVG mock of the Orasis AI workspace with a floating
 * "in development" card, so the section needs no bitmap asset.
 *
 * Layout uses the shared `container`, the standard `py-16 md:py-24` rhythm, and
 * the reduced-motion-aware {@link ScrollReveal} wrapper for entrance.
 */

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Soft ambient background glows */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-32 -top-24 h-[36rem] w-[36rem] rounded-full bg-primary/[0.06] blur-3xl" />
        <div className="absolute -left-40 top-48 h-[28rem] w-[28rem] rounded-full bg-primary/[0.05] blur-3xl" />
      </div>

      <div className="container py-16 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Copy column */}
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink">
              Radiology AI · Thessaloniki, Greece
            </p>

            <h1 className="mt-5 max-w-xl text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-foreground sm:text-5xl md:text-6xl">
              Medical imaging AI that{" "}
              <span className="text-primary">sees deeper.</span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
              BioAnalytiX is developing Orasis AI to help radiologists prioritize non-contrast head CT scans, review findings, and draft structured reports.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                href="/product"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-sm transition-colors hover:bg-accent/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Explore Orasis AI
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                About BioAnalytiX
              </Link>
            </div>

            {/* Trust strip */}
            <div className="mt-14">
              <p className="text-xs font-medium text-muted">
                Trusted by partners and institutions
              </p>
              <div className="mt-5">
                <MarqueePartners />
              </div>
            </div>
          </div>

          {/* Visual column */}
          <ScrollReveal delay={120} className="min-w-0">
            <HeroVisual />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

/**
 * Hero product visual. Renders the {@link HeroIllustration} SVG scene with a
 * floating {@link DevelopmentCard} card overlay for polish.
 */
function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md sm:max-w-xl">
      {/* Vector hero illustration */}
      <HeroIllustration className="h-auto w-full" />

      {/* Floating development status card — scaled down on small screens so it stays
          clear of the illustration edge and never overflows the viewport. */}
      <div className="absolute -bottom-4 right-0 origin-bottom-right scale-[0.78] sm:-bottom-6 sm:right-2 sm:scale-100">
        <DevelopmentCard />
      </div>
    </div>
  );
}

function DevelopmentCard() {
  return (
    <Card className="w-56 gap-0 rounded-xl border-border px-4 py-4 shadow-lg">
      <div className="flex items-center gap-2">
        <Construction aria-hidden="true" className="size-4 text-brand-ink" />
        <span className="text-sm font-semibold text-foreground">Orasis AI</span>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">MVP in development</p>
      <p className="mt-2 text-xs font-medium text-brand-ink">Not for clinical use</p>
    </Card>
  );
}
