import { z } from "zod";

export const INDUSTRY_OPTIONS = [
  "Enterprise",
  "Manufacturing & Distribution",
  "Marble, Stone & Tiles",
  "IVF & Fertility",
  "Homeopathy",
  "Dental",
  "Dermatology & Skincare",
  "Healthcare",
  "Architecture & Interior Design",
  "E-commerce & Retail",
  "Real Estate",
  "Salon & Beauty",
  "Other",
] as const;

export const SERVICE_INTEREST_OPTIONS = [
  "Website Development",
  "Mobile App Development",
  "Web Application Development",
  "Custom Software Development",
  "CRM Development",
  "ERP & Business Management",
  "AI Solutions",
  "Agentic AI",
  "RAG Knowledge Assistants",
  "AI Visualizer",
  "Visual Similarity Search",
  "Business Automation",
  "E-commerce Development",
  "Technology Consulting",
  "Custom Solution",
  "Not Sure — Need Consultation",
] as const;

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  company: z
    .string()
    .trim()
    .min(2, "Please enter your company, clinic or business name.")
    .max(120, "Business name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address so we can reply to your enquiry.")
    .max(150, "Email must be 150 characters or fewer."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid telephone number.")
    .max(25, "Telephone number must be 25 characters or fewer.")
    .regex(
      /^[+\d\s()-]+$/,
      "Telephone number may only contain digits, spaces and +, -, ( )."
    ),
  industry: z.enum(INDUSTRY_OPTIONS, {
    error: "Please select your industry.",
  }),
  service: z.enum(SERVICE_INTEREST_OPTIONS, {
    error: "Please select a service or solution of interest.",
  }),
  location: z
    .string()
    .trim()
    .max(120, "Location must be 120 characters or fewer.")
    .optional()
    .default(""),
  requirements: z
    .string()
    .trim()
    .min(
      15,
      "Please share at least 15 characters describing your business challenge or requirement."
    )
    .max(2000, "Requirements must be 2,000 characters or fewer."),
  sourcePath: z
    .string()
    .trim()
    .max(200)
    .optional()
    .default("/contact"),
  referralSource: z.string().trim().max(200).optional().default(""),
  utmSource: z.string().trim().max(100).optional().default(""),
  utmMedium: z.string().trim().max(100).optional().default(""),
  utmCampaign: z.string().trim().max(100).optional().default(""),
  // Honeypot field: must remain empty for legitimate human submissions
  website: z.string().max(200).optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactFormValues = z.input<typeof contactSchema>;
