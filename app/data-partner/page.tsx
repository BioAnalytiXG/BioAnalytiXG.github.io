import { Breadcrumbs } from "@/components/structured-data";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Handshake,
  Database,
  Stethoscope,
  ShieldCheck,
  Building2,
  FlaskConical,
  type LucideIcon,
} from "lucide-react";

import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { BetaApplicationForm } from "@/components/forms/beta-application-form";
import { absoluteUrl, routeMetadata, siteConfig } from "@/lib/site-config";

const meta = routeMetadata.dataPartner;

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

/** Per-card stagger step (ms) for the scroll-reveal cascade. */
const STAGGER_STEP_MS = 80;

interface Highlight {
  icon: LucideIcon;
  title: string;
  description: string;
}

const HIGHLIGHTS: Highlight[] = [
  {
    icon: Stethoscope,
    title: "Case priority",
    description:
      "Which details should a radiologist see before opening a flagged head CT scan?",
  },
  {
    icon: Database,
    title: "Reporting",
    description:
      "Show us how your department organizes findings and impressions in a typical report.",
  },
  {
    icon: FlaskConical,
    title: "Prototype review",
    description:
      "Review a sample scan with and without a highlight. Tell us when the overlay gets in the way.",
  },
  {
    icon: ShieldCheck,
    title: "Data privacy",
    description:
      "We can discuss your data policies without exchanging patient information.",
  },
];

export default function DataPartnerPage() {
  return (
    <div className="orasis-theme">
      <Breadcrumbs trail={[["Hospital partnerships", "/data-partner"]]} />
      {/* Page-header band */}
      <section className="border-b border-border bg-background py-16 md:py-24">
        <div className="container">
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-brand-soft px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-brand-ink">
              <Handshake aria-hidden="true" className="size-4" />
              Hospital partnerships
            </p>
            <h1 className="mt-5 text-foreground">
              Help design AI tools for head CT review
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              BioAnalytiX invites hospital radiology and IT teams to review Orasis AI prototypes and shape how the software fits their workflow.
              Orasis AI is in development and unavailable for clinical use.
            </p>
            <p className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-muted">
              <Building2 aria-hidden="true" className="size-4 text-brand-ink" />
              <Link href="/press/releases/partnership-renewal" className="underline underline-offset-4">
                Our collaboration with the General Hospital of Larissa
              </Link>
            </p>
            <div className="mt-6">
              <a href="#apply" className="font-semibold text-brand-ink underline underline-offset-4">Contact the partnerships team</a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* What a partnership looks like */}
      <section
        aria-labelledby="partner-highlights-heading"
        className="bg-surface py-16 md:py-24"
      >
        <div className="container">
          <ScrollReveal className="mx-auto max-w-2xl text-center">
            <h2 id="partner-highlights-heading" className="text-foreground">
              What can your radiology team contribute?
            </h2>
            <p className="mt-4 text-lg text-muted">
              Start with our{" "}
              <Link href="/product#how-it-works" className="font-medium text-brand-ink underline underline-offset-4">
                non-contrast head CT workflow
              </Link>. Tell our developers where it differs from a typical shift in your department. You can use a fictional example.
            </p>
          </ScrollReveal>

          <ul className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {HIGHLIGHTS.map((item, index) => {
              const Icon = item.icon;
              return (
                <li key={item.title}>
                  <ScrollReveal delay={index * STAGGER_STEP_MS} className="h-full">
                    <div className="flex h-full flex-col rounded-lg border border-border bg-card p-6 shadow-sm">
                      <span className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand-ink">
                        <Icon aria-hidden="true" className="size-5" strokeWidth={2} />
                      </span>
                      <h3 className="mt-5 text-lg font-semibold text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </div>
                  </ScrollReveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Contact form */}
      <section
        id="apply"
        aria-labelledby="partner-apply-heading"
        className="scroll-mt-36 bg-background py-16 md:py-24"
      >
        <div className="container">
          <ScrollReveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-brand-ink">
              Partner with us
            </p>
            <h2 id="partner-apply-heading" className="mt-3 text-foreground">
              Let&apos;s talk
            </h2>
            <p className="mt-4 text-lg text-muted">
              Share your institution and workflow needs. We’ll follow up by email to discuss next steps.
              Please leave out patient information and scan data.
            </p>
          </ScrollReveal>

          <ScrollReveal className="mx-auto mt-12 max-w-xl" delay={120}>
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm md:p-8">
              <BetaApplicationForm
                source="collaboration"
                submitLabel="Start the conversation"
                pendingLabel="Sending…"
                successTitle="Message sent"
                successMessage="Thanks for reaching out — our team will follow up to explore a collaboration."
              />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
