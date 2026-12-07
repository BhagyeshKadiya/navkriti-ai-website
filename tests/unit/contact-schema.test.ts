import { describe, expect, it } from "vitest";
import { contactSchema, INTEREST_OPTIONS } from "@/lib/schemas/contact";

describe("contactSchema", () => {
  const validPayload = {
    fullName: "Priya Sharma",
    workEmail: "priya@enterprise.io",
    company: "Enterprise Systems Ltd",
    interest: INTEREST_OPTIONS[0],
    message: "We want to automate ERP purchase-order triage with guardrails.",
    website: "",
  };

  it("accepts a valid consultation request", () => {
    const result = contactSchema.safeParse(validPayload);
    expect(result.success).toBe(true);
  });

  it("rejects empty and malformed fields", () => {
    const result = contactSchema.safeParse({
      fullName: "A",
      workEmail: "not-an-email",
      company: "",
      interest: "Invalid Option",
      message: "Too short",
      website: "",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      const errors = result.error.flatten().fieldErrors;
      expect(errors.fullName).toBeDefined();
      expect(errors.workEmail).toBeDefined();
      expect(errors.company).toBeDefined();
      expect(errors.interest).toBeDefined();
      expect(errors.message).toBeDefined();
    }
  });

  it("trims surrounding whitespace on text fields", () => {
    const result = contactSchema.safeParse({
      ...validPayload,
      fullName: "  Priya Sharma  ",
      workEmail: "  priya@enterprise.io  ",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.fullName).toBe("Priya Sharma");
      expect(result.data.workEmail).toBe("priya@enterprise.io");
    }
  });
});
