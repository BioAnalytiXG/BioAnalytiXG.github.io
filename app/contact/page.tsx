import { Dot, Rows } from "@/components/editorial/shared";
import { Inquiry } from "@/components/editorial/inquiry";
import { Breadcrumbs } from "@/components/structured-data";
import { pageMetadata } from "@/lib/page-metadata";
export const metadata = pageMetadata("contact");
export default function ContactPage() {
  return (
    <>
      <Breadcrumbs trail={[["Contact", "/contact"]]} />
      <section className="wash intro">
        <Dot>BioAnalytiX</Dot>
        <h1>Get in touch.</h1>
      </section>
      <Inquiry kind="contact" />
      <div className="light">
        <Rows
          label="More ways to connect"
          title="Other inquiries."
          items={[
            ["Hospitals", "Discuss a partnership", "/data-partner#apply"],
            ["Careers", "Join our talent pool", "/careers#apply"],
            ["Press", "Explore the newsroom", "/press"],
          ]}
        />
      </div>
    </>
  );
}
