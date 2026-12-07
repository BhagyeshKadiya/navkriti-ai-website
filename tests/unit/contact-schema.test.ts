import { describe, expect, it } from "vitest";
import {
  contactSchema,
  INDUSTRY_OPTIONS,
  SERVICE_INTEREST_OPTIONS,
} from "@/lib/schemas/contact";

describe("contactSchema", () => {
  const validPayload = {
    fullName: "Priya Sharma",
    company: "Naroli Stone Studio",
    email: "priya@stonestudio.example",
    phone: "+91 98765 00000",
    industry: INDUSTRY_OPTIONS[0],
    service: SERVICE_INTEREST_OPTIONS[0],
    location: "Silvassa",
    requirements:
      "We would like to discuss a digital slab catalogue and custom CRM for our stone business.",
    website: "",
  };

  it("accepts a valid business enquiry", () => {
    const result = contactSchema.safeParse(validPayload);
    expect(result.success).toBe(true);
  });

  it("rejects empty and malformed fields", () => {
    const result = contactSchema.safeParse({
      fullName: "A",
      company: "",
      email: "not-an-email",
      phone: "abc",
      industry: "Invalid Industry",
      service: "Invalid Service",
      requirements: "Too short",
      website: "",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      const errors = result.error.flatten().fieldErrors;
      expect(errors.fullName).toBeDefined();
      expect(errors.company).toBeDefined();
      expect(errors.email).toBeDefined();
      expect(errors.phone).toBeDefined();
      expect(errors.industry).toBeDefined();
      expect(errors.service).toBeDefined();
      expect(errors.requirements).toBeDefined();
    }
  });

  it("trims surrounding whitespace on text fields", () => {
    const result = contactSchema.safeParse({
      ...validPayload,
      fullName: "  Priya Sharma  ",
      email: "  priya@stonestudio.example  ",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.fullName).toBe("Priya Sharma");
      expect(result.data.email).toBe("priya@stonestudio.example");
    }
  });
});
