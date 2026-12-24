import { BetaApplicationForm } from "@/components/forms/beta-application-form";
import { ContactForm } from "@/components/forms/contact-form";
import { formMailboxes, mailboxes } from "@/lib/mailboxes";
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
            "Use the form or email the team directly. Please leave out patient information."
          ) : (
            "Tell us about your institution and the part of your workflow you’d like to improve. Please leave out patient information and scan data."
          )}
        </p>
        {contact ? (
          <dl className="mt-6 grid gap-3 text-base">
            {[
              ["General inquiries", mailboxes.contact],
              ["Press", mailboxes.info],
              ["Support", mailboxes.support],
              ["Partnerships", mailboxes.partnerships],
              ["Careers", mailboxes.careers],
            ].map(([label, address]) => (
              <div key={address} className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-4">
                <dt className="w-36">{label}</dt>
                <dd><a href={`mailto:${address}`}>{address}</a></dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="mt-6">
            {career ? "Questions about careers? " : "Prefer email? "}
            <a href={`mailto:${formMailboxes[kind]}`}>{formMailboxes[kind]}</a>
          </p>
        )}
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
