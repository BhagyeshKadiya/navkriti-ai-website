import { z } from "zod";

export const INTEREST_OPTIONS = [
  "Agentic AI & Workflow Automation",
  "RAG Knowledge Assistants",
  "AI Visualizers & Product Discovery",
  "AI Readiness Assessment / Strategy",
  "Web / Mobile / Custom Software",
  "SEO, AEO & GEO Website",
] as const;

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  workEmail: z
    .string()
    .trim()
    .email("Please enter a valid work email address.")
    .max(150, "Email must be 150 characters or fewer."),
  company: z
    .string()
    .trim()
    .min(2, "Please enter your company or organization name.")
    .max(120, "Company name must be 120 characters or fewer."),
  interest: z.enum(INTEREST_OPTIONS, {
    error: "Please select a primary area of interest.",
  }),
  message: z
    .string()
    .trim()
    .min(15, "Please share at least 15 characters about your project or goals.")
    .max(2000, "Message must be 2,000 characters or fewer."),
  // Honeypot field: must remain empty for legitimate human submissions
  website: z.string().max(200).optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactFormValues = z.input<typeof contactSchema>;
