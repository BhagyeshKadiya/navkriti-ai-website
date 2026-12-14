import { z } from "zod";

export const COMMERCE_BUDGET_OPTIONS = ["Yes", "No"] as const;
export type CommerceBudgetOption = (typeof COMMERCE_BUDGET_OPTIONS)[number];

export const COMMERCE_LEAD_PRIORITIES = ["HIGH PRIORITY", "NURTURE"] as const;
export type CommerceLeadPriority = (typeof COMMERCE_LEAD_PRIORITIES)[number];

const DANGEROUS_SCHEME_PATTERN = /^(javascript|data|vbscript|file|blob):/i;

export function normalizePhoneToE164(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  // Reject alphabetic characters or repeated plus signs before stripping formatting
  if (/[a-zA-Z]/.test(trimmed)) return null;
  const compact = trimmed.replace(/[\s().-]/g, "");
  if (!/^\+?\d+$/.test(compact)) return null;

  if (compact.startsWith("+")) {
    const digits = compact.slice(1);
    if (!/^[1-9]\d{7,14}$/.test(digits)) return null;
    if (digits.startsWith("91") && digits.length !== 12) return null;
    return `+${digits}`;
  }

  // Indian national formats without '+'
  if (/^0\d{10}$/.test(compact)) {
    return `+91${compact.slice(1)}`;
  }
  if (/^91\d{10}$/.test(compact)) {
    return `+${compact}`;
  }
  if (/^\d{10}$/.test(compact)) {
    return `+91${compact}`;
  }

  return null;
}

export function validateSafeWebsiteUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 500) return null;
  if (DANGEROUS_SCHEME_PATTERN.test(trimmed)) return null;

  // Require explicit protocol or allow bare domain only if valid host cleanly prefixed with https://?
  // Prompt requires HTTP and HTTPS URLs only; normalize missing scheme? Keep explicit http/https check!
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return null;
  }
  if (parsed.username || parsed.password) {
    return null;
  }
  if (!parsed.hostname || !parsed.hostname.includes(".")) {
    return null;
  }

  return parsed.toString();
}

export function classifyCommerceLead(
  budget: CommerceBudgetOption
): CommerceLeadPriority {
  return budget === "Yes" ? "HIGH PRIORITY" : "NURTURE";
}

function optionalSanitizedText(maxLen: number) {
  return z
    .string()
    .trim()
    .max(maxLen)
    .optional()
    .default("");
}

export const commerceEnquirySchema = z
  .object({
    brand_name: z
      .string()
      .trim()
      .min(2, "Please enter your brand name (at least 2 characters).")
      .max(120, "Brand name must be 120 characters or fewer."),
    contact_person: z
      .string()
      .trim()
      .min(2, "Please enter the contact person's name (at least 2 characters).")
      .max(120, "Contact person name must be 120 characters or fewer.")
      .refine(
        (value) => !/[<>[\]{}]/.test(value),
        "Please enter a valid contact person name."
      ),
    contact_number: z
      .string()
      .trim()
      .min(7, "Please enter a valid contact number.")
      .max(25, "Contact number must be 25 characters or fewer.")
      .transform((value, ctx) => {
        const normalized = normalizePhoneToE164(value);
        if (!normalized) {
          ctx.addIssue({
            code: "custom",
            message:
              "Please enter a valid 10-digit Indian mobile number or international number with country code (e.g. +91 98765 43210).",
          });
          return z.NEVER;
        }
        return normalized;
      }),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .email("Please enter a valid email address.")
      .max(254, "Email address must be 254 characters or fewer."),
    no_website: z.boolean().optional().default(false),
    website_link: z
      .string()
      .trim()
      .max(500, "Website URL must be 500 characters or fewer.")
      .optional()
      .default(""),
    approx_skus: z.coerce
      .number({ error: "Please enter a whole number between 1 and 1,000,000." })
      .refine((val) => Number.isFinite(val) && Number.isInteger(val), {
        message: "Please enter a whole number of SKUs (no decimals).",
      })
      .refine((val) => val >= 1 && val <= 1_000_000, {
        message: "Approximate number of SKUs must be between 1 and 1,000,000.",
      }),
    budget_150000: z.enum(COMMERCE_BUDGET_OPTIONS, {
      error: "Please select Yes or No for the investment qualification question.",
    }),
    contact_consent: z.literal(true, {
      error:
        "Please agree to be contacted regarding your enquiry and acknowledge the Privacy Policy.",
    }),
    source_path: optionalSanitizedText(200),
    utm_source: optionalSanitizedText(100),
    utm_medium: optionalSanitizedText(100),
    utm_campaign: optionalSanitizedText(100),
    utm_content: optionalSanitizedText(100),
    utm_term: optionalSanitizedText(100),
    idempotency_key: z
      .string()
      .trim()
      .max(80)
      .regex(/^[a-zA-Z0-9_-]*$/, "Invalid idempotency key.")
      .optional()
      .default(""),
    // Honeypot field: must remain empty
    website_hp: z.string().max(200).optional().default(""),
  })
  .superRefine((data, ctx) => {
    if (data.no_website) {
      return;
    }

    if (!data.website_link) {
      ctx.addIssue({
        code: "custom",
        path: ["website_link"],
        message:
          "Please enter your website link (starting with https:// or http://) or check 'I don't currently have a website.'",
      });
      return;
    }

    const validatedUrl = validateSafeWebsiteUrl(data.website_link);
    if (!validatedUrl) {
      ctx.addIssue({
        code: "custom",
        path: ["website_link"],
        message:
          "Please enter a valid HTTP or HTTPS website link (e.g. https://yourbrand.com).",
      });
    }
  })
  .transform((data) => ({
    ...data,
    website_link: data.no_website
      ? ""
      : validateSafeWebsiteUrl(data.website_link) ?? "",
    source_path: data.source_path || "/commerce360",
  }));

export type CommerceEnquiryValidated = z.output<typeof commerceEnquirySchema>;
export type CommerceEnquiryInput = z.input<typeof commerceEnquirySchema>;
