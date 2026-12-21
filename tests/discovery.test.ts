import { afterEach, describe, expect, it, vi } from "vitest";
import { aiReferrer, trackWithConsent } from "@/lib/analytics";
import { company, orasis, overview } from "@/lib/discovery";
import { absoluteUrl, routeMetadata } from "@/lib/site-config";
import sitemap from "@/app/sitemap";

describe("Search and AI discovery", () => {
  it("uses the production host and only known modification dates", () => {
    for (const { url, lastModified } of sitemap()) {
      expect(new URL(url).origin).toBe("https://www.bioanalytix.info");
      if (lastModified) expect(url).toContain("/press/releases/");
      expect(url).not.toBe(absoluteUrl("/products"));
    }
  });

  it("shares the product, development status and partnership links", () => {
    expect(company.product).toBe(absoluteUrl(routeMetadata.product.path));
    expect(company.product).toBe(orasis.url);
    expect(orasis.availableForClinicalUse).toBe(false);
    expect(overview(false)).toContain(orasis.partnershipForm);
    expect(overview(true)).toContain("not available for clinical use");
    for (const { question, answer } of orasis.questions) {
      expect(overview(true)).toContain(question);
      expect(overview(true)).toContain(answer);
    }
  });
});

describe("Consent and attribution", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("only identifies known referrers by hostname", () => {
    expect(aiReferrer("https://chatgpt.com/?q=test")).toBe("ChatGPT");
    expect(aiReferrer("https://www.perplexity.ai/search")).toBe("Perplexity");
    expect(aiReferrer("https://notchatgpt.com")).toBeUndefined();
    expect(aiReferrer("https://chatgpt.com.example.org")).toBeUndefined();
    expect(aiReferrer("")).toBeUndefined();
  });

  it("stops collecting events after withdrawal even if gtag remains loaded", () => {
    const gtag = vi.fn();
    vi.stubGlobal("gtag", gtag);
    const getItem = vi
      .fn()
      .mockReturnValueOnce(null)
      .mockReturnValueOnce("granted")
      .mockReturnValueOnce("denied");
    vi.stubGlobal("localStorage", { getItem });
    for (let i = 0; i < 3; i++)
      trackWithConsent("generate_lead", { form_type: "contact" });
    expect(gtag).toHaveBeenCalledTimes(1);
    expect(gtag).toHaveBeenCalledWith("event", "generate_lead", {
      form_type: "contact",
    });
  });
});
