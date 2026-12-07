export interface NavLinkItem {
  label: string;
  href: string;
  description: string;
}

export interface NavGroup {
  label: string;
  href: string;
  items: NavLinkItem[];
}

export const SITE_CONFIG = {
  name: "Navkriti AI",
  tagline: "Enterprise AI Consulting & Custom Software Engineering",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://navkriti.ai",
  email: "hello@navkriti.ai",
  phone: "+91 98765 43210",
  location: "Jaipur & Bengaluru, India · Serving Global Enterprises",
} as const;

export const NAV_GROUPS: NavGroup[] = [
  {
    label: "Services",
    href: "/services",
    items: [
      {
        label: "Services Overview",
        href: "/services",
        description: "End-to-end digital engineering and custom software delivery.",
      },
      {
        label: "Web Application Development",
        href: "/services/web-application-development",
        description: "High-throughput React, Next.js, and cloud-native enterprise web apps.",
      },
      {
        label: "Mobile Application Development",
        href: "/services/mobile-application-development",
        description: "Production iOS, Android, and cross-platform enterprise mobile apps.",
      },
      {
        label: "SEO, AEO & GEO Website Development",
        href: "/services/seo-aeo-geo-website-development",
        description: "Search- and AI-engine-optimized architectures built for organic growth.",
      },
      {
        label: "Custom Business Solutions",
        href: "/services/custom-business-solutions",
        description: "Bespoke ERPs, portals, and workflow platforms tailored to operations.",
      },
    ],
  },
  {
    label: "AI Solutions",
    href: "/ai-solutions",
    items: [
      {
        label: "AI Solutions Overview",
        href: "/ai-solutions",
        description: "Production-grade applied AI systems engineered for measurable ROI.",
      },
      {
        label: "Agentic AI & Workflow Automation",
        href: "/ai-solutions/agentic-ai-workflow-automation",
        description: "Autonomous multi-step agents with guardrails and human-in-the-loop controls.",
      },
      {
        label: "AI Visualizers & Product Discovery",
        href: "/ai-solutions/ai-visualizers-product-discovery",
        description: "Real-time room visualizers, visual search, and guided catalog discovery.",
      },
      {
        label: "RAG Knowledge Assistants",
        href: "/ai-solutions/rag-knowledge-assistants",
        description: "Private, citation-grounded enterprise knowledge retrieval and copilot systems.",
      },
    ],
  },
  {
    label: "AI Consulting",
    href: "/ai-consulting",
    items: [
      {
        label: "AI Consulting Overview",
        href: "/ai-consulting",
        description: "Executive advisory from opportunity sizing to production governance.",
      },
      {
        label: "AI Readiness Assessment",
        href: "/ai-consulting/ai-readiness-assessment",
        description: "Audit data pipelines, security posture, and high-ROI automation candidates.",
      },
      {
        label: "AI Strategy & Roadmap",
        href: "/ai-consulting/ai-strategy-roadmap",
        description: "Phased 90-day and 12-month technical blueprints aligned to business KPIs.",
      },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    items: [
      {
        label: "Industries Overview",
        href: "/industries",
        description: "Domain-tuned AI and software platforms across healthcare, retail, and manufacturing.",
      },
      {
        label: "Homeopathy Clinics",
        href: "/industries/homeopathy-clinics",
        description: "Case-taking copilots, repertory retrieval, and patient follow-up automation.",
      },
      {
        label: "Dermatology & Skincare Clinics",
        href: "/industries/dermatology-skincare-clinics",
        description: "Visual progress tracking, treatment adherence, and smart clinic scheduling.",
      },
      {
        label: "IVF & Fertility Centres",
        href: "/industries/ivf-fertility-centres",
        description: "Cycle coordination, empathetic patient concierge, and lab workflow systems.",
      },
      {
        label: "Dental Clinics",
        href: "/industries/dental-clinics",
        description: "Treatment plan explainers, recall automation, and multi-chair operations.",
      },
      {
        label: "Marble, Stone & Tiles",
        href: "/industries/marble-stone-tiles",
        description: "AI slab visualizers, batch inventory indexing, and B2B dealer portals.",
      },
      {
        label: "Architecture & Interior Design",
        href: "/industries/architecture-interior-design",
        description: "Concept-to-BOQ visualizers, material libraries, and client approval portals.",
      },
      {
        label: "E-commerce & Retail",
        href: "/industries/ecommerce-retail",
        description: "Semantic product discovery, conversational shopping, and demand forecasting.",
      },
      {
        label: "Manufacturing & Distribution",
        href: "/industries/manufacturing-distribution",
        description: "Quality inspection, dealer order automation, and ERP knowledge copilots.",
      },
    ],
  },
];

export const DIRECT_NAV_LINKS: { label: string; href: string }[] = [
  { label: "Our Work", href: "/work" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
];

export const ALL_PUBLIC_ROUTES: string[] = [
  "/",
  "/services",
  "/services/web-application-development",
  "/services/mobile-application-development",
  "/services/seo-aeo-geo-website-development",
  "/services/custom-business-solutions",
  "/ai-solutions",
  "/ai-solutions/agentic-ai-workflow-automation",
  "/ai-solutions/ai-visualizers-product-discovery",
  "/ai-solutions/rag-knowledge-assistants",
  "/ai-consulting",
  "/ai-consulting/ai-readiness-assessment",
  "/ai-consulting/ai-strategy-roadmap",
  "/industries",
  "/industries/homeopathy-clinics",
  "/industries/dermatology-skincare-clinics",
  "/industries/ivf-fertility-centres",
  "/industries/dental-clinics",
  "/industries/marble-stone-tiles",
  "/industries/architecture-interior-design",
  "/industries/ecommerce-retail",
  "/industries/manufacturing-distribution",
  "/work",
  "/insights",
  "/about",
  "/contact",
];
