// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { sendBetaConfirmationEmail, sendBetaNotificationEmail, sendContactEmail } from "@/lib/email";
import { renderLetterhead } from "@/lib/email-letterhead";

const send = vi.hoisted(() => vi.fn());
vi.mock("server-only", () => ({}));
vi.mock("resend", () => ({
  Resend: class {
    emails = { send };
  },
}));

const contact = { name: "Alex Morgan", email: "alex+ct@example.org", message: "Hello\nSecond line" };

describe("Letterhead form emails", () => {
  beforeEach(() => {
    vi.stubEnv("RESEND_API_KEY", "mock");
    send.mockReset().mockResolvedValue({ error: null });
  });
  afterEach(() => { vi.unstubAllEnvs(); });

  it("sends a replyable team message and a visitor receipt", async () => {
    expect(await sendContactEmail(contact)).toBe(true);
    expect(send).toHaveBeenCalledTimes(2);
    const [[team], [visitor]] = send.mock.calls;
    expect(team).toMatchObject({
      from: "BioAnalytiX <info@bioanalytix.info>",
      to: "info@bioanalytix.info",
      replyTo: contact.email,
      subject: "New contact message from Alex Morgan",
    });
    expect(team.html).toContain("mailto:alex%2Bct@example.org");
    expect(visitor.to).toBe(contact.email);
    expect(visitor.replyTo).toBeUndefined();
    expect(visitor.html).toContain("Message received.");
    for (const mail of [team, visitor]) {
      expect(mail.text).toContain(contact.message);
      expect(mail.html).toContain("Hello<br>Second line");
      expect(mail.html).toContain("https://bioanalytix.io/images/email/letterhead-paper.png");
      expect(mail.html).toContain("https://bioanalytix.io/images/email/letterhead-white.png");
      expect(mail.html).toContain("prefers-color-scheme:dark");
      expect(mail.html).toContain("https://bioanalytix.io/images/email/letterhead-wave.jpg");
    }
  });

  it.each([
    ["careers", "careers", "Meet our team"],
    ["collaboration", "partnerships", "Explore Orasis AI"],
    ["beta", "beta", "Explore Orasis AI"],
  ] as const)("keeps %s details and CV visibility specific to the recipient", async (source, box, action) => {
    const record = {
      source, fullName: contact.name, email: contact.email,
      organization: "CT & MRI", role: "Engineer", cvDriveUrl: "https://example.org/cv.pdf",
    };
    expect(await sendBetaNotificationEmail(record)).toBe(true);
    expect(await sendBetaConfirmationEmail(record)).toBe(true);
    const [[team], [visitor]] = send.mock.calls;
    expect(team.to).toBe(`${box}@bioanalytix.info`);
    expect(team.replyTo).toBe(contact.email);
    expect(visitor.from).toBe(`BioAnalytiX <${team.to}>`);
    expect(visitor.to).toBe(contact.email);
    expect(visitor.html).toContain(action);
    expect(visitor.html).not.toContain("Your message");
    for (const mail of [team, visitor]) {
      expect(mail.html).toContain("CT &amp; MRI");
      expect(mail.text).toContain("Engineer");
      for (const body of [mail.html, mail.text]) {
        expect(body.includes(record.cvDriveUrl)).toBe(source === "careers" && mail === team);
      }
    }
  });

  it("escapes form content and uses the UTC receipt time", () => {
    const mail = renderLetterhead({
      source: "careers", email: contact.email, fullName: "Alex\r\nMorgan",
      message: '<img src="bad">', cvDriveUrl: "javascript:alert(1)",
    }, "team", new Date("2026-12-22T00:15:00+02:00"));
    expect(mail.subject).not.toMatch(/[\r\n]/);
    expect(mail.html).toContain("&lt;img src=&quot;bad&quot;&gt;");
    expect(mail.html).not.toContain("javascript:");
    expect(mail.html).toContain("21 Dec 2026, 22:15 UTC");
  });

  it("bases contact success on the team delivery even if confirmation fails", async () => {
    send.mockResolvedValueOnce({ error: null }).mockRejectedValueOnce(new Error("offline"));
    expect(await sendContactEmail(contact)).toBe(true);
    send.mockResolvedValueOnce({ error: "rejected" });
    expect(await sendContactEmail(contact)).toBe(false);
  });

  it("skips sending when unconfigured", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    expect(await sendContactEmail(contact)).toBe(false);
    expect(send).not.toHaveBeenCalled();
  });
});
