import { z } from "zod";

export const INDUSTRY_OPTIONS = [
  "Marble, Stone & Tiles",
  "IVF & Fertility Centres",
  "Homeopathy Clinics",
  "Dental Clinics",
  "Dermatology & Skincare Clinics",
  "Healthcare & Medical Practices",
  "Architecture & Interior Design",
  "Real Estate",
  "Salons & Beauty",
  "E-commerce & Retail",
  "Manufacturing & Distribution",
  "Enterprises",
  "Other Business / Custom Requirement",
] as const;

export const SERVICE_INTEREST_OPTIONS = [
  "Custom Software Development",
  "Web Application Development",
  "Mobile Application Development",
  "Custom CRM Development",
  "ERP & Business Management Solutions",
  "AI-Powered Application Development",
  "Agentic AI & AI Agents",
  "RAG & Business Knowledge Assistants",
  "AI Visualizers / Visual Similarity Search",
  "Conversational AI / AI Voice Agents",
  "Intelligent Document Processing",
  "Business Process Automation",
  "E-commerce / Website Development",
  "SEO, AEO & GEO Website Optimisation",
  "Application Modernisation / API Integration",
  "AI & Business Technology Consulting",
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
    .email("Please enter a valid email address so we can reply when configured.")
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
  // Honeypot field: must remain empty for legitimate human submissions
  website: z.string().max(200).optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactFormValues = z.input<typeof contactSchema>;
