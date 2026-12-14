import { businessConfig } from "@/lib/business-config";

const DEFAULT_WHATSAPP_MESSAGE =
  "Hello Navkriti AI, I would like to discuss a software, web, or AI project for my business.";

const EXACT_PATH_MESSAGES: Record<string, string> = {
  "/": "Hello Navkriti AI, I would like to discuss a custom software, website, or AI solution for my business.",
  "/services/website-development":
    "Hello Navkriti AI, I would like to discuss a business website design and development project.",
  "/services/seo-aeo-geo-website-development":
    "Hello Navkriti AI, I would like to discuss an SEO, AEO, and GEO-ready business website.",
  "/services/mobile-application-development":
    "Hello Navkriti AI, I would like to discuss an Android or iOS mobile application project.",
  "/services/custom-software-development":
    "Hello Navkriti AI, I would like to discuss a custom software development project.",
  "/services/web-application-development":
    "Hello Navkriti AI, I would like to discuss a custom web application project.",
  "/services/custom-crm-development":
    "Hello Navkriti AI, I would like to discuss a custom CRM development project.",
  "/services/erp-business-management-solutions":
    "Hello Navkriti AI, I would like to discuss ERP and business management software for our operations.",
  "/services/ai-powered-application-development":
    "Hello Navkriti AI, I would like to discuss an AI-powered software or automation solution.",
  "/services/ecommerce-development":
    "Hello Navkriti AI, I would like to discuss an e-commerce platform or online catalogue project.",
  "/industries/marble-stone-tiles":
    "Hello Navkriti AI, I would like to discuss software or AI visualizer solutions for a marble, stone, or tiles business.",
  "/industries/ivf-fertility-centres":
    "Hello Navkriti AI, I would like to discuss website, CRM, or workflow software for an IVF and fertility centre.",
  "/industries/real-estate":
    "Hello Navkriti AI, I would like to discuss software, CRM, or digital platform solutions for a real estate business.",
  "/industries/ecommerce-retail":
    "Hello Navkriti AI, I would like to discuss e-commerce software or AI commerce solutions for our retail business.",
  "/industries/manufacturing-distribution":
    "Hello Navkriti AI, I would like to discuss custom software, ERP, or automation for manufacturing and distribution.",
  "/industries/salons-beauty":
    "Hello Navkriti AI, I would like to discuss website, booking, or CRM software for a salon and beauty business.",
  "/locations/silvassa":
    "Hello Navkriti AI, we are looking for software, website, or AI development support in Silvassa and Dadra & Nagar Haveli.",
  "/locations/gujarat":
    "Hello Navkriti AI, we are looking for software, website, or AI development support in Gujarat.",
  "/locations/mumbai":
    "Hello Navkriti AI, we are looking for software, website, or AI development support in Mumbai.",
  "/contact":
    "Hello Navkriti AI, I visited your contact page and would like to discuss a project requirement.",
  "/products-solutions":
    "Hello Navkriti AI, I would like to learn more about your AI platforms and business solutions.",
  "/commerce360":
    "Hello Navkriti AI, I would like to discuss Navkriti AI Commerce 360 for our e-commerce brand.",
};

const PREFIX_PATH_MESSAGES: ReadonlyArray<readonly [string, string]> = [
  [
    "/ai-solutions",
    "Hello Navkriti AI, I would like to discuss custom AI solutions, agentic workflows, or RAG assistants for our business.",
  ],
  [
    "/ai-consulting",
    "Hello Navkriti AI, I would like to discuss AI readiness consulting and a practical implementation roadmap.",
  ],
  [
    "/services",
    "Hello Navkriti AI, I would like to discuss custom software, web, or mobile application development.",
  ],
  [
    "/industries",
    "Hello Navkriti AI, I would like to discuss industry-specific software or AI solutions for our business.",
  ],
  [
    "/locations",
    "Hello Navkriti AI, I would like to discuss software, website, or AI services for our business location.",
  ],
];

function normalizePathname(pathname?: string | null): string {
  if (!pathname) return "/";
  const cleaned = pathname.split("?")[0]?.split("#")[0]?.trim() || "/";
  if (cleaned === "/") return "/";
  return cleaned.endsWith("/") ? cleaned.slice(0, -1) : cleaned;
}

export function getContextualWhatsAppMessage(pathname?: string | null): string {
  const normalized = normalizePathname(pathname);
  const exact = EXACT_PATH_MESSAGES[normalized];
  if (exact) {
    return exact;
  }

  for (const [prefix, message] of PREFIX_PATH_MESSAGES) {
    if (normalized === prefix || normalized.startsWith(`${prefix}/`)) {
      return message;
    }
  }

  return DEFAULT_WHATSAPP_MESSAGE;
}

export function buildWhatsAppUrl(message?: string): string {
  const baseUrl = businessConfig.contact.whatsappHref;
  const trimmed = message?.trim();
  if (!trimmed) {
    return baseUrl;
  }
  return `${baseUrl}?text=${encodeURIComponent(trimmed)}`;
}

export function getContextualWhatsAppUrl(pathname?: string | null): string {
  return buildWhatsAppUrl(getContextualWhatsAppMessage(pathname));
}

export function buildEnquiryWhatsAppMessage(params: {
  referenceId: string;
  serviceInterest: string;
}): string {
  const safeRef = params.referenceId.replace(/[\r\n]+/g, " ").trim().slice(0, 64);
  const safeService = params.serviceInterest
    .replace(/[\r\n]+/g, " ")
    .trim()
    .slice(0, 120);

  return [
    "Hello Navkriti AI,",
    "",
    "I have submitted an enquiry through your website and would like to discuss my business requirements.",
    "",
    `Enquiry Reference: ${safeRef}`,
    "",
    `Service Interested In: ${safeService}`,
    "",
    "I would like to continue the conversation here.",
    "",
    "Thank you.",
  ].join("\n");
}

export function buildEnquiryWhatsAppUrl(params: {
  referenceId: string;
  serviceInterest: string;
}): string {
  return buildWhatsAppUrl(buildEnquiryWhatsAppMessage(params));
}
