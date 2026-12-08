import type { FaqItem } from "@/components/shared/FaqSection";

export interface LocationCluster {
  name: string;
  focus: string;
}

export interface LocationPageData {
  slug: "silvassa" | "gujarat" | "mumbai";
  routePath: string;
  regionLabel: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  headline: string;
  subheadline: string;
  relationshipNote: string;
  introParagraphs: string[];
  serviceHighlights: { title: string; description: string; href: string }[];
  industryFocus: { title: string; description: string; href: string }[];
  supportingAreasTitle: string;
  supportingAreasDescription: string;
  supportingAreas: LocationCluster[];
  faqs: FaqItem[];
}

export const LOCATION_PAGES: Record<string, LocationPageData> = {
  silvassa: {
    slug: "silvassa",
    routePath: "/locations/silvassa",
    regionLabel: "Silvassa & Dadra & Nagar Haveli",
    title: "Silvassa & Dadra and Nagar Haveli",
    seoTitle:
      "Website, Mobile App, Software & AI Development in Silvassa",
    seoDescription:
      "Navkriti AI is based in Nava Faliya, Naroli, Silvassa, developing business websites, Android and iOS mobile apps, inventory software, CRM, ERP modules and AI solutions.",
    headline:
      "Website, Mobile App, Software & AI Development in Silvassa",
    subheadline:
      "Based in Nava Faliya, Naroli, Silvassa, Navkriti AI works with manufacturers, industrial enterprises, clinics, traders and growing businesses across Dadra and Nagar Haveli to build practical software and AI systems.",
    relationshipNote:
      "Confirmed Base Location: Nava Faliya, Naroli, Silvassa, India · Telephone: +91 92135 60608",
    introParagraphs: [
      "Businesses across Silvassa and Dadra & Nagar Haveli manage fast-moving industrial, trading, healthcare and commercial operations—yet many still depend on disconnected spreadsheets, manual registers or outdated websites that do not reflect their actual scale.",
      "Operating from Naroli, Silvassa, we work closely with business owners and plant managers to understand how stock, orders, dispatches, enquiries and team approvals actually move, then develop custom websites, mobile apps, management software and practical AI tools around those requirements.",
    ],
    serviceHighlights: [
      {
        title: "Corporate & Industrial Website Development",
        description:
          "Clear, mobile-friendly websites and digital product catalogues presenting your manufacturing capabilities, specifications and enquiry channels.",
        href: "/services/website-development",
      },
      {
        title: "Manufacturing, Inventory & ERP Software",
        description:
          "Custom stock, batch, warehouse, purchase order and B2B dealer portals built around how your factory and dispatch teams work.",
        href: "/services/erp-business-management-solutions",
      },
      {
        title: "Android & iOS Mobile App Development",
        description:
          "Field sales, inventory checking, dealer ordering and clinic or customer booking apps for phones and tablets.",
        href: "/services/mobile-application-development",
      },
      {
        title: "Custom CRM & Enquiry Management",
        description:
          "Organise B2B buyer leads, distributor enquiries, sample follow-ups and quotations in one clear system.",
        href: "/services/custom-crm-development",
      },
      {
        title: "Business Automation & Document Workflows",
        description:
          "Reduce repetitive manual copying across purchase orders, invoices, approvals and routine operational updates.",
        href: "/services/business-process-automation",
      },
      {
        title: "Practical AI Solutions & Knowledge Assistants",
        description:
          "Introduce SOP knowledge search, document extraction or enquiry assistants only where they genuinely simplify daily work.",
        href: "/ai-solutions",
      },
    ],
    industryFocus: [
      {
        title: "Manufacturing & Industrial Units",
        description:
          "Batch inventory, warehouse tracking, purchase order verification, SOP assistants and B2B distributor portals.",
        href: "/industries/manufacturing-distribution",
      },
      {
        title: "Clinics, Dental & Medical Practices",
        description:
          "Appointment scheduling, outpatient queue organisation, follow-up reminders and clinic websites.",
        href: "/industries/healthcare-medical-practices",
      },
      {
        title: "Trading, Showrooms & Local Enterprises",
        description:
          "Custom websites, quotation tracking CRM systems and mobile catalogue apps.",
        href: "/industries/other-businesses-custom-solutions",
      },
    ],
    supportingAreasTitle: "Areas Covered Across Dadra & Nagar Haveli",
    supportingAreasDescription:
      "Supporting industrial estates, factories, showrooms and commercial businesses across Silvassa and surrounding areas:",
    supportingAreas: [
      {
        name: "Naroli & Nava Faliya",
        focus: "Industrial units, manufacturing offices, trading firms and custom software support.",
      },
      {
        name: "Dadra & Masat",
        focus: "Factory inventory systems, dealer portals, industrial websites and document automation.",
      },
      {
        name: "Rakholi & Amli",
        focus: "B2B websites, mobile apps for field and stock teams, CRM and process management.",
      },
      {
        name: "Khanvel & Surrounding Areas",
        focus: "Hospitality, clinic, retail and local business websites and management software.",
      },
    ],
    faqs: [
      {
        question:
          "Which software development services are available in Silvassa?",
        answer:
          "Navkriti AI provides website design and development, Android and iOS mobile app development, web applications, custom CRM systems, inventory and ERP-related software, business automation and AI solutions for businesses in Silvassa and Dadra & Nagar Haveli.",
      },
      {
        question: "Does Navkriti AI serve Dadra and Nagar Haveli?",
        answer:
          "Yes. Navkriti AI is based in Nava Faliya, Naroli, Silvassa, and serves manufacturers, enterprises, clinics and businesses across Naroli, Dadra, Rakholi, Amli, Masat, Khanvel and the wider Dadra & Nagar Haveli region.",
      },
      {
        question:
          "Can manufacturers in Silvassa and Vapi request custom software?",
        answer:
          "Yes. We work with manufacturing and trading businesses in Silvassa and nearby Vapi to build custom inventory software, purchase order workflows, industrial websites, dealer portals and mobile applications.",
      },
    ],
  },

  gujarat: {
    slug: "gujarat",
    routePath: "/locations/gujarat",
    regionLabel: "Gujarat Service Market",
    title: "Gujarat",
    seoTitle:
      "Custom Software, Website, Mobile App & AI Solutions for Gujarat Businesses",
    seoDescription:
      "Based in Naroli, Silvassa, Navkriti AI works with businesses across Vapi, Valsad, Ahmedabad, Surat, Vadodara, Morbi, Rajkot, Anand and Gujarat for custom websites, mobile apps, software and AI.",
    headline:
      "Custom Software, Website, Mobile App & AI Solutions for Gujarat Businesses",
    subheadline:
      "Based in Naroli, Silvassa, Navkriti AI partners with industrial firms, marble and tile brands, clinics, e-commerce retailers and real estate businesses across Gujarat.",
    relationshipNote:
      "Service Coverage Notice: Navkriti AI is based in Naroli, Silvassa, India and serves businesses across Gujarat remotely and through planned project consultations—Gujarat cities listed here are service markets, not separate physical office branches.",
    introParagraphs: [
      "From the manufacturing belts of Vapi, Valsad, Bharuch and Ankleshwar to ceramic and stone hubs in Morbi, enterprise corridors in Ahmedabad and Gandhinagar, and thriving commerce in Surat, Vadodara and Rajkot, Gujarat businesses operate with distinct industry requirements.",
      "Whether your priority is a corporate website, a mobile app for dealers and customers, custom inventory and CRM software, or visual AI for stone and tiles, we start by understanding how your team works before building around your needs.",
    ],
    serviceHighlights: [
      {
        title: "Custom Software, CRM & ERP Modules",
        description:
          "Replace scattered spreadsheets with operational systems designed around multi-branch stock, quotations and approvals.",
        href: "/services/custom-software-development",
      },
      {
        title: "Business & Digital Catalogue Websites",
        description:
          "Structured corporate, export and B2B websites engineered for clarity and organic search discoverability.",
        href: "/services/website-development",
      },
      {
        title: "Android & iOS Mobile Applications",
        description:
          "Customer booking apps, dealer ordering tools and field-force inventory applications.",
        href: "/services/mobile-application-development",
      },
      {
        title: "AI Visualizers & Visual Stone Search",
        description:
          "Room previews and reference-photo similarity search tailored for marble, ceramic tiles and interior surfaces.",
        href: "/ai-solutions/ai-visualizers",
      },
      {
        title: "Healthcare & Clinic Platforms",
        description:
          "Custom scheduling, case documentation and administrative coordination for IVF, homeopathy, dental and skin clinics.",
        href: "/industries/ivf-fertility-centres",
      },
      {
        title: "Document & Workflow Automation",
        description:
          "Extract dealer purchase orders, invoices and enquiries into human-reviewed approval queues.",
        href: "/ai-solutions/intelligent-document-processing",
      },
    ],
    industryFocus: [
      {
        title: "Marble, Ceramics & Tiles",
        description:
          "Surface visualizers, visual search, digital slab/tile catalogues and B2B dealer portals.",
        href: "/industries/marble-stone-tiles",
      },
      {
        title: "IVF, Dental & Specialty Clinics",
        description:
          "Multi-visit scheduling, clinic administration and practitioner-reviewed knowledge assistants.",
        href: "/industries/ivf-fertility-centres",
      },
      {
        title: "Industrial & Export Manufacturing",
        description:
          "Factory inventory, ERP bridges, corporate export websites and PO processing.",
        href: "/industries/manufacturing-distribution",
      },
    ],
    supportingAreasTitle: "Gujarat Commercial Clusters We Work With",
    supportingAreasDescription:
      "Different parts of Gujarat require very different software and digital priorities—we tailor solutions to each sector:",
    supportingAreas: [
      {
        name: "Vapi & Valsad",
        focus: "Manufacturing software, industrial websites, inventory management, ERP modules, mobile apps and workflow automation.",
      },
      {
        name: "Ahmedabad & Gandhinagar",
        focus: "Enterprise AI assistants, custom web applications, corporate websites, healthcare software and tailored CRM systems.",
      },
      {
        name: "Surat & Navsari",
        focus: "E-commerce websites, retail and textile/diamond trade mobile apps, business management software and automation.",
      },
      {
        name: "Vadodara",
        focus: "Industrial and engineering websites, enterprise web applications, clinic software and operational automation.",
      },
      {
        name: "Morbi",
        focus: "Ceramic and tile websites, AI tile visualizers, digital catalogues, dealer ordering apps and lot inventory systems.",
      },
      {
        name: "Rajkot",
        focus: "Manufacturing and machinery software, business websites, dealer portals and ERP-related workflows.",
      },
      {
        name: "Anand",
        focus: "Clinic software, IVF and fertility centre applications, business websites and real estate CRM solutions.",
      },
      {
        name: "Bharuch & Ankleshwar",
        focus: "Chemical and industrial inventory software, document processing, SOP assistants and workflow automation.",
      },
    ],
    faqs: [
      {
        question:
          "Does Navkriti AI develop websites and software for Gujarat businesses?",
        answer:
          "Yes. Based in Naroli, Silvassa, Navkriti AI works with businesses across Vapi, Valsad, Ahmedabad, Surat, Vadodara, Morbi, Rajkot, Anand, Bharuch and wider Gujarat for custom websites, mobile apps, CRM, ERP modules and AI solutions.",
      },
      {
        question:
          "Does Navkriti AI work with marble and tile businesses in Gujarat?",
        answer:
          "Yes. We develop tile and marble visualizers, visual similarity search tools, digital catalogues, dealer apps and slab or batch inventory software tailored to stone and ceramic businesses.",
      },
      {
        question:
          "Does Navkriti AI have separate physical offices in every Gujarat city?",
        answer:
          "No. Our business address is Nava Faliya, Naroli, Silvassa, India. We serve businesses across all Gujarat regions through direct consultations and remote collaboration.",
      },
    ],
  },

  mumbai: {
    slug: "mumbai",
    routePath: "/locations/mumbai",
    regionLabel: "Mumbai Service Market",
    title: "Mumbai",
    seoTitle:
      "AI, Software, Website & Mobile App Development Services for Mumbai Businesses",
    seoDescription:
      "Navkriti AI serves businesses across Mumbai, Navi Mumbai and Thane with enterprise AI solutions, AI consultancy, custom CRM, real estate software, corporate websites and mobile apps.",
    headline:
      "AI, Software, Website & Mobile App Development Services for Mumbai Businesses",
    subheadline:
      "Serving commercial enterprises, real estate developers, healthcare clinics, D2C brands and service businesses across Mumbai, Navi Mumbai and Thane from our base in Naroli, Silvassa.",
    relationshipNote:
      "Service Market Clarification: Mumbai (including Andheri and Borivali), Navi Mumbai and Thane are key service markets served by Navkriti AI from our sole physical office in Naroli, Silvassa (Nava Faliya, Naroli, Silvassa, India)—not physical offices in Mumbai.",
    introParagraphs: [
      "Organisations in Mumbai move quickly across real estate, financial and professional services, healthcare chains, architectural studios and high-SKU digital commerce. Off-the-shelf templates often create bottlenecks when sales teams, clinic branches or partner networks need coordinated tools.",
      "From our base in Naroli, Silvassa, Navkriti AI collaborates with founders, executives and operations leaders across Mumbai—including Andheri and Borivali—as well as Navi Mumbai and Thane, starting with a consultancy-led review of your requirements before designing websites, Android and iOS mobile apps, custom CRM systems, enterprise knowledge assistants and workflow automation.",
    ],
    serviceHighlights: [
      {
        title: "Enterprise AI & Knowledge Assistants",
        description:
          "Permission-aware RAG knowledge assistants, document processing workflows and supervised AI agents for internal teams.",
        href: "/ai-solutions/rag-knowledge-assistants",
      },
      {
        title: "AI & Technology Consulting",
        description:
          "Structured workflow assessments and AI readiness planning before committing to complex engineering builds.",
        href: "/ai-consulting",
      },
      {
        title: "Custom CRM & Real Estate Software",
        description:
          "Organise direct enquiries, channel partner registrations, site visits and sales pipelines in tailored CRM tools.",
        href: "/industries/real-estate",
      },
      {
        title: "Corporate Websites & Digital Experience",
        description:
          "Clean, responsive corporate, studio and service websites structured for search visibility and direct customer enquiries.",
        href: "/services/website-development",
      },
      {
        title: "Android & iOS Mobile App Development",
        description:
          "Branded customer, patient, member and field-executive mobile applications integrated with your backend systems.",
        href: "/services/mobile-application-development",
      },
      {
        title: "E-commerce & Visual Product Discovery",
        description:
          "Storefronts paired with photo-based similarity search, guided shopping assistants and clean order workflows.",
        href: "/industries/ecommerce-retail",
      },
    ],
    industryFocus: [
      {
        title: "Real Estate Developers & Brokerages",
        description:
          "Property websites, custom real estate CRM, broker portals and guided listing discovery.",
        href: "/industries/real-estate",
      },
      {
        title: "Enterprises & Corporate Teams",
        description:
          "Internal SOP assistants, multi-level approval workflows and bespoke departmental software.",
        href: "/industries/enterprises",
      },
      {
        title: "Clinics, Salons & Interior Studios",
        description:
          "Multi-branch appointment booking, studio material libraries and client approval portals.",
        href: "/industries/architecture-interior-design",
      },
    ],
    supportingAreasTitle: "Mumbai Region Coverage",
    supportingAreasDescription:
      "Collaborating with businesses across the wider Mumbai Metropolitan Region:",
    supportingAreas: [
      {
        name: "Mumbai City, Andheri, Borivali & Suburban Hubs",
        focus: "Corporate websites, enterprise AI assistants, real estate CRMs, clinic platforms and salon apps—supported from our sole office in Naroli, Silvassa.",
      },
      {
        name: "Navi Mumbai",
        focus: "B2B web applications, logistics and distribution portals, ERP integrations and mobile apps.",
      },
      {
        name: "Thane & Surrounding Corridors",
        focus: "Real estate developer software, manufacturing systems, dental/IVF clinics and retail commerce.",
      },
    ],
    faqs: [
      {
        question:
          "Does Navkriti AI develop mobile apps and AI solutions for businesses in Mumbai?",
        answer:
          "Yes. Navkriti AI works with enterprises, real estate firms, clinics, retailers and growing businesses across Mumbai, Navi Mumbai and Thane to build Android and iOS mobile apps, websites, custom CRM systems and AI solutions.",
      },
      {
        question: "Does Navkriti AI have a physical office in Mumbai?",
        answer:
          "No. Our sole physical office is at Nava Faliya, Naroli, Silvassa, India. Mumbai (including Andheri and Borivali), Navi Mumbai and Thane are regional service markets we support closely alongside Gujarat, wider India and international clients.",
      },
      {
        question:
          "Can Mumbai real estate or healthcare companies request custom software without AI?",
        answer:
          "Yes. Navkriti AI handles both conventional website, mobile app and custom CRM software projects as well as AI-enabled workflows—recommending AI only where it adds real practical value.",
      },
    ],
  },
};
