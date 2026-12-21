import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { mainNavCta } from "@/lib/site-config";

export function CtaSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <ScrollReveal>
          <div className="rounded-xl bg-primary px-6 py-16 text-center shadow-md md:px-16 md:py-20">
            <h2 className="mx-auto max-w-3xl text-balance text-primary-foreground">
              Interested in Orasis AI?
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
              Contact BioAnalytiX to discuss our work on brain CT review or explore a hospital partnership.
            </p>

            <div className="mt-10 flex justify-center">
              <Link
                href={mainNavCta.href}
                className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}
              >
                {mainNavCta.label}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export default CtaSection;
