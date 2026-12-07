import type { OverviewCardItem } from "@/components/shared/OverviewPageTemplate";
import type { SolutionPageData } from "@/components/shared/SolutionPageTemplate";
import { COMMERCE_INDUSTRY_PAGES } from "@/lib/data/industries-commerce";
import { HEALTHCARE_INDUSTRY_PAGES } from "@/lib/data/industries-healthcare";

export const INDUSTRIES_PAGES: Record<string, SolutionPageData> = {
  ...COMMERCE_INDUSTRY_PAGES,
  ...HEALTHCARE_INDUSTRY_PAGES,
};

export const INDUSTRIES_OVERVIEW_ITEMS: OverviewCardItem[] = [
  {
    categoryTag: "Organisations",
    title: "Enterprises",
    description:
      "Internal portals, permissioned AI knowledge assistants, custom CRM, document workflows and departmental automation.",
    challengesSummary:
      "Connects departmental approvals, SOP retrieval and operational reporting.",
    href: "/industries/enterprises",
    highlights: ["Knowledge Assistants", "Approval Workflows", "Department Portals"],
  },
  {
    categoryTag: "Fertility Care",
    title: "IVF & Fertility Centres",
    description:
      "Appointments, patient registration, cycle schedule coordination, enquiry CRM and approved administrative communication.",
    challengesSummary:
      "Supports counsellors, reception and care teams across multi-stage schedules.",
    href: "/industries/ivf-fertility-centres",
    highlights: ["Cycle Schedules", "Counsellor Handovers", "Visit Reminders"],
  },
  {
    categoryTag: "Clinical Practice",
    title: "Homeopathy Clinics",
    description:
      "Structured case documentation, longitudinal patient records, appointment scheduling and practitioner-reviewed lookup.",
    challengesSummary:
      "Keeps detailed constitutional notes and chronic-care follow-ups organised.",
    href: "/industries/homeopathy-clinics",
    highlights: ["Case Templates", "Follow-Up Tracking", "Practitioner Lookup"],
  },
  {
    categoryTag: "Dental Care",
    title: "Dental Clinics",
    description:
      "Multi-chair scheduling, treatment documentation, dental lab coordination and periodic check-up recall reminders.",
    challengesSummary:
      "Coordinates dentists, chairs, multi-sitting plans and routine recalls.",
    href: "/industries/dental-clinics",
    highlights: ["Chair Calendars", "Multi-Sitting Plans", "Recall Queues"],
  },
  {
    categoryTag: "Skincare & Aesthetics",
    title: "Dermatology & Skincare Clinics",
    description:
      "Room and equipment scheduling, consent-logged progress records, multi-session calendars and approved care instructions.",
    challengesSummary:
      "Prevents room/device clashes and organises consent-based visit documentation.",
    href: "/industries/dermatology-skincare-clinics",
    highlights: ["Room & Device Slots", "Consent Logs", "Session Reminders"],
  },
  {
    categoryTag: "Outpatient Care",
    title: "Healthcare & Medical Practices",
    description:
      "Patient registration, outpatient queue and slot management, customisable doctor forms and multi-branch administration.",
    challengesSummary:
      "Streamlines reception queues, visiting consultant rosters and clinic records.",
    href: "/industries/healthcare-medical-practices",
    highlights: ["Slots & Walk-Ins", "Role Permissions", "Branch Admin"],
  },
  {
    categoryTag: "Natural Stone & Tiles",
    title: "Marble, Stone & Tiles",
    description:
      "AI surface visualizers, visual similarity search, bookmatch previews, slab/lot inventory, dealer portals and stone CRM.",
    challengesSummary:
      "Bridges visual slab exploration with yard lot tracking and trade enquiries.",
    href: "/industries/marble-stone-tiles",
    highlights: ["Surface Visualizer", "Visual Stone Search", "Slab Inventory"],
  },
  {
    categoryTag: "Design Studios",
    title: "Architecture & Interior Design",
    description:
      "Searchable studio material libraries, moodboard visual search, surface previews and room-wise client approval portals.",
    challengesSummary:
      "Organises vendor specifications and keeps client finish sign-offs clear.",
    href: "/industries/architecture-interior-design",
    highlights: ["Material Library", "Project Boards", "Client Approvals"],
  },
  {
    categoryTag: "Online & Retail",
    title: "E-commerce & Retail",
    description:
      "Storefronts, mobile apps, visual product search, consultative shopping assistants, catalogue tools and order workflows.",
    challengesSummary:
      "Helps shoppers navigate catalogues and connects orders with stock.",
    href: "/industries/ecommerce-retail",
    highlights: ["Storefronts & Apps", "Visual Discovery", "Order Workflows"],
  },
  {
    categoryTag: "Property & Developers",
    title: "Real Estate",
    description:
      "Property websites, custom real estate CRM, channel-partner portals, site-visit scheduling and AI property discovery.",
    challengesSummary:
      "Organises direct and broker leads, unit statuses and site-visit follow-ups.",
    href: "/industries/real-estate",
    highlights: ["Real Estate CRM", "Site-Visit Logs", "Partner Portals"],
  },
  {
    categoryTag: "Wellness & Grooming",
    title: "Salons & Beauty",
    description:
      "Stylist appointment booking, prepaid memberships, package tracking, client profiles, stock and rebooking reminders.",
    challengesSummary:
      "Keeps stylist calendars, multi-service visits and memberships tidy.",
    href: "/industries/salons-beauty",
    highlights: ["Stylist Booking", "Memberships", "Follow-Up Nudges"],
  },
  {
    categoryTag: "Industrial & Trade",
    title: "Manufacturing & Distribution",
    description:
      "Warehouse/batch inventory, purchase order document processing, dealer ordering portals, SOP assistants and dashboards.",
    challengesSummary:
      "Reduces manual PO entry and gives dealers clear ordering and dispatch views.",
    href: "/industries/manufacturing-distribution",
    highlights: ["PO Extraction", "Dealer Portals", "Batch Inventory"],
  },
  {
    categoryTag: "Bespoke Operations",
    title: "Other Businesses & Custom Solutions",
    description:
      "Consultancy-led custom software, portals, CRM, automation and AI built for specialised business models.",
    challengesSummary:
      "Shapes technology around unique workflows when off-the-shelf tools fall short.",
    href: "/industries/other-businesses-custom-solutions",
    highlights: ["Consultancy-Led", "Tailored Workflows", "Flexible Scope"],
  },
];
