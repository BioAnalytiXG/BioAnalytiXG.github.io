import { SITE_URL } from "@/lib/site-config";
import type { BetaSubmissionRecord } from "@/lib/submissions-store";

export type FormSubmission = Omit<BetaSubmissionRecord, "source"> & {
  source: BetaSubmissionRecord["source"] | "contact";
};

const copyByForm = {
  contact: {
    label: "Contact",
    teamTitle: "New message.",
    teamSubject: "New contact message",
    title: "Message received.",
    subject: "We received your message",
    intro: "Thanks for getting in touch. We’ve received your message and will usually reply within one or two business days.",
  },
  collaboration: {
    label: "Partnerships",
    teamTitle: "New partnership inquiry.",
    teamSubject: "New partnership inquiry",
    title: "Request received.",
    subject: "We received your partnership request",
    intro: "Thank you for telling us about your department. Our partnerships team will review your message and follow up within a few business days.",
  },
  careers: {
    label: "Careers",
    teamTitle: "New application.",
    teamSubject: "New careers application",
    title: "Application received.",
    subject: "We received your application",
    intro: "Thank you for applying to BioAnalytiX. We’ll review your application and get in touch if a role opens up that matches your experience.",
  },
  beta: {
    label: "Beta access",
    teamTitle: "New beta request.",
    teamSubject: "New beta access request",
    title: "Request received.",
    subject: "We received your beta access request",
    intro: "Thank you for your interest in Orasis AI. We’ve recorded your request and will contact you if a place becomes available.",
  },
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const ink = "#132a29";
const labelStyle = "font:400 11px/16px Menlo,Consolas,monospace;letter-spacing:0.6px;text-transform:uppercase;color:#386458";
const table = 'role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"';

function action(label: string, url: string, arrow: string) {
  return `<a href="${escapeHtml(url)}" style="display:inline-block;max-width:100%;margin:0 20px 0 0;padding:12px 0 8px;border-bottom:1px solid ${ink};text-decoration:none;${labelStyle};color:${ink};font-size:12px">${escapeHtml(label)}&nbsp; <span style="font:18px/18px Arial,sans-serif">${arrow}</span></a>`;
}

/** One source of copy and submission details for both MIME alternatives. */
export function renderLetterhead(
  record: FormSubmission,
  audience: "visitor" | "team",
  receivedAt: Date,
) {
  const team = audience === "team";
  const copy = copyByForm[record.source];
  const name = record.fullName.replace(/[\r\n]+/g, " ").trim();
  const firstName = name.split(/\s+/)[0];
  const title = team ? copy.teamTitle : copy.title;
  const subject = team ? `${copy.teamSubject} from ${name}` : `${copy.subject} — BioAnalytiX`;
  const date = receivedAt.toLocaleDateString("en-GB", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
  });
  const time = receivedAt.toISOString().slice(11, 16);
  const fields: [string, string][] = [];
  if (record.organization) fields.push(["Organization", record.organization]);
  if (record.role) fields.push(["Role", record.role]);
  if (team) fields.push(["Received", `${date}, ${time} UTC`]);

  const careers = record.source === "careers";
  const cv = team && careers && record.cvDriveUrl?.startsWith("https://")
    ? record.cvDriveUrl : undefined;
  const mailto = "mailto:" + encodeURIComponent(record.email).replace(/%40/g, "@");
  const link = careers ? `${SITE_URL}/about` : `${SITE_URL}/product`;
  const label = careers ? "Meet our team" : "Explore Orasis AI";
  const messageLabel = team ? "Message" : "Your message";

  const text = [
    `BioAnalytiX · ${copy.label} · ${date}`,
    title,
    team ? `${name}\n${record.email}` : `Hi ${firstName},\n\n${copy.intro}`,
    fields.map(([key, value]) => `${key}: ${value}`).join("\n"),
    record.message && `${messageLabel}\n${record.message}`,
    team ? `Reply to ${firstName}: ${record.email}` : `${label}: ${link}`,
    cv && `View CV: ${cv}`,
    `${SITE_URL} · Thessaloniki, Greece`,
  ].filter(Boolean).join("\n\n");

  const intro = team
    ? `<h2 style="margin:0 0 5px;font-size:29px;font-weight:400;line-height:1.12;letter-spacing:-1px">${escapeHtml(name)}</h2>
       <a href="${escapeHtml(mailto)}" style="color:#226554;text-decoration:underline;font-size:16px;word-break:break-all">${escapeHtml(record.email)}</a>`
    : `<p style="margin:0 0 12px">Hi ${escapeHtml(firstName)},</p><p style="margin:0">${copy.intro}</p>`;
  const details = fields.length ? `<table ${table} class="details" style="margin-top:24px;table-layout:fixed;border-bottom:1px solid #c8d8d1">
    ${fields.map(([key, value]) => `<tr>
      <td width="38%" style="border-top:1px solid #c8d8d1;padding:11px 0;${labelStyle}">${key}</td>
      <td align="right" style="border-top:1px solid #c8d8d1;padding:11px 0;font-size:15px;line-height:1.4">${escapeHtml(value)}</td>
    </tr>`).join("")}
  </table>` : "";
  const message = record.message ? `<div style="border-left:2px solid #78b9a2;padding-left:18px;margin-top:26px">
    <p class="message-label" style="margin:0 0 10px;${labelStyle}">${messageLabel}</p>
    <p style="margin:0">${escapeHtml(record.message).replace(/\r\n?|\n/g, "<br>")}</p>
  </div>` : "";
  const actions = team
    ? action(`Reply to ${firstName}`, mailto, "→") + (cv ? action("View CV", cv, "↗") : "")
    : action(label, link, "→");

  // The default wordmark includes its own paper backing for apps that invert
  // the message background but discard media queries and leave images intact.
  const logo = `<a href="${SITE_URL}" style="color:${ink};text-decoration:none">
    <img class="paper-logo" src="${SITE_URL}/images/email/letterhead-paper.png" alt="BioAnalytiX — Rethink Intelligence" width="204" style="display:block;border:0;width:204px;max-width:100%;height:auto;margin-left:-8px">
    <!--[if !mso]><!-->
    <img class="white-logo" src="${SITE_URL}/images/email/letterhead-white.png" alt="BioAnalytiX — Rethink Intelligence" width="188" style="display:none;max-height:0;overflow:hidden;border:0;width:188px;max-width:100%;height:auto;mso-hide:all">
    <!--<![endif]-->
  </a>`;

  const html = `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<title>${title}</title>
<style>
  :root {color-scheme:light dark;supported-color-schemes:light dark}
  @media (prefers-color-scheme:dark) {
    body, .canvas {background:#0d1918!important}
    .sheet {background:#132725!important;color:#eff8f4!important}
    .paper-logo {display:none!important}
    .white-logo {display:block!important;max-height:none!important;overflow:visible!important}
    .mast {border-color:#9bbcb2!important}
    .date, .category, .category span, .details td:first-child, .message-label, .footer td {color:#abd5c8!important}
    .details, .details td {border-color:#395752!important}
    a {color:#a7e8d2!important;border-color:#a7e8d2!important}
    .wave {filter:invert(1) hue-rotate(180deg) brightness(1.45);mix-blend-mode:screen}
  }
  @media only screen and (max-width:480px) {
    .outer {padding:0!important}
    .body {padding:24px 6% 0!important;font-size:15px!important}
    .paper-logo {width:168px!important;margin-left:-6px!important}
    .white-logo {width:155px!important}
    .date {font-size:10px!important}
    .mast {padding-bottom:20px!important}
    .category {margin:24px 0 10px!important}
    h1 {font-size:32px!important;margin-bottom:20px!important}
    h2 {font-size:24px!important}
    .footer {padding:8px 6% 18px!important}
    .footer td {font-size:12px!important}
  }
</style></head>
<body style="margin:0;padding:0;background:#e9efec;color:${ink};font-family:'Helvetica Neue',Helvetica,Arial,sans-serif">
<table ${table} class="canvas" bgcolor="#e9efec"><tr><td class="outer" align="center" style="padding:12px 0">
<!--[if mso]><table role="presentation" width="600" cellspacing="0" cellpadding="0"><tr><td><![endif]-->
<table ${table} class="sheet" bgcolor="#fcfdfb" style="max-width:600px;table-layout:fixed;color:${ink};font-family:'Helvetica Neue',Helvetica,Arial,sans-serif">
  <tr><td class="body" align="left" style="padding:26px 7% 0;font-size:17px;line-height:1.52;overflow-wrap:anywhere;word-break:break-word">
    <table ${table}><tr>
      <td class="mast" style="padding-bottom:30px;border-bottom:1px solid ${ink}">
        ${logo}
      </td>
      <td class="mast date" align="right" style="padding:0 0 30px 6px;border-bottom:1px solid ${ink};white-space:nowrap;${labelStyle}">${date}</td>
    </tr></table>
    <p class="category" style="margin:34px 0 14px;${labelStyle}"><span style="color:#337e68">&#9632;</span>&nbsp;${copy.label}</p>
    <h1 style="margin:0 0 28px;font-size:42px;font-weight:400;line-height:1.05;letter-spacing:-0.045em">${title}</h1>
    ${intro}
    ${details}
    ${message}
    <div style="margin:18px 0 24px">${actions}</div>
  </td></tr>
  <tr><td><img class="wave" src="${SITE_URL}/images/email/letterhead-wave.jpg" width="600" alt="" style="display:block;border:0;width:100%;height:auto"></td></tr>
  <tr><td class="footer" style="padding:10px 7% 20px">
    <table ${table}><tr>
      <td style="font-size:13px"><a href="${SITE_URL}" style="color:${ink};text-decoration:none">bioanalytix.io</a></td>
      <td align="right" style="color:#365f54;font-size:13px">Thessaloniki, Greece</td>
    </tr></table>
  </td></tr>
</table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table>
</body></html>`;
  return { subject, html, text };
}
