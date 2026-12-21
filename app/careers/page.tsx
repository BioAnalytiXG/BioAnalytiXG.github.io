import { MotionArt } from "@/components/editorial/motion-art";
import Image from "next/image";
import { ActionLink, Band, Dot, Rows } from "@/components/editorial/shared";
import { Inquiry } from "@/components/editorial/inquiry";
import { Breadcrumbs } from "@/components/structured-data";
import { pageMetadata } from "@/lib/page-metadata";
export const metadata = pageMetadata("careers");
export default function CareersPage() {
  return (
    <>
      <Breadcrumbs trail={[["Careers", "/careers"]]} />
      <section className="wash lead careers">
        <div>
          <Dot>Careers · Thessaloniki, Greece</Dot>
          <h1>Join our team.</h1>
          <p>
            We’re building software for radiologists. If you work in medicine,
            machine learning or software engineering, we’d love to hear from
            you.
          </p>
          <ActionLink href="#apply">Join our talent pool</ActionLink>
          <small>We’ll get in touch when a relevant role opens.</small>
        </div>
        <MotionArt name="career-steps" className="career-art">
          <Image
            src="/images/career-steps.png"
            alt=""
            width={1254}
            height={1254}
            sizes="(max-width: 850px) 80vw, 42vw"
            preload
          />
        </MotionArt>
      </section>
      <Rows
        label="Working together"
        title={
          <>
            Life at
            <br />
            BioAnalytiX.
          </>
        }
        items={[
          [
            "Clinical input",
            "Work with clinicians to understand the decisions radiologists make as they read a head CT.",
          ],
          [
            "Engineering",
            "Build tools for comparing scans, reviewing suggestions and drafting structured reports.",
          ],
          [
            "Learning",
            "Learn from teammates across medicine and engineering, with opportunities for mentorship, courses and conferences.",
            "/about",
          ],
        ]}
      />
      <Band
        label="Hiring process"
        title="What happens next?"
        href="/about"
        action="Meet the team"
      >
        We review talent pool applications and reach out when a suitable
        position opens. A technical interview and a conversation with the
        founders come before an offer.
      </Band>
      <Inquiry kind="careers" />
    </>
  );
}
