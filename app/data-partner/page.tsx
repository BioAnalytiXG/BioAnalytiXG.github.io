import { MotionArt } from "@/components/editorial/motion-art";
import Image from "next/image";
import { ActionLink, Band, Dot, Rows } from "@/components/editorial/shared";
import { Inquiry } from "@/components/editorial/inquiry";
import { Breadcrumbs } from "@/components/structured-data";
import { pageMetadata } from "@/lib/page-metadata";
export const metadata = pageMetadata("dataPartner");
export default function DataPartnerPage() {
  return (
    <>
      <Breadcrumbs trail={[["Hospital partnerships", "/data-partner"]]} />
      <section className="wash lead partnership">
        <div>
          <Dot>Hospital partnerships</Dot>
          <h1>
            Design Orasis AI
            <br />
            with us.
          </h1>
          <p>
            We invite hospital radiology and IT teams to review early prototypes
            and help us understand how head CT review works in their
            departments.
          </p>
          <ActionLink href="#apply">Start a conversation</ActionLink>
          <small>
            Orasis AI is in development and unavailable for clinical use.
          </small>
        </div>
        <MotionArt name="partnership" className="rings">
          <Image
            src="/images/partnership.png"
            width={1448}
            height={1086}
            alt=""
            sizes="(max-width:850px) 85vw,50vw"
            preload
          />
        </MotionArt>
      </section>
      <Rows
        label="Prototype review"
        title={
          <>
            Where your team
            <br />
            can help.
          </>
        }
        items={[
          [
            "Case priority",
            "What should a radiologist see before opening a flagged head CT scan?",
          ],
          [
            "Reporting",
            "How does your department organize findings and impressions in a typical report?",
          ],
          [
            "Scan review",
            "Compare a sample image with and without a highlight. When does the overlay get in the way?",
            "/product#how-it-works",
          ],
          [
            "Data privacy",
            "We can discuss your hospital’s data policies without exchanging patient information.",
          ],
        ]}
      />
      <Band
        label="Clinical collaboration"
        title={
          <>
            General Hospital
            <br />
            of Larissa.
          </>
        }
        href="/press/releases/partnership-renewal"
        action="Read the announcement"
      >
        Radiologists in Larissa are helping us understand how a case moves from
        the worklist to the final report. Their feedback shapes the tools we
        prototype.
      </Band>
      <Inquiry kind="collaboration" />
    </>
  );
}
