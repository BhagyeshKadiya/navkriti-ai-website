import type { OverviewCardItem } from "@/components/shared/OverviewPageTemplate";
import type { SolutionPageData } from "@/components/shared/SolutionPageTemplate";
import { SERVICES_CORE_PAGES } from "@/lib/data/services-core";
import { SERVICES_WEB_OPS_PAGES } from "@/lib/data/services-web-ops";

export const SERVICES_PAGES: Record<string, SolutionPageData> = {
  ...SERVICES_CORE_PAGES,
  ...SERVICES_WEB_OPS_PAGES,
};

export const SERVICES_OVERVIEW_ITEMS: OverviewCardItem[] = [
  {
    categoryTag: "Custom Software",
    title: "Custom Software Development",
    description:
      "Bespoke applications built around your team's workflows, approvals and operational rules.",
    challengesSummary:
      "Replaces scattered spreadsheets and rigid tools that do not match how your business works.",
    href: "/services/custom-software-development",
    highlights: ["Role-Based Screens", "Operational Workflows", "AI-Optional"],
  },
  {
    categoryTag: "Web Platforms",
    title: "Web Application Development",
    description:
      "Browser-based customer portals, trade workspaces, booking platforms and internal dashboards.",
    challengesSummary:
      "Gives customers, partners and staff clean browser tools across desktop, tablet and mobile.",
    href: "/services/web-application-development",
    highlights: ["Customer Portals", "Admin Consoles", "Responsive UX"],
  },
  {
    categoryTag: "Mobile Apps",
    title: "Mobile Application Development",
    description:
      "Mobile applications for repeat customer bookings, field sales visits and dealer ordering.",
    challengesSummary:
      "Supports on-the-move staff and repeat customers directly from their phones.",
    href: "/services/mobile-application-development",
    highlights: ["Bookings & Loyalty", "Field Visits", "Camera & Alerts"],
  },
  {
    categoryTag: "CRM Systems",
    title: "Custom CRM Development",
    description:
      "Lead, enquiry, site-visit, sample and customer follow-up systems shaped around your sales cycle.",
    challengesSummary:
      "Brings scattered calls, enquiries and follow-up reminders into one practical pipeline.",
    href: "/services/custom-crm-development",
    highlights: ["Custom Stages", "Follow-Up Queues", "Partner Tracking"],
  },
  {
    categoryTag: "ERP & Operations",
    title: "ERP & Business Management Solutions",
    description:
      "Inventory, lot tracking, procurement, order fulfilment and multi-branch management modules.",
    challengesSummary:
      "Organises stock, orders and internal approvals across showrooms, clinics or warehouses.",
    href: "/services/erp-business-management-solutions",
    highlights: ["Lot & Stock Tracking", "Order Approvals", "Branch Visibility"],
  },
  {
    categoryTag: "AI Applications",
    title: "AI-Powered Application Development",
    description:
      "Complete business applications combining structured software with practical AI capabilities.",
    challengesSummary:
      "Embeds visual search, document helpers or knowledge lookup cleanly inside daily tools.",
    href: "/services/ai-powered-application-development",
    highlights: ["Embedded AI", "Permission Controls", "Human Review"],
  },
  {
    categoryTag: "Digital Commerce",
    title: "E-commerce Development",
    description:
      "Online retail storefronts, digital product catalogues and B2B trade ordering portals.",
    challengesSummary:
      "Supports direct checkout, bulk dealer orders and rich product catalogue discovery.",
    href: "/services/ecommerce-development",
    highlights: ["B2C & B2B Stores", "Catalogue Filters", "Visual Discovery"],
  },
  {
    categoryTag: "Business Websites",
    title: "Website Development",
    description:
      "Clear, trustworthy, mobile-first websites designed to explain your offerings and invite enquiries.",
    challengesSummary:
      "Upgrades dated or confusing websites with readable structure and direct contact paths.",
    href: "/services/website-development",
    highlights: ["Clear Copy", "Mobile-First", "Accessible Layout"],
  },
  {
    categoryTag: "Search & AI Clarity",
    title: "SEO, AEO & GEO Website Optimisation",
    description:
      "Technical search structure, direct question-and-answer content and consistent business entity markup.",
    challengesSummary:
      "Helps search engines, answer platforms and human visitors understand what you offer.",
    href: "/services/seo-aeo-geo-website-development",
    highlights: ["Technical SEO", "Visible AEO FAQs", "Schema.org Markup"],
  },
  {
    categoryTag: "Automation",
    title: "Business Process Automation",
    description:
      "Automate repetitive data entry, routing, reminders, approvals and recurring status summaries.",
    challengesSummary:
      "Reduces manual copying across forms and spreadsheets while keeping approvals clear.",
    href: "/services/business-process-automation",
    highlights: ["Lead Routing", "Approval Chains", "Task Reminders"],
  },
  {
    categoryTag: "Modernisation",
    title: "Application Modernisation",
    description:
      "Upgrade ageing desktop tools, legacy portals and fragile spreadsheets step by step.",
    challengesSummary:
      "Modernises older operational tools safely without disrupting daily business continuity.",
    href: "/services/application-modernisation",
    highlights: ["Phased Upgrade", "Data Migration", "Modern Usability"],
  },
  {
    categoryTag: "Integration",
    title: "API & System Integration",
    description:
      "Connect websites, CRMs, inventory tools, accounting systems and AI assistants reliably.",
    challengesSummary:
      "Eliminates duplicate manual entry between disconnected business software.",
    href: "/services/api-system-integration",
    highlights: ["Custom APIs", "Validated Sync", "Controlled Access"],
  },
  {
    categoryTag: "Lifecycle Care",
    title: "Software Maintenance & Support",
    description:
      "Ongoing updates, troubleshooting, security care and practical enhancements after launch.",
    challengesSummary:
      "Keeps business software maintained and adaptable as your operations evolve.",
    href: "/services/software-maintenance-support",
    highlights: ["Routine Upkeep", "Issue Triage", "Iterative Enhancements"],
  },
];
