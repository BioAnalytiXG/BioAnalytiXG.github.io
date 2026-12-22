import "server-only";

import { Resend } from "resend";

import { renderLetterhead, type FormSubmission } from "@/lib/email-letterhead";
import type { ContactValues } from "@/lib/schemas";
import type { BetaSubmissionRecord } from "@/lib/submissions-store";

const FORM_MAILBOX: Record<FormSubmission["source"], string> = {
  contact: "info@bioanalytix.info",
  careers: "careers@bioanalytix.info",
  beta: "beta@bioanalytix.info",
  collaboration: "partnerships@bioanalytix.info",
};

async function deliver(
  record: FormSubmission,
  audience: "team" | "visitor",
  receivedAt = new Date(),
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  const mailbox = FORM_MAILBOX[record.source];
  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: `BioAnalytiX <${mailbox}>`,
      ...(audience === "team"
        ? { to: mailbox, replyTo: record.email }
        : { to: record.email }),
      ...renderLetterhead(record, audience, receivedAt),
    });
    return !error;
  } catch {
    return false;
  }
}

export async function sendContactEmail(
  data: Pick<ContactValues, "name" | "email" | "message">,
): Promise<boolean> {
  const record = {
    source: "contact",
    fullName: data.name,
    email: data.email,
    message: data.message,
  } as const;
  const receivedAt = new Date();
  // A failed receipt must not invite the visitor to submit the same message again.
  const [delivered] = await Promise.all([
    deliver(record, "team", receivedAt),
    deliver(record, "visitor", receivedAt),
  ]);
  return delivered;
}

export function sendBetaConfirmationEmail(record: BetaSubmissionRecord): Promise<boolean> {
  return deliver(record, "visitor");
}

export function sendBetaNotificationEmail(record: BetaSubmissionRecord): Promise<boolean> {
  return deliver(record, "team");
}
