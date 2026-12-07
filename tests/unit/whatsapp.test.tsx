import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FloatingWhatsAppButton } from "@/components/shared/FloatingWhatsAppButton";
import {
  buildEnquiryWhatsAppMessage,
  buildEnquiryWhatsAppUrl,
  buildWhatsAppUrl,
  getContextualWhatsAppMessage,
  getContextualWhatsAppUrl,
} from "@/lib/whatsapp";

vi.mock("next/navigation", () => ({
  usePathname: () => "/industries/marble-stone-tiles",
}));

describe("WhatsApp URL helpers & contact separation", () => {
  it("builds base WhatsApp URL without query params when no message is passed", () => {
    expect(buildWhatsAppUrl()).toBe("https://wa.me/919023100608");
    expect(buildWhatsAppUrl("   ")).toBe("https://wa.me/919023100608");
  });

  it("properly encodes custom WhatsApp messages and never uses the calling number", () => {
    const url = buildWhatsAppUrl("Hello Navkriti AI & team!");
    expect(url).toBe(
      "https://wa.me/919023100608?text=Hello%20Navkriti%20AI%20%26%20team!"
    );
    expect(url).not.toContain("9213560608");
  });

  it("returns tailored contextual WhatsApp messages across services, industries, and locations", () => {
    const cases: Array<[string, RegExp]> = [
      ["/", /custom software, website, or AI/i],
      ["/services/website-development", /website design and development/i],
      ["/services/mobile-application-development", /Android or iOS mobile/i],
      ["/services/custom-software-development", /custom software/i],
      ["/ai-solutions/rag-knowledge-assistants", /custom AI solutions/i],
      ["/services/custom-crm-development", /custom CRM development/i],
      ["/industries/marble-stone-tiles", /marble, stone, or tiles/i],
      ["/industries/ivf-fertility-centres", /IVF and fertility/i],
      ["/industries/real-estate", /real estate/i],
      ["/industries/ecommerce-retail", /e-commerce software/i],
      ["/industries/manufacturing-distribution", /manufacturing and distribution/i],
      ["/industries/salons-beauty", /salon and beauty/i],
      ["/locations/silvassa", /Silvassa and Dadra & Nagar Haveli/i],
      ["/locations/gujarat", /Gujarat/i],
      ["/locations/mumbai", /Mumbai/i],
      ["/unknown-path", /discuss a software, web, or AI project/i],
    ];

    for (const [path, pattern] of cases) {
      const msg = getContextualWhatsAppMessage(path);
      expect(msg).toMatch(pattern);
      const url = getContextualWhatsAppUrl(path);
      expect(url.startsWith("https://wa.me/919023100608?text=")).toBe(true);
    }
  });

  it("renders FloatingWhatsAppButton with accessible label, contrast, and contextual route message", () => {
    render(<FloatingWhatsAppButton />);
    const link = screen.getByRole("link", {
      name: "Chat with Navkriti AI on WhatsApp",
    });
    expect(link).toHaveAttribute(
      "href",
      expect.stringContaining("https://wa.me/919023100608?text=")
    );
    expect(decodeURIComponent(link.getAttribute("href") ?? "")).toContain(
      "marble, stone, or tiles"
    );
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("builds safe non-sensitive post-submission enquiry WhatsApp message and encoded URL", () => {
    const msg = buildEnquiryWhatsAppMessage({
      referenceId: "NK-TEST-991",
      serviceInterest: "Custom CRM Development",
    });

    expect(msg).toContain("Hello Navkriti AI,");
    expect(msg).toContain("Enquiry Reference: NK-TEST-991");
    expect(msg).toContain("Service Interested In: Custom CRM Development");
    expect(msg).toContain("I would like to continue the conversation here.");

    const url = buildEnquiryWhatsAppUrl({
      referenceId: "NK-TEST-991",
      serviceInterest: "Custom CRM Development",
    });
    expect(url).toMatch(/^https:\/\/wa\.me\/919023100608\?text=/);
    expect(url).not.toContain("9213560608");
    expect(decodeURIComponent(url.split("?text=")[1] ?? "")).toBe(msg);
  });
});
