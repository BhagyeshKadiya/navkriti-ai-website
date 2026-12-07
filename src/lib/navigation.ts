import { businessConfig } from "@/lib/business-config";

export interface NavLinkItem {
  label: string;
  href: string;
  description: string;
}

export interface NavSubGroup {
  heading: string;
  items: NavLinkItem[];
}

export interface NavGroup {
  label: string;
  href: string;
  overviewLabel: string;
  overviewDescription: string;
  columns: NavSubGroup[];
}

export const SITE_CONFIG = {
  name: businessConfig.name,
  tagline: businessConfig.tagline,
  url: businessConfig.siteUrl,
  email: businessConfig.contact.email,
  phoneDisplay: businessConfig.contact.phoneDisplay,
  phoneE164: businessConfig.contact.phoneE164,
  phoneHref: businessConfig.contact.phoneHref,
  location: businessConfig.address.formattedAddress,
} as const;

export const NAV_GROUPS: NavGroup[] = [
  {
    label: "Services",
    href: "/services",
    overviewLabel: "All Software & Technology Services",
    overviewDescription:
      "Explore custom software, web and mobile apps, CRM, ERP and automation services.",
    columns: [
      {
        heading: "Software & Platforms",
        items: [
          {
            label: "Custom Software Development",
            href: "/services/custom-software-development",
            description: "Bespoke applications built around how your business operates.",
          },
          {
            label: "Web Application Development",
            href: "/services/web-application-development",
            description: "Browser-based portals, dashboards and operational applications.",
          },
          {
            label: "Mobile Application Development",
            href: "/services/mobile-application-development",
            description: "Mobile apps for customers, clinic visitors and field teams.",
          },
          {
            label: "Custom CRM Development",
            href: "/services/custom-crm-development",
            description: "Lead, enquiry, follow-up and customer relationship systems.",
          },
          {
            label: "ERP & Business Management",
            href: "/services/erp-business-management-solutions",
            description: "Inventory, billing, procurement and multi-branch management.",
          },
          {
            label: "AI-Powered Application Development",
            href: "/services/ai-powered-application-development",
            description: "Business software with practical, well-governed AI features.",
          },
          {
            label: "E-commerce Development",
            href: "/services/ecommerce-development",
            description: "Online storefronts, catalogue systems and order workflows.",
          },
        ],
      },
      {
        heading: "Web, Integration & Lifecycle",
        items: [
          {
            label: "Website Development",
            href: "/services/website-development",
            description: "Clear, responsive business websites built for trust and enquiries.",
          },
          {
            label: "SEO, AEO & GEO Website Optimisation",
            href: "/services/seo-aeo-geo-website-development",
            description: "Structured content and technical foundations for search engines.",
          },
          {
            label: "Business Process Automation",
            href: "/services/business-process-automation",
            description: "Streamline repetitive approvals, notifications and admin tasks.",
          },
          {
            label: "Application Modernisation",
            href: "/services/application-modernisation",
            description: "Upgrade ageing business software and spreadsheet workflows.",
          },
          {
            label: "API & System Integration",
            href: "/services/api-system-integration",
            description: "Connect your CRM, accounting, website and internal tools.",
          },
          {
            label: "Software Maintenance & Support",
            href: "/services/software-maintenance-support",
            description: "Ongoing updates, monitoring, enhancements and user support.",
          },
        ],
      },
    ],
  },
  {
    label: "AI Solutions",
    href: "/ai-solutions",
    overviewLabel: "All AI Solutions & Capabilities",
    overviewDescription:
      "Explore practical AI agents, knowledge assistants, visualizers and automation.",
    columns: [
      {
        heading: "Agents, Knowledge & Conversation",
        items: [
          {
            label: "Agentic AI & AI Agents",
            href: "/ai-solutions/agentic-ai-workflow-automation",
            description: "Task-oriented AI agents with permissions and human approvals.",
          },
          {
            label: "Multi-Agent AI Systems",
            href: "/ai-solutions/multi-agent-ai-systems",
            description: "Coordinated role-based agents for multi-step business workflows.",
          },
          {
            label: "RAG & Business Knowledge Assistants",
            href: "/ai-solutions/rag-knowledge-assistants",
            description: "Answer questions using approved company documents and catalogues.",
          },
          {
            label: "Conversational AI & Chatbots",
            href: "/ai-solutions/conversational-ai-chatbots",
            description: "Customer enquiries, product guidance and appointment assistance.",
          },
          {
            label: "AI Voice Agents",
            href: "/ai-solutions/ai-voice-agents",
            description: "Spoken enquiry handling, call routing and human handover.",
          },
          {
            label: "AI Workflow Automation",
            href: "/ai-solutions/ai-workflow-automation",
            description: "Combine business rules with AI assistance across daily tasks.",
          },
          {
            label: "Generative AI Applications",
            href: "/ai-solutions/generative-ai-applications",
            description: "Drafting, summarisation and structured content assistance.",
          },
          {
            label: "AI Evaluation & Governance",
            href: "/ai-solutions/ai-evaluation-governance",
            description: "Reviewing behaviour, permissions, oversight and operational risk.",
          },
        ],
      },
      {
        heading: "Visual, Document & Data AI",
        items: [
          {
            label: "AI Visualizers",
            href: "/ai-solutions/ai-visualizers",
            description: "Explore marble, stone, tiles and interior surfaces in room views.",
          },
          {
            label: "AI Visual Similarity Search",
            href: "/ai-solutions/ai-visual-similarity-search",
            description: "Upload reference photos to discover visually similar catalogue items.",
          },
          {
            label: "Computer Vision & Visual Intelligence",
            href: "/ai-solutions/computer-vision-visual-intelligence",
            description: "Image classification, inspection support and visual organisation.",
          },
          {
            label: "Intelligent Document Processing",
            href: "/ai-solutions/intelligent-document-processing",
            description: "Extract and organise information from invoices, forms and PDFs.",
          },
          {
            label: "Multimodal AI Solutions",
            href: "/ai-solutions/multimodal-ai-solutions",
            description: "Work across text, images, documents and audio together.",
          },
          {
            label: "AI Commerce & Shopping Assistants",
            href: "/ai-solutions/ai-commerce-shopping-assistants",
            description: "Guided catalogue exploration and customer product discovery.",
          },
          {
            label: "AI Analytics & Business Intelligence",
            href: "/ai-solutions/ai-analytics-business-intelligence",
            description: "Explore business reports and operational data in plain English.",
          },
          {
            label: "AI Computer-Use & Task Automation",
            href: "/ai-solutions/ai-computer-use-task-automation",
            description: "Supervised interface actions across approved software workflows.",
          },
          {
            label: "Custom AI Development & Integration",
            href: "/ai-solutions/custom-ai-development-integration",
            description: "Tailored AI capabilities designed around your problem statement.",
          },
        ],
      },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    overviewLabel: "All Industries We Serve",
    overviewDescription:
      "See how software and AI adapt to clinics, stone businesses, real estate, salons and enterprises.",
    columns: [
      {
        heading: "Healthcare & Wellness",
        items: [
          {
            label: "IVF & Fertility Centres",
            href: "/industries/ivf-fertility-centres",
            description: "Appointments, cycle coordination and clinic administration.",
          },
          {
            label: "Homeopathy Clinics",
            href: "/industries/homeopathy-clinics",
            description: "Patient records, case documentation and practitioner tools.",
          },
          {
            label: "Dental Clinics",
            href: "/industries/dental-clinics",
            description: "Chair scheduling, treatment documentation and follow-ups.",
          },
          {
            label: "Dermatology & Skincare Clinics",
            href: "/industries/dermatology-skincare-clinics",
            description: "Consent-based treatment records, scheduling and reminders.",
          },
          {
            label: "Healthcare & Medical Practices",
            href: "/industries/healthcare-medical-practices",
            description: "Multi-doctor clinic operations, intake and patient coordination.",
          },
          {
            label: "Salons & Beauty",
            href: "/industries/salons-beauty",
            description: "Bookings, memberships, staff schedules and client follow-ups.",
          },
        ],
      },
      {
        heading: "Commercial, Property & Enterprise",
        items: [
          {
            label: "Enterprises",
            href: "/industries/enterprises",
            description: "Internal portals, knowledge assistants, CRM and workflow systems.",
          },
          {
            label: "Marble, Stone & Tiles",
            href: "/industries/marble-stone-tiles",
            description: "Surface visualizers, visual search, slab catalogues and dealer portals.",
          },
          {
            label: "Architecture & Interior Design",
            href: "/industries/architecture-interior-design",
            description: "Material libraries, client selection boards and project workflows.",
          },
          {
            label: "Real Estate",
            href: "/industries/real-estate",
            description: "Property CRMs, site visit coordination, portals and discovery.",
          },
          {
            label: "E-commerce & Retail",
            href: "/industries/ecommerce-retail",
            description: "Storefronts, visual search, catalogue tools and order workflows.",
          },
          {
            label: "Manufacturing & Distribution",
            href: "/industries/manufacturing-distribution",
            description: "Inventory, purchase orders, dealer portals and document workflows.",
          },
          {
            label: "Other Businesses & Custom Solutions",
            href: "/industries/other-businesses-custom-solutions",
            description: "Custom software and AI tailored to specialised business models.",
          },
        ],
      },
    ],
  },
  {
    label: "Consulting",
    href: "/ai-consulting",
    overviewLabel: "AI & Business Technology Consulting",
    overviewDescription:
      "Start by understanding your workflows, challenges and practical technology options.",
    columns: [
      {
        heading: "Consultancy Services",
        items: [
          {
            label: "Consulting Overview",
            href: "/ai-consulting",
            description: "How we explore your business requirements before building.",
          },
          {
            label: "AI Readiness Assessment",
            href: "/ai-consulting/ai-readiness-assessment",
            description: "Review workflows, existing software, data and practical readiness.",
          },
          {
            label: "AI Strategy & Roadmap",
            href: "/ai-consulting/ai-strategy-roadmap",
            description: "Plan phased software, automation and AI priorities responsibly.",
          },
        ],
      },
    ],
  },
  {
    label: "Company",
    href: "/about",
    overviewLabel: "About Navkriti AI & Regions Served",
    overviewDescription:
      "Learn about our Silvassa base, regional service markets and illustrative use cases.",
    columns: [
      {
        heading: "Company & Work",
        items: [
          {
            label: "About Us",
            href: "/about",
            description: "Who we are, what Navkriti means and how we work with clients.",
          },
          {
            label: "Illustrative Use Cases",
            href: "/work",
            description: "Example business scenarios and illustrative software solutions.",
          },
          {
            label: "Contact Us",
            href: "/contact",
            description: "Speak with us about your business challenge or project idea.",
          },
        ],
      },
      {
        heading: "Locations We Serve",
        items: [
          {
            label: "Locations Overview",
            href: "/locations",
            description: "Serving Silvassa, Dadra & Nagar Haveli, Gujarat, Mumbai & India.",
          },
          {
            label: "Silvassa & Dadra Nagar Haveli",
            href: "/locations/silvassa",
            description: "Our base in Naroli, Silvassa serving local industrial & commercial teams.",
          },
          {
            label: "Gujarat",
            href: "/locations/gujarat",
            description: "Vapi, Ahmedabad, Surat, Vadodara, Morbi, Rajkot, Anand & Bharuch.",
          },
          {
            label: "Mumbai",
            href: "/locations/mumbai",
            description: "Enterprise AI, real estate CRM, websites & apps across Mumbai & Thane.",
          },
        ],
      },
    ],
  },
];

export const DIRECT_NAV_LINKS: { label: string; href: string }[] = [
  { label: "Products & Solutions", href: "/products-solutions" },
  { label: "Insights", href: "/insights" },
  { label: "Contact Us", href: "/contact" },
];

export const LOCATION_SLUGS = ["silvassa", "gujarat", "mumbai"] as const;

export const SERVICE_SLUGS = [
  "custom-software-development",
  "web-application-development",
  "mobile-application-development",
  "custom-crm-development",
  "erp-business-management-solutions",
  "ai-powered-application-development",
  "ecommerce-development",
  "website-development",
  "seo-aeo-geo-website-development",
  "business-process-automation",
  "application-modernisation",
  "api-system-integration",
  "software-maintenance-support",
] as const;

export const AI_SOLUTION_SLUGS = [
  "agentic-ai-workflow-automation",
  "multi-agent-ai-systems",
  "rag-knowledge-assistants",
  "conversational-ai-chatbots",
  "ai-voice-agents",
  "ai-visualizers",
  "ai-visual-similarity-search",
  "computer-vision-visual-intelligence",
  "intelligent-document-processing",
  "ai-workflow-automation",
  "generative-ai-applications",
  "multimodal-ai-solutions",
  "ai-commerce-shopping-assistants",
  "ai-analytics-business-intelligence",
  "ai-computer-use-task-automation",
  "ai-evaluation-governance",
  "custom-ai-development-integration",
] as const;

export const INDUSTRY_SLUGS = [
  "enterprises",
  "ivf-fertility-centres",
  "homeopathy-clinics",
  "dental-clinics",
  "dermatology-skincare-clinics",
  "healthcare-medical-practices",
  "marble-stone-tiles",
  "architecture-interior-design",
  "ecommerce-retail",
  "real-estate",
  "salons-beauty",
  "manufacturing-distribution",
  "other-businesses-custom-solutions",
] as const;

export const CONSULTING_SLUGS = [
  "ai-readiness-assessment",
  "ai-strategy-roadmap",
] as const;

export const INSIGHT_SLUGS = [
  "what-is-agentic-ai-and-how-businesses-use-it",
  "how-rag-knowledge-assistants-work",
  "custom-software-vs-ready-made-software",
  "ai-visualizers-and-visual-search-for-marble-and-stone",
  "what-businesses-should-consider-before-adopting-ai",
  "difference-between-seo-aeo-and-geo",
] as const;

export const ALL_PUBLIC_ROUTES: string[] = [
  "/",
  "/services",
  ...SERVICE_SLUGS.map((s) => `/services/${s}`),
  "/ai-solutions",
  ...AI_SOLUTION_SLUGS.map((s) => `/ai-solutions/${s}`),
  "/products-solutions",
  "/industries",
  ...INDUSTRY_SLUGS.map((s) => `/industries/${s}`),
  "/ai-consulting",
  ...CONSULTING_SLUGS.map((s) => `/ai-consulting/${s}`),
  "/locations",
  ...LOCATION_SLUGS.map((s) => `/locations/${s}`),
  "/work",
  "/about",
  "/insights",
  ...INSIGHT_SLUGS.map((s) => `/insights/${s}`),
  "/contact",
  "/privacy-policy",
  "/terms",
];
