export type ProductStatus =
  | "concept"
  | "planned"
  | "in-development"
  | "demo-available"
  | "available-for-custom-implementation"
  | "released";

export interface ProductSolutionItem {
  id: string;
  name: string;
  summary: string;
  capabilities: string[];
  status: ProductStatus;
  relatedHref: string;
}

export interface ProductSolutionGroup {
  id: string;
  title: string;
  industryHref: string;
  description: string;
  items: ProductSolutionItem[];
}

export const PRODUCT_STATUS_LABELS: Record<ProductStatus, string> = {
  concept: "Solution Concept",
  planned: "Planned Solution",
  "in-development": "In Development",
  "demo-available": "Demo Available",
  "available-for-custom-implementation": "Available for Custom Implementation",
  released: "Published Solution",
};

export function getProductActionLabel(status: ProductStatus): string {
  if (status === "demo-available" || status === "released") {
    return "Request a Demo";
  }
  return "Discuss This Solution";
}

export const PRODUCT_SOLUTION_GROUPS: ProductSolutionGroup[] = [
  {
    id: "marble-stone-tiles",
    title: "Marble, Stone & Tiles",
    industryHref: "/industries/marble-stone-tiles",
    description:
      "Visual exploration, digital catalogues, lot-level inventory and trade portals tailored for marble, natural stone, quartz and tile businesses.",
    items: [
      {
        id: "ai-surface-visualizer",
        name: "AI Surface Visualizer",
        summary:
          "Help homeowners, buyers and architects preview marble, stone and tiles across floors, walls and countertops during product exploration.",
        capabilities: ["Room & Surface Views", "Comparison Mode", "Enquiry Shortlist"],
        status: "available-for-custom-implementation",
        relatedHref: "/ai-solutions/ai-visualizers",
      },
      {
        id: "ai-stone-finder",
        name: "AI Stone Finder",
        summary:
          "Upload moodboard or sample photographs to discover visually similar slabs and tiles from your catalogue using colour and veining filters.",
        capabilities: ["Reference Image Upload", "Veining & Tone Match", "Material Filters"],
        status: "available-for-custom-implementation",
        relatedHref: "/ai-solutions/ai-visual-similarity-search",
      },
      {
        id: "ai-bookmatch-visualisation",
        name: "AI Bookmatch Visualisation",
        summary:
          "Explore mirrored two-slab and four-slab veining layouts digitally during showroom and architectural discussions.",
        capabilities: ["Mirrored Vein Preview", "Feature Wall Concepts", "Slab Pairing"],
        status: "available-for-custom-implementation",
        relatedHref: "/industries/marble-stone-tiles",
      },
      {
        id: "stone-digital-catalogue",
        name: "Digital Product Catalogue",
        summary:
          "Organised online and showroom tablet catalogue filterable by stone type, finish, thickness, colour family and application.",
        capabilities: ["Showroom Tablet Mode", "Rich Filters", "QR Product Lookup"],
        status: "available-for-custom-implementation",
        relatedHref: "/services/web-application-development",
      },
      {
        id: "slab-inventory-management",
        name: "Slab & Inventory Management",
        summary:
          "Track blocks, bundles, individual slabs, dimensions, yard locations and reservations around how stone stock is physically stored.",
        capabilities: ["Block & Lot Tracking", "Area Calculations", "Stock Reservations"],
        status: "available-for-custom-implementation",
        relatedHref: "/services/erp-business-management-solutions",
      },
      {
        id: "stone-dealer-portal",
        name: "Dealer & Sales Portals",
        summary:
          "Dedicated trade workspace where dealers and sales executives browse available stock, prepare quotations and track orders.",
        capabilities: ["Trade Login", "Quotation Requests", "Dispatch Tracking"],
        status: "available-for-custom-implementation",
        relatedHref: "/services/custom-crm-development",
      },
      {
        id: "stone-knowledge-assistant",
        name: "Product Knowledge Assistant",
        summary:
          "Internal or showroom assistant answering questions on stone finishes, sealing, care guidelines and suitable applications from approved guides.",
        capabilities: ["Care & Usage Q&A", "Specification Lookup", "Source References"],
        status: "available-for-custom-implementation",
        relatedHref: "/ai-solutions/rag-knowledge-assistants",
      },
      {
        id: "architect-designer-portal",
        name: "Architect & Interior Designer Portal",
        summary:
          "Project board workspace allowing architects and interior designers to save material selections, request samples and share client boards.",
        capabilities: ["Project Boards", "Sample Requests", "Specification Notes"],
        status: "available-for-custom-implementation",
        relatedHref: "/industries/architecture-interior-design",
      },
    ],
  },
  {
    id: "healthcare-clinics",
    title: "Healthcare & Clinics",
    industryHref: "/industries/healthcare-medical-practices",
    description:
      "Administrative coordination, appointment scheduling, practitioner-reviewed records and patient communication tools built with professional oversight.",
    items: [
      {
        id: "clinic-management-platform",
        name: "Clinic Management Platform",
        summary:
          "Centralised reception, doctor scheduling, patient registration, visit documentation and multi-branch clinic administration.",
        capabilities: ["Patient Registration", "Doctor Calendars", "Branch Admin"],
        status: "available-for-custom-implementation",
        relatedHref: "/industries/healthcare-medical-practices",
      },
      {
        id: "ivf-fertility-platform",
        name: "IVF & Fertility Management Platform",
        summary:
          "Coordinate appointments, cycle schedules, counsellor handovers and approved patient reminders for fertility centres.",
        capabilities: ["Cycle Coordination", "Counsellor Tasks", "Appointment Reminders"],
        status: "available-for-custom-implementation",
        relatedHref: "/industries/ivf-fertility-centres",
      },
      {
        id: "patient-communication-assistant",
        name: "Patient Communication Assistant",
        summary:
          "Handle general administrative enquiries, clinic timings, booking requests and approved preparation checklists—escalating clinical questions to staff.",
        capabilities: ["Admin FAQ Support", "Booking Intake", "Staff Escalation"],
        status: "available-for-custom-implementation",
        relatedHref: "/ai-solutions/conversational-ai-chatbots",
      },
      {
        id: "appointment-followup-management",
        name: "Appointment & Follow-Up Management",
        summary:
          "Organise multi-visit schedules, rescheduling requests and routine check-in reminders across reception desks.",
        capabilities: ["Slot Scheduling", "Visit Reminders", "Follow-Up Queues"],
        status: "available-for-custom-implementation",
        relatedHref: "/services/business-process-automation",
      },
      {
        id: "homeopathy-clinic-management",
        name: "Homeopathy Clinic Management",
        summary:
          "Structured case intake forms, longitudinal visit records, follow-up tracking and practitioner-reviewed reference lookup.",
        capabilities: ["Case Documentation", "Visit History", "Practitioner Lookup"],
        status: "available-for-custom-implementation",
        relatedHref: "/industries/homeopathy-clinics",
      },
      {
        id: "dental-practice-management",
        name: "Dental Practice Management",
        summary:
          "Multi-chair scheduling, treatment documentation, hygiene recall lists and patient appointment coordination.",
        capabilities: ["Chair Scheduling", "Treatment Records", "Recall Tracking"],
        status: "available-for-custom-implementation",
        relatedHref: "/industries/dental-clinics",
      },
      {
        id: "skincare-clinic-management",
        name: "Skincare Clinic Management",
        summary:
          "Manage dermatology and aesthetic clinic appointments, multi-session treatment schedules and consent-logged progress records.",
        capabilities: ["Session Schedules", "Consent Records", "Care Reminders"],
        status: "available-for-custom-implementation",
        relatedHref: "/industries/dermatology-skincare-clinics",
      },
    ],
  },
  {
    id: "ecommerce-retail",
    title: "E-commerce & Retail",
    industryHref: "/industries/ecommerce-retail",
    description:
      "Consultative product discovery, visual catalogue search, customer assistance and order management solutions for online and omnichannel retail.",
    items: [
      {
        id: "ai-shopping-assistant",
        name: "AI Shopping Assistant",
        summary:
          "Guide shoppers through product categories, sizing, usage questions and comparisons using verified catalogue data.",
        capabilities: ["Guided Discovery", "Product Q&A", "Comparison Help"],
        status: "available-for-custom-implementation",
        relatedHref: "/ai-solutions/ai-commerce-shopping-assistants",
      },
      {
        id: "ai-visual-product-search",
        name: "AI Visual Product Search",
        summary:
          "Allow customers to upload reference photos and explore visually similar products in your retail catalogue.",
        capabilities: ["Photo Search", "Style & Colour Filters", "Catalogue Sync"],
        status: "available-for-custom-implementation",
        relatedHref: "/ai-solutions/ai-visual-similarity-search",
      },
      {
        id: "product-catalogue-assistant",
        name: "Product Catalogue Assistant",
        summary:
          "Help merchandising teams organise product attributes, tags and draft descriptions for human review.",
        capabilities: ["Attribute Structuring", "Draft Copy", "Tag Suggestions"],
        status: "available-for-custom-implementation",
        relatedHref: "/ai-solutions/generative-ai-applications",
      },
      {
        id: "retail-support-assistant",
        name: "Customer Support Assistant",
        summary:
          "Answer approved delivery, return and order-status enquiries while escalating complex cases to support staff.",
        capabilities: ["Policy Answers", "Order Lookup", "Support Handover"],
        status: "available-for-custom-implementation",
        relatedHref: "/ai-solutions/conversational-ai-chatbots",
      },
      {
        id: "inventory-order-management",
        name: "Inventory & Order Management",
        summary:
          "Coordinate stock availability, retail and wholesale orders, fulfilment stages and supplier restocking.",
        capabilities: ["Stock Visibility", "Order Fulfilment", "Reorder Alerts"],
        status: "available-for-custom-implementation",
        relatedHref: "/services/ecommerce-development",
      },
    ],
  },
  {
    id: "enterprise",
    title: "Enterprise",
    industryHref: "/industries/enterprises",
    description:
      "Departmental applications, permission-aware knowledge assistants, document workflows and tailored CRM systems for larger organisations.",
    items: [
      {
        id: "enterprise-knowledge-assistant",
        name: "Enterprise AI Knowledge Assistant",
        summary:
          "Search approved SOPs, policy manuals and internal documentation with role-based permissions and source links.",
        capabilities: ["Role Permissions", "Source Citations", "SOP Lookup"],
        status: "available-for-custom-implementation",
        relatedHref: "/ai-solutions/rag-knowledge-assistants",
      },
      {
        id: "intelligent-document-assistant",
        name: "Intelligent Document Assistant",
        summary:
          "Classify, summarise and extract structured fields from invoices, RFQs and operational paperwork with human verification.",
        capabilities: ["Field Extraction", "Document Summaries", "Review Screen"],
        status: "available-for-custom-implementation",
        relatedHref: "/ai-solutions/intelligent-document-processing",
      },
      {
        id: "enterprise-workflow-automation",
        name: "Business Workflow Automation",
        summary:
          "Streamline cross-departmental requests, approvals, escalations and audit logs around your internal policies.",
        capabilities: ["Approval Chains", "Task Routing", "Action History"],
        status: "available-for-custom-implementation",
        relatedHref: "/services/business-process-automation",
      },
      {
        id: "ai-sales-assistant",
        name: "AI Sales Assistant",
        summary:
          "Support sales teams with enquiry preparation, product specification lookup and structured call-note summaries.",
        capabilities: ["Enquiry Briefs", "Catalogue Lookup", "Follow-Up Drafts"],
        status: "available-for-custom-implementation",
        relatedHref: "/ai-solutions/agentic-ai-workflow-automation",
      },
      {
        id: "enterprise-custom-crm",
        name: "Custom CRM",
        summary:
          "Account, opportunity, partner and service relationship management adapted to complex B2B sales cycles.",
        capabilities: ["Account Hierarchy", "Custom Pipelines", "Role Views"],
        status: "available-for-custom-implementation",
        relatedHref: "/services/custom-crm-development",
      },
      {
        id: "internal-management-applications",
        name: "Internal Management Applications",
        summary:
          "Bespoke web and mobile tools replacing disconnected departmental spreadsheets and legacy portals.",
        capabilities: ["Department Portals", "Dashboards", "System Sync"],
        status: "available-for-custom-implementation",
        relatedHref: "/services/custom-software-development",
      },
    ],
  },
  {
    id: "real-estate",
    title: "Real Estate",
    industryHref: "/industries/real-estate",
    description:
      "Lead organisation, property discovery, site-visit scheduling and buyer/channel-partner portals for developers, agencies and property teams.",
    items: [
      {
        id: "real-estate-crm",
        name: "Real Estate CRM",
        summary:
          "Manage property enquiries, buyer preferences, inventory unit statuses, site visits and sales follow-ups in one system.",
        capabilities: ["Lead Pipelines", "Site-Visit Tracking", "Unit Inventory"],
        status: "available-for-custom-implementation",
        relatedHref: "/industries/real-estate",
      },
      {
        id: "ai-property-discovery",
        name: "AI Property Discovery",
        summary:
          "Help prospective buyers explore matching residential or commercial listings using everyday budget, locality and layout preferences.",
        capabilities: ["Natural Search", "Project Comparison", "Enquiry Handover"],
        status: "concept",
        relatedHref: "/industries/real-estate",
      },
      {
        id: "lead-qualification-assistant",
        name: "Lead Qualification Assistant",
        summary:
          "Capture buyer requirements, preferred configurations and site-visit windows politely before routing to sales executives.",
        capabilities: ["Requirement Intake", "Visit Requests", "CRM Assignment"],
        status: "available-for-custom-implementation",
        relatedHref: "/ai-solutions/conversational-ai-chatbots",
      },
      {
        id: "property-management-applications",
        name: "Property Management Applications",
        summary:
          "Organise tenant records, maintenance requests, document schedules and building administration workflows.",
        capabilities: ["Tenant Records", "Maintenance Tickets", "Admin Logs"],
        status: "available-for-custom-implementation",
        relatedHref: "/services/custom-software-development",
      },
      {
        id: "customer-channel-partner-portals",
        name: "Customer & Channel Partner Portals",
        summary:
          "Dedicated portals for brokers to register leads and check project brochures, and for buyers to view milestones and documents.",
        capabilities: ["Broker Lead Registration", "Project Brochures", "Buyer Updates"],
        status: "available-for-custom-implementation",
        relatedHref: "/services/web-application-development",
      },
    ],
  },
  {
    id: "salons-beauty",
    title: "Salons & Beauty",
    industryHref: "/industries/salons-beauty",
    description:
      "Appointment scheduling, client memberships, stylist calendars and service management software for salons, spas and grooming studios.",
    items: [
      {
        id: "salon-management-platform",
        name: "Salon Management Platform",
        summary:
          "All-in-one reception, billing handover, service menu, client history and multi-branch salon operations software.",
        capabilities: ["Client Profiles", "Service Menus", "Branch Overview"],
        status: "available-for-custom-implementation",
        relatedHref: "/industries/salons-beauty",
      },
      {
        id: "salon-appointment-booking",
        name: "Appointment Booking",
        summary:
          "Online and reception booking matching services with available stylists, rooms and time slots.",
        capabilities: ["Stylist Matching", "Online Slots", "Easy Rescheduling"],
        status: "available-for-custom-implementation",
        relatedHref: "/services/web-application-development",
      },
      {
        id: "customer-membership-management",
        name: "Customer Membership Management",
        summary:
          "Track prepaid packages, membership balances, bridal/grooming plans and renewal dates cleanly.",
        capabilities: ["Package Balances", "Membership Rules", "Visit History"],
        status: "available-for-custom-implementation",
        relatedHref: "/industries/salons-beauty",
      },
      {
        id: "salon-followup-automation",
        name: "Customer Follow-Up Automation",
        summary:
          "Send polite appointment confirmations, visit reminders and routine rebooking nudges.",
        capabilities: ["Booking Reminders", "Rebooking Prompts", "Feedback Links"],
        status: "available-for-custom-implementation",
        relatedHref: "/services/business-process-automation",
      },
      {
        id: "staff-service-management",
        name: "Staff & Service Management",
        summary:
          "Organise stylist rosters, shift availability, service durations and consumable inventory.",
        capabilities: ["Shift Rosters", "Service Durations", "Product Stock"],
        status: "available-for-custom-implementation",
        relatedHref: "/services/erp-business-management-solutions",
      },
    ],
  },
];
