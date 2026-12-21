import { BetaApplicationForm } from "@/components/forms/beta-application-form";
import { ContactForm } from "@/components/forms/contact-form";
import { Dot } from "./shared";

export function Inquiry({
  kind,
}: {
  kind: "careers" | "collaboration" | "contact";
}) {
  const career = kind === "careers",
    contact = kind === "contact";
  return (
    <section className="pad split intake" id="apply">
      <div>
        <Dot>
          {contact
            ? "Thessaloniki, Greece"
            : career
              ? "Careers"
              : "Partnerships"}
        </Dot>
        <h2>
          {career
            ? "Join our talent pool."
            : contact
              ? "Write to us."
              : "Let’s talk."}
        </h2>
        <p>
          {career ? (
            "Introduce yourself and tell us what you’d like to work on."
          ) : contact ? (
            <>
              For press, product or general inquiries, write to us here or email{" "}
              <a href="mailto:info@bioanalytix.info">info@bioanalytix.info</a>.
              Please leave out patient information.
            </>
          ) : (
            "Tell us about your institution and the part of your workflow you’d like to improve. Please leave out patient information and scan data."
          )}
        </p>
      </div>
      <div>
        {contact ? (
          <ContactForm />
        ) : career ? (
          <BetaApplicationForm source="careers" />
        ) : (
          <BetaApplicationForm
            source="collaboration"
            submitLabel="Start the conversation"
            pendingLabel="Sending…"
            successTitle="Message sent"
            successMessage="Thanks for reaching out. Our team will follow up to explore a collaboration."
          />
        )}
      </div>
    </section>
  );
}
