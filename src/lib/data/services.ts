import type { SolutionPageData } from "@/components/shared/SolutionPageTemplate";

export const SERVICES_PAGES: Record<string, SolutionPageData> = {
  "web-application-development": {
    slug: "web-application-development",
    routePath: "/services/web-application-development",
    category: "Services",
    categoryHref: "/services",
    title: "Web Application Development",
    seoTitle: "Enterprise Web Application Development",
    seoDescription:
      "Production-grade React, Next.js, and cloud-native web applications engineered for speed, security, and long-term maintainability.",
    eyebrow: "Services · Web Engineering",
    headline: "Custom Web Application Development Built for Scale and Speed.",
    subheadline:
      "We architect resilient Next.js, TypeScript, and distributed API platforms with strict type safety, sub-second Core Web Vitals, and clean operational observability.",
    preview: {
      title: "Enterprise Web Platform Telemetry",
      endpoint: "edge://app.enterprise-client.io",
      metrics: [
        { label: "LCP (Mobile)", value: "1.2s", status: "Core Web Vitals Pass" },
        { label: "Uptime SLA", value: "99.99%", status: "Multi-region edge" },
        { label: "Type Coverage", value: "100%", status: "Strict TS + Zod" },
      ],
      rows: [
        {
          code: "01",
          label: "Server-First App Router Architecture",
          detail: "Zero client bundle bloat with streaming Suspense boundaries",
          badge: "NEXT.JS 16",
        },
        {
          code: "02",
          label: "Role-Based Access & Audit Trail",
          detail: "SSO/SAML, tenant isolation, and immutable action logs",
          badge: "RBAC · SOC2",
        },
        {
          code: "03",
          label: "Automated CI/CD & E2E Quality Gates",
          detail: "Playwright, Vitest, and Lighthouse budgets on every PR",
          badge: "CI VERIFIED",
        },
      ],
    },
    kpis: [
      { value: "< 1.5s", label: "Global LCP target", context: "Edge-cached Server Components and optimized media delivery." },
      { value: "40%", label: "Lower maintenance overhead", context: "Strict TypeScript contracts and modular component boundaries." },
      { value: "Zero", label: "Downtime releases", context: "Blue-green deployments with automated rollback verification." },
    ],
    capabilities: [
      { code: "01", title: "SaaS & Multi-Tenant Platforms", description: "Isolated tenant data models, granular RBAC, billing integration, and enterprise SSO." },
      { code: "02", title: "B2B Customer & Dealer Portals", description: "Real-time pricing, quote builders, order tracking, and ERP synchronization." },
      { code: "03", title: "Legacy Modernization", description: "Incremental strangler-fig migrations from monolithic systems to modern cloud stacks." },
      { code: "04", title: "Design Systems & Component Libraries", description: "Tokenized Tailwind + accessible primitives documented for multi-team velocity." },
      { code: "05", title: "API & Event-Driven Backends", description: "PostgreSQL, Drizzle/Prisma, queues, and idempotent webhooks built for high concurrency." },
      { code: "06", title: "Performance & Security Hardening", description: "CSP headers, OWASP controls, bundle budgets, and continuous Lighthouse audits." },
    ],
    workflowSteps: [
      { step: "01", title: "System Architecture & Data Modeling", detail: "Define domain boundaries, database schema, caching strategy, and security controls." },
      { step: "02", title: "Design System & Vertical Slice", detail: "Ship tokenized UI primitives and an end-to-end authenticated feature slice in Sprint 1." },
      { step: "03", title: "Iterative Feature Sprints", detail: "Weekly demos backed by automated unit, integration, and Playwright E2E coverage." },
      { step: "04", title: "Hardening, Handover & Observability", detail: "Load testing, runbooks, dashboards, and full repository handover to your team." },
    ],
    deliverables: [
      "Production TypeScript / Next.js codebase with full IP transfer",
      "Automated Vitest + Playwright E2E regression suite",
      "Infrastructure-as-code & CI/CD deployment pipelines",
      "Architecture decision records & operational runbooks",
    ],
    faqs: [
      { question: "What tech stack do you use for enterprise web applications?", answer: "We standardize on Next.js (App Router), React 19, TypeScript strict mode, Tailwind CSS, PostgreSQL with Drizzle or Prisma, and cloud-native deployments on Vercel, AWS, or GCP." },
      { question: "Can you integrate with our existing ERP, CRM, or legacy APIs?", answer: "Yes. We build typed adapter layers with retry queues, webhook verification, and schema validation so legacy systems integrate cleanly without leaking fragility into your new UI." },
    ],
    relatedLinks: [
      { label: "Mobile Application Development", href: "/services/mobile-application-development", description: "iOS and Android apps sharing typed API contracts." },
      { label: "Custom Business Solutions", href: "/services/custom-business-solutions", description: "Internal ERPs, ops consoles, and workflow automation." },
      { label: "Agentic AI & Workflow Automation", href: "/ai-solutions/agentic-ai-workflow-automation", description: "Embed autonomous AI workflows into your web platform." },
    ],
  },

  "mobile-application-development": {
    slug: "mobile-application-development",
    routePath: "/services/mobile-application-development",
    category: "Services",
    categoryHref: "/services",
    title: "Mobile Application Development",
    seoTitle: "Enterprise Mobile Application Development",
    seoDescription:
      "Production iOS, Android, and cross-platform mobile applications with offline-first sync, biometric security, and native performance.",
    eyebrow: "Services · Mobile Engineering",
    headline: "Field-ready iOS and Android apps engineered for reliability.",
    subheadline:
      "From patient companion apps to dealer ordering and field-service workflows, we build responsive mobile applications with offline-first architecture and seamless cloud sync.",
    preview: {
      title: "Mobile Fleet Release Telemetry",
      endpoint: "mobile://ios-android.navkriti.ai",
      metrics: [
        { label: "Crash-Free Sessions", value: "99.94%", status: "iOS & Android" },
        { label: "Cold Start", value: "680ms", status: "60fps navigation" },
        { label: "Offline Sync", value: "100%", status: "Conflict-safe queue" },
      ],
      rows: [
        { code: "01", label: "Biometric Auth & Encrypted Storage", detail: "FaceID/TouchID, Keychain/Keystore token isolation", badge: "ZERO-TRUST" },
        { code: "02", label: "Offline-First Local Persistence", detail: "Optimistic mutations with deterministic background sync", badge: "LOCAL-FIRST" },
        { code: "03", label: "Automated Store Release Pipeline", detail: "Fastlane & EAS automated TestFlight / Play Console builds", badge: "CI/CD" },
      ],
    },
    kpis: [
      { value: "99.9%+", label: "Crash-free sessions", context: "Strict native profiling and automated device matrix testing." },
      { value: "1 Codebase", label: "Shared business logic", context: "Type-safe API contracts across web, iOS, and Android." },
      { value: "Offline", label: "Resilient field usage", context: "Built for low-connectivity clinics, warehouses, and showrooms." },
    ],
    capabilities: [
      { code: "01", title: "Cross-Platform React Native / Expo", description: "Native-grade animations, shared TypeScript domain logic, and rapid iteration." },
      { code: "02", title: "Native iOS & Android Modules", description: "Camera, AR/LiDAR, Bluetooth, and hardware-accelerated integrations." },
      { code: "03", title: "Offline-First Sync Engines", description: "Local SQLite caching with conflict resolution for unreliable networks." },
      { code: "04", title: "AI-Powered Mobile Experiences", description: "Voice intake, on-device vision capture, and streaming AI chat interfaces." },
      { code: "05", title: "Push Notifications & Deep Linking", description: "Transactional reminders, appointment alerts, and universal links." },
      { code: "06", title: "App Store & Enterprise MDM", description: "End-to-end compliance for Apple App Store, Google Play, and private MDM." },
    ],
    workflowSteps: [
      { step: "01", title: "UX Flows & Device Architecture", detail: "Map offline states, permissions, biometric auth, and API sync contracts." },
      { step: "02", title: "Interactive Build on Real Devices", detail: "Deliver TestFlight and internal Android builds from week two." },
      { step: "03", title: "Performance & Battery Profiling", detail: "Optimize frame rates, memory footprint, and background sync efficiency." },
      { step: "04", title: "Store Submission & Telemetry", detail: "Ship with Sentry crash monitoring, analytics, and OTA update governance." },
    ],
    deliverables: [
      "Signed iOS & Android production builds",
      "Automated CI/CD store deployment configuration",
      "Shared TypeScript API SDK & offline sync layer",
      "Crash monitoring and release observability setup",
    ],
    faqs: [
      { question: "Should we build native Swift/Kotlin or cross-platform React Native?", answer: "For 90% of enterprise apps, React Native with native modules delivers indistinguishable performance at roughly half the maintenance cost. We recommend pure native only for specialized graphics or OS-level tooling." },
      { question: "Can the mobile app integrate with our existing web backend?", answer: "Yes. We connect directly to your REST or GraphQL APIs and add an edge BFF layer when mobile payload optimization or offline sync is required." },
    ],
    relatedLinks: [
      { label: "Web Application Development", href: "/services/web-application-development", description: "Unified admin dashboards and customer web portals." },
      { label: "AI Visualizers & Product Discovery", href: "/ai-solutions/ai-visualizers-product-discovery", description: "Camera-driven room and product visualizers on mobile." },
      { label: "Healthcare Clinic Solutions", href: "/industries/dermatology-skincare-clinics", description: "Patient companion apps for clinical follow-ups." },
    ],
  },

  "seo-aeo-geo-website-development": {
    slug: "seo-aeo-geo-website-development",
    routePath: "/services/seo-aeo-geo-website-development",
    category: "Services",
    categoryHref: "/services",
    title: "SEO, AEO & GEO Website Development",
    seoTitle: "SEO, AEO & GEO Website Development",
    seoDescription:
      "Search-, Answer-, and Generative-Engine-Optimized websites engineered with semantic HTML, structured JSON-LD, and sub-second Core Web Vitals.",
    eyebrow: "Services · Search & AI Visibility",
    headline: "Websites engineered to rank in Google and be cited by AI engines.",
    subheadline:
      "Modern buyers discover vendors through Google Search, AI Overviews, ChatGPT, and Perplexity. We build lightning-fast Next.js websites with structured entity graphs, AEO question architecture, and 95+ Lighthouse scores.",
    preview: {
      title: "Organic & Generative Visibility Audit",
      endpoint: "crawl://seo-aeo-geo.navkriti.ai",
      metrics: [
        { label: "Lighthouse SEO", value: "100/100", status: "Zero crawl errors" },
        { label: "Schema Entities", value: "100%", status: "JSON-LD validated" },
        { label: "AI Citation Share", value: "+3.2x", status: "Perplexity & AIO" },
      ],
      rows: [
        { code: "01", label: "Structured Entity & FAQ JSON-LD", detail: "Organization, Service, Product, and FAQPage schemas", badge: "AEO / GEO" },
        { code: "02", label: "Static & Incremental Edge Rendering", detail: "Zero-JS-blocking HTML delivered directly to crawlers", badge: "SSR / ISR" },
        { code: "03", label: "Programmatic Sitemaps & Canonicals", detail: "Automated sitemap.xml, robots.txt, and OpenGraph cards", badge: "INDEX READY" },
      ],
    },
    kpis: [
      { value: "95–100", label: "Lighthouse across all metrics", context: "Performance, Accessibility, Best Practices, and SEO." },
      { value: "3x", label: "Faster indexation", context: "Clean semantic landmarks, sitemaps, and zero-hydration-bloat HTML." },
      { value: "AEO+GEO", label: "Built for AI answer engines", context: "Entity-rich copy and structured Q&A ready for LLM retrieval." },
    ],
    capabilities: [
      { code: "01", title: "Technical SEO Architecture", description: "Canonical governance, internal link graphs, XML sitemaps, and clean URL taxonomies." },
      { code: "02", title: "Answer Engine Optimization (AEO)", description: "Question-led content blocks and FAQPage JSON-LD structured for featured snippets." },
      { code: "03", title: "Generative Engine Optimization (GEO)", description: "Authoritative entity definitions, verifiable benchmarks, and machine-readable metadata." },
      { code: "04", title: "Core Web Vitals Engineering", description: "LCP < 2.0s, CLS < 0.05, optimized fonts, and responsive next/image pipelines." },
      { code: "05", title: "Programmatic Landing Pages", description: "Scalable, non-duplicative city, industry, and use-case pages backed by structured data." },
      { code: "06", title: "Conversion Rate Architecture", description: "High-intent consultation funnels, fast lead forms, and privacy-first analytics." },
    ],
    workflowSteps: [
      { step: "01", title: "Search & Entity Gap Audit", detail: "Map buyer intent queries across traditional search and LLM answer engines." },
      { step: "02", title: "Information Architecture & Schema Design", detail: "Structure route hierarchies, semantic headings, and JSON-LD entity graphs." },
      { step: "03", title: "Server-First Next.js Implementation", detail: "Build pixel-accurate pages with strict performance and accessibility budgets." },
      { step: "04", title: "Technical Verification & Launch", detail: "Validate structured data, Lighthouse scores, and Search Console indexing." },
    ],
    deliverables: [
      "Server-rendered Next.js marketing site with 95+ Lighthouse scores",
      "Validated JSON-LD schemas (Organization, Service, FAQ, Breadcrumb)",
      "Dynamic sitemap.ts, robots.ts, and OpenGraph image generation",
      "SEO/AEO/GEO editorial playbook for your marketing team",
    ],
    faqs: [
      { question: "What is the difference between SEO, AEO, and GEO?", answer: "SEO optimizes for classic search engine rankings; AEO (Answer Engine Optimization) structures direct Q&A for zero-click answer boxes; GEO (Generative Engine Optimization) ensures AI systems like ChatGPT, Gemini, and Perplexity accurately understand and cite your brand." },
      { question: "Will our marketing team be able to publish new pages easily?", answer: "Yes. We can pair the Next.js frontend with a headless CMS or structured MDX workflow so your team ships new articles and landing pages without developer bottlenecks." },
    ],
    relatedLinks: [
      { label: "Web Application Development", href: "/services/web-application-development", description: "Full-stack web platforms and customer portals." },
      { label: "Insights & Thought Leadership", href: "/insights", description: "Technical research on enterprise AI and digital architecture." },
      { label: "AI Consultation & Contact", href: "/contact", description: "Request a technical SEO/AEO/GEO audit of your current site." },
    ],
  },

  "custom-business-solutions": {
    slug: "custom-business-solutions",
    routePath: "/services/custom-business-solutions",
    category: "Services",
    categoryHref: "/services",
    title: "Custom Business Solutions",
    seoTitle: "Custom Business Software & Internal Platforms",
    seoDescription:
      "Bespoke ERPs, dealer portals, inventory platforms, and workflow systems engineered to fit your exact operating model.",
    eyebrow: "Services · Bespoke Operations Software",
    headline: "Software engineered around how your business actually operates.",
    subheadline:
      "Stop forcing critical operations into brittle spreadsheets or bloated off-the-shelf ERPs. We build custom internal platforms, dealer networks, and automated operational backbones.",
    preview: {
      title: "Operations Control Center",
      endpoint: "ops://erp-bridge.navkriti.ai",
      metrics: [
        { label: "Manual Entry Cut", value: "-74%", status: "Automated reconciliation" },
        { label: "Approval Velocity", value: "4.2x", status: "Role-based workflows" },
        { label: "Data Accuracy", value: "99.7%", status: "Schema-enforced" },
      ],
      rows: [
        { code: "01", label: "Multi-Branch Inventory & Batch Ledger", detail: "Real-time stock sync across warehouses and showrooms", badge: "LIVE SYNC" },
        { code: "02", label: "Automated Quote & Invoice Engine", detail: "Tiered B2B pricing, GST/tax rules, and PDF dispatch", badge: "FINOPS" },
        { code: "03", label: "Executive KPI & Margin Dashboard", detail: "Live drill-down by branch, SKU, and sales channel", badge: "ANALYTICS" },
      ],
    },
    kpis: [
      { value: "70%+", label: "Reduction in spreadsheet ops", context: "Single source of truth with validated workflows." },
      { value: "Zero", label: "Per-seat SaaS tax", context: "Own your platform without escalating vendor license fees." },
      { value: "100%", label: "Process fit", context: "Engineered directly around your pricing, approvals, and compliance rules." },
    ],
    capabilities: [
      { code: "01", title: "Custom ERP & Inventory Modules", description: "Batch tracking, multi-warehouse stock, procurement, and vendor management." },
      { code: "02", title: "B2B Dealer & Distributor Portals", description: "Self-serve ordering, live credit limits, dispatch tracking, and digital catalogs." },
      { code: "03", title: "Workflow & Approval Engines", description: "Multi-level sign-offs, SLA escalations, and immutable audit logs." },
      { code: "04", title: "Billing, Quoting & Finance Sync", description: "Automated proposals, tax compliance, and Tally/SAP/Zoho/ERP integrations." },
      { code: "05", title: "Executive Analytics & Reporting", description: "Real-time operational dashboards replacing weekly manual Excel rollups." },
      { code: "06", title: "AI-Augmented Operations", description: "Built-in document extraction, anomaly alerts, and natural-language reporting." },
    ],
    workflowSteps: [
      { step: "01", title: "Operational Shadowing & Blueprint", detail: "Shadow key operators to map real bottlenecks, exceptions, and edge cases." },
      { step: "02", title: "Core Ledger & Workflow MVP", detail: "Deploy the highest-impact module first so teams gain value within weeks." },
      { step: "03", title: "ERP & Third-Party Integration", detail: "Connect accounting, WhatsApp notifications, email, and barcode/warehouse tools." },
      { step: "04", title: "Team Onboarding & Scaling", detail: "Role-based training, phased branch rollout, and continuous enhancement." },
    ],
    deliverables: [
      "Custom web & mobile operational platform with full source ownership",
      "Bi-directional connectors to existing accounting/ERP systems",
      "Role-based permissions, audit trails, and automated backups",
      "Operator onboarding guides and admin documentation",
    ],
    faqs: [
      { question: "When does custom business software beat off-the-shelf SaaS?", answer: "When your team relies on workarounds across 5+ disconnected tools, pays steep per-seat fees, or has proprietary pricing/inventory logic that generic software cannot model cleanly." },
      { question: "Can we roll out a custom platform branch by branch?", answer: "Yes. We design modular rollouts with parallel data sync so you can validate performance in one branch or department before scaling company-wide." },
    ],
    relatedLinks: [
      { label: "Manufacturing & Distribution", href: "/industries/manufacturing-distribution", description: "Dealer portals and ERP automation for industrial operators." },
      { label: "Marble, Stone & Tiles", href: "/industries/marble-stone-tiles", description: "Slab inventory and B2B dealer quoting platforms." },
      { label: "Agentic AI & Workflow Automation", href: "/ai-solutions/agentic-ai-workflow-automation", description: "Layer autonomous agents over your business systems." },
    ],
  },
};
