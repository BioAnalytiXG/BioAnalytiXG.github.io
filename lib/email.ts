import "server-only";

import { createHash } from "node:crypto";
import { Resend } from "resend";

import { renderLetterhead, type FormSubmission } from "@/lib/email-letterhead";
import type { ContactValues } from "@/lib/schemas";
import type { BetaSubmissionRecord } from "@/lib/submissions-store";
import { formMailboxes } from "@/lib/mailboxes";

async function deliver(
  record: FormSubmission,
  audience: "team" | "visitor",
  receivedAt = new Date(),
  submissionKey?: string,
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  const mailbox = formMailboxes[record.source];
  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: `BioAnalytiX <${mailbox}>`,
      ...(audience === "team"
        ? { to: mailbox, replyTo: record.email }
        : { to: record.email }),
      ...renderLetterhead(record, audience, receivedAt),
    }, submissionKey ? { idempotencyKey: `contact/${audience}/${submissionKey}` } : undefined);
    return !error;
  } catch {
    return false;
  }
}

export async function sendContactEmail(
  data: Pick<ContactValues, "name" | "email" | "message" | "submittedAt">,
): Promise<boolean> {
  const record = {
    source: "contact",
    fullName: data.name,
    email: data.email,
    message: data.message,
  } as const;
  const now = Date.now();
  // The letterhead displays UTC minutes. Match identical submissions in
  // that minute even across reloads, and keep the original minute on retry.
  const submittedAt = data.submittedAt ?? now;
  const time = submittedAt >= now - 86_400_000 && submittedAt <= now + 300_000
    ? submittedAt : now;
  const minute = Math.floor(time / 60_000);
  const receivedAt = new Date(minute * 60_000);
  const key = createHash("sha256")
    .update(JSON.stringify([minute, data.name, data.email, data.message]))
    .digest("hex");
  // A failed receipt must not invite the visitor to submit the same message again.
  const [delivered] = await Promise.all([
    deliver(record, "team", receivedAt, key),
    deliver(record, "visitor", receivedAt, key),
  ]);
  return delivered;
}

export function sendBetaConfirmationEmail(record: BetaSubmissionRecord): Promise<boolean> {
  return deliver(record, "visitor");
}

export function sendBetaNotificationEmail(record: BetaSubmissionRecord): Promise<boolean> {
  return deliver(record, "team");
}
