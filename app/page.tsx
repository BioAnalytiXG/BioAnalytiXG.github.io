import { MotionArt } from "@/components/editorial/motion-art";
import { HeroTitle } from "@/components/editorial/hero-title";
import Image from "next/image";
import Link from "next/link";
import { CompanyData } from "@/components/structured-data";
import {
  ActionLink,
  Arrow,
  Band,
  Dot,
  TeamGallery,
  TextLink,
  Workspace,
} from "@/components/editorial/shared";
import { pressArticles } from "@/lib/site-config";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("home");
export default function HomePage() {
  const latest = pressArticles[0];
  return (
    <>
      <CompanyData />
      <section className="hero">
        <div className="copy">
          <HeroTitle />
          <p>
            We’re building Orasis AI with radiologists to help them prioritize
            head CT scans, review findings and draft reports.
          </p>
          <ActionLink href="/product">Explore Orasis AI</ActionLink>
        </div>
        <div className="art">
          <MotionArt name="brain">
            <Image
              src="/images/brain.png"
              width={1402}
              height={1122}
              preload
              sizes="(max-width:850px) 110vw,72vw"
              alt="Sculptural illustration of a brain dissolving into translucent mint voxels."
            />
          </MotionArt>
        </div>
        <aside className="update">
          <div className="newsline">
            <Dot>Latest news</Dot>
            <TextLink href="/press">View all</TextLink>
          </div>
          <Link className="newsitem" href={`/press/releases/${latest.slug}`}>
            {latest.title}
            <Arrow />
          </Link>
        </aside>
      </section>
      <section className="chunk product" id="orasis">
        <Workspace />
        <div>
          <Dot>Orasis AI</Dot>
          <h2>
            A second look
            <br />
            at head CT.
          </h2>
          <p>
            We’re developing a workspace for non-contrast head CT review.
            Radiologists could compare a suggested finding with the original
            scan, then decide what belongs in the report.
          </p>
          <ActionLink href="/product#how-it-works">
            See the proposed workflow
          </ActionLink>
        </div>
      </section>
      <div id="partners">
        <Band
          label="Hospital partnerships"
          title={
            <>
              Built with
              <br />
              radiologists.
            </>
          }
          href="/data-partner"
          action="Partner with us"
        >
          At the General Hospital of Larissa, radiologists are helping shape
          Orasis AI. We’d like to hear how your department works, from the first
          scan on the worklist to the final report.
        </Band>
      </div>
      <section className="people" id="team">
        <div className="spread">
          <h2>Our team.</h2>
          <ActionLink href="/about">About BioAnalytiX</ActionLink>
        </div>
        <TeamGallery />
      </section>
      <div id="contact">
        <Link href="/contact" className="sr-only focus:not-sr-only">
          Contact BioAnalytiX
        </Link>
      </div>
    </>
  );
}
