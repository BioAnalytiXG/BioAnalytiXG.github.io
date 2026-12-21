import { ProductData, Breadcrumbs } from "@/components/structured-data";
import {
  ActionLink,
  Band,
  Dot,
  Rows,
  Workspace,
} from "@/components/editorial/shared";
import { Workflow } from "@/components/editorial/workflow";
import { pageMetadata } from "@/lib/page-metadata";
import { productQuestions } from "@/lib/discovery";

export const metadata = pageMetadata("product");
export default function ProductPage() {
  return (
    <div className="page-product">
      <Breadcrumbs trail={[["Orasis AI", "/product"]]} />
      <ProductData />
      <section className="wash lead orasis" id="development">
        <div>
          <Dot>Radiology AI platform · MVP in development</Dot>
          <h1>Orasis AI.</h1>
          <p>
            AI support for non-contrast head CT review, from prioritizing scans
            to drafting structured reports. We’re developing Orasis AI with the
            General Hospital of Larissa.
          </p>
          <ActionLink href="#how-it-works">See how it works</ActionLink>
          <small>In development. Not available for clinical use.</small>
        </div>
        <Workspace hero />
      </section>
      <Workflow />
      <div className="light">
        <Rows
          id="capabilities"
          label="In development"
          title="Capabilities."
          items={[
            [
              "Triage",
              "Priority flags could help radiologists decide which scan to open next.",
            ],
            [
              "Hemorrhage",
              "A heatmap could highlight a possible hemorrhage for closer review.",
            ],
            [
              "Mass effect",
              "Proposed tools would help radiologists assess mass effect and midline shift.",
            ],
            [
              "Reporting",
              "A structured draft would separate findings from the final impression.",
            ],
          ]}
        />
      </div>
      <section className="pad split" id="faq">
        <div>
          <Dot>Orasis AI</Dot>
          <h2>Questions.</h2>
        </div>
        <div>
          {productQuestions.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <Band
        label="Hospital partnerships"
        title="Built with radiologists."
        href="/data-partner"
        action="Partner with us"
      >
        We’re working with hospital teams to understand how they review scans
        and draft reports. Tell us where your team needs support.
      </Band>
    </div>
  );
}
