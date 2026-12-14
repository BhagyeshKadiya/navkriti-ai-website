import { describe, expect, it } from "vitest";
import { commerceEnquirySchema } from "@/lib/schemas/commerce-enquiry";
import {
  buildCommerce360WhatsAppMessage,
  buildCommerce360WhatsAppUrl,
  COMMERCE360_WHATSAPP_NUMBER,
} from "@/lib/whatsapp";

function validInput(overrides: Record<string, unknown> = {}) {
  return {
    brand_name: "Aurelia Crafts",
    contact_person: "Rohan Mehta",
    contact_number: "9876543210",
    email: "rohan@aureliacrafts.in",
    no_website: false,
    website_link: "https://aureliacrafts.in",
    approx_skus: 250,
    budget_150000: "Yes",
    contact_consent: true,
    ...overrides,
  };
}

describe("Commerce 360 Enquiry Schema (WhatsApp-only)", () => {
  it("accepts valid Indian and international phone numbers", () => {
    const indian = commerceEnquirySchema.safeParse(validInput());
    expect(indian.success).toBe(true);
    if (indian.success) {
      expect(indian.data.contact_number).toBe("+919876543210");
    }

    const intl = commerceEnquirySchema.safeParse(
      validInput({ contact_number: "+1 415 555 2671" })
    );
    expect(intl.success).toBe(true);
    if (intl.success) {
      expect(intl.data.contact_number).toBe("+14155552671");
    }
  });

  it("rejects invalid phone, email, SKU, missing investment answer, and missing consent", () => {
    expect(
      commerceEnquirySchema.safeParse(validInput({ brand_name: "A" })).success
    ).toBe(false);
    expect(
      commerceEnquirySchema.safeParse(validInput({ contact_number: "12345" }))
        .success
    ).toBe(false);
    expect(
      commerceEnquirySchema.safeParse(validInput({ email: "not-an-email" }))
        .success
    ).toBe(false);
    expect(
      commerceEnquirySchema.safeParse(validInput({ approx_skus: 0 })).success
    ).toBe(false);
    expect(
      commerceEnquirySchema.safeParse(validInput({ approx_skus: -5 })).success
    ).toBe(false);
    expect(
      commerceEnquirySchema.safeParse(validInput({ approx_skus: 12.5 })).success
    ).toBe(false);
    expect(
      commerceEnquirySchema.safeParse(validInput({ budget_150000: undefined }))
        .success
    ).toBe(false);
    expect(
      commerceEnquirySchema.safeParse(validInput({ contact_consent: false }))
        .success
    ).toBe(false);
  });

  it("normalizes domain-only website URLs, supports no_website, and rejects dangerous schemes", () => {
    const domainOnly = commerceEnquirySchema.safeParse(
      validInput({ website_link: "aureliacrafts.in" })
    );
    expect(domainOnly.success).toBe(true);
    if (domainOnly.success) {
      expect(domainOnly.data.website_link).toBe("https://aureliacrafts.in/");
    }

    const noSite = commerceEnquirySchema.safeParse(
      validInput({ no_website: true, website_link: "https://ignored.com" })
    );
    expect(noSite.success).toBe(true);
    if (noSite.success) {
      expect(noSite.data.website_link).toBe("");
    }

    expect(
      commerceEnquirySchema.safeParse(
        validInput({ website_link: "javascript:alert(1)" })
      ).success
    ).toBe(false);
    expect(
      commerceEnquirySchema.safeParse(
        validInput({ website_link: "data:text/html,<script>alert(1)</script>" })
      ).success
    ).toBe(false);
  });

  it("accepts both Yes and No for investment qualification", () => {
    expect(
      commerceEnquirySchema.safeParse(validInput({ budget_150000: "Yes" }))
        .success
    ).toBe(true);
    expect(
      commerceEnquirySchema.safeParse(validInput({ budget_150000: "No" }))
        .success
    ).toBe(true);
  });
});

describe("Commerce 360 WhatsApp Message & URL Builder", () => {
  it("formats the exact message template, prevents newline injection, and uses 916351557173", () => {
    const url = buildCommerce360WhatsAppUrl({
      brand_name: "Veda & Co.\nInjected: Line",
      contact_person: "Ananya शर्मा",
      contact_number: "+919876543210",
      email: "ananya@vedaco.in",
      website_link: "",
      approx_skus: 150,
      budget_150000: "No",
    });

    expect(COMMERCE360_WHATSAPP_NUMBER).toBe("916351557173");
    expect(url.startsWith("https://wa.me/916351557173?text=")).toBe(true);
    expect(url).not.toContain("919023100608");
    expect(url).not.toContain("919213560608");

    const decoded = decodeURIComponent(url.split("?text=")[1] ?? "");
    expect(decoded).toContain("Hello Navkriti AI Team,");
    expect(decoded).toContain("Brand Name: Veda & Co. Injected: Line");
    expect(decoded).toContain("Contact Person: Ananya शर्मा");
    expect(decoded).toContain("Existing Website: Not Available");
    expect(decoded).toContain("Approximate SKUs: 150");
    expect(decoded).toContain("Willing to invest ₹1,50,000: No");
    expect(decoded).toContain("Contact Consent: Yes");
    expect(decoded).toContain("Source: Navkriti AI Commerce 360 Website");
  });

  it("builds message with explicit website URL when provided", () => {
    const msg = buildCommerce360WhatsAppMessage({
      brand_name: "Kala Studio",
      contact_person: "Dev Patel",
      contact_number: "+919876543210",
      email: "dev@kalastudio.in",
      website_link: "https://kalastudio.in/",
      approx_skus: 500,
      budget_150000: "Yes",
    });
    expect(msg).toContain("Existing Website: https://kalastudio.in/");
    expect(msg).toContain("Willing to invest ₹1,50,000: Yes");
  });
});
