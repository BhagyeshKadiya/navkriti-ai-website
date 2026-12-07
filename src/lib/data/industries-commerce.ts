import type { SolutionPageData } from "@/components/shared/SolutionPageTemplate";

export const COMMERCE_INDUSTRY_PAGES: Record<string, SolutionPageData> = {
  "marble-stone-tiles": {
    slug: "marble-stone-tiles",
    routePath: "/industries/marble-stone-tiles",
    category: "Industries",
    categoryHref: "/industries",
    title: "Marble, Stone & Tiles",
    seoTitle: "AI Visualizer & B2B Platforms for Marble, Stone & Tiles",
    seoDescription:
      "AI room and slab visualizers, batch-level inventory portals, and automated B2B dealer quoting for marble, granite, quartz, and tile brands.",
    eyebrow: "Industries · Marble, Stone & Tiles",
    headline: "Transform Your Marble and Tile Business with AI & Intelligent Software.",
    subheadline:
      "Empower architects, homeowners, and B2B dealers to preview exact marble slabs, bookmatched veining, and tile layouts in real rooms while syncing live lot inventory and automated quotes.",
    preview: {
      title: "Stone & Tile Visualizer + Inventory Hub",
      endpoint: "stone://visualizer-erp.navkriti.ai",
      metrics: [
        { label: "Quote-to-Order", value: "3.1x", status: "Faster closure" },
        { label: "Sample Waste", value: "-58%", status: "Digital shortlisting" },
        { label: "Slabs Indexed", value: "14.2K", status: "Lot & veining matched" },
      ],
      rows: [
        { code: "01", label: "Real-Time Room & Bookmatch Visualizer", detail: "Preview Italian marble, quartz & tiles on floors and walls", badge: "VISION AI" },
        { code: "02", label: "Live Lot & Bundle Inventory Ledger", detail: "Track exact sq. ft., thickness, finish, and warehouse yard", badge: "ERP SYNC" },
        { code: "03", label: "Automated Dealer & Architect Quotes", detail: "Instant area + wastage calculator and branded PDF dispatch", badge: "B2B PORTAL" },
      ],
    },
    kpis: [
      { value: "3.1x", label: "Faster quote-to-order cycle", context: "Architects and buyers finalize selections in one showroom visit." },
      { value: "-58%", label: "Reduction in sample dispatch cost", context: "Ship physical cuts only for pre-visualized finalists." },
      { value: "100%", label: "Live lot accuracy", context: "Visualized slabs map directly to real yard inventory." },
    ],
    capabilities: [
      { code: "01", title: "Photorealistic Room & Slab Visualizer", description: "Apply real slab photography with accurate scale, grout lines, and bookmatching." },
      { code: "02", title: "Visual Veining & Color Search", description: "Upload an architect's moodboard photo to instantly find matching in-stock lots." },
      { code: "03", title: "Yard & Bundle Inventory Portal", description: "Barcode/QR slab tracking with live sq. ft. availability across yards and factories." },
      { code: "04", title: "B2B Dealer & Exporter Portal", description: "Container load calculators, tiered dealer pricing, and export documentation." },
      { code: "05", title: "Showroom iPad & QR Kiosk Mode", description: "Scan any physical slab QR code in your yard to view it rendered in a luxury room." },
      { code: "06", title: "WhatsApp & CRM Quote Dispatch", description: "Share rendered room visuals and itemized quotes directly to buyer WhatsApp." },
    ],
    workflowSteps: [
      { step: "01", title: "Catalog & Yard Digitization Setup", detail: "Standardize slab photography, lot dimensions, and finish taxonomy." },
      { step: "02", title: "AI Visualizer & Search Deployment", detail: "Launch web and showroom visualizer tuned for natural stone reflections and scale." },
      { step: "03", title: "Dealer Portal & Quoting Sync", detail: "Connect live inventory and pricing rules to automated BOQ generation." },
      { step: "04", title: "Showroom & Export Team Rollout", detail: "Train sales teams and track SKU-level visualization-to-order conversion." },
    ],
    deliverables: [
      "Browser-based AI room, wall, and countertop visualizer",
      "Visual similarity search indexed to your live slab catalog",
      "B2B dealer & architect quoting portal with wastage math",
      "Showroom QR-to-visualizer workflow and CRM lead sync",
    ],
    faqs: [
      { question: "Can the visualizer handle natural marble variations and bookmatching?", answer: "Yes. Unlike generic tile apps, our pipeline supports individual lot photography, vein alignment, and 2-way or 4-way bookmatch previews." },
      { question: "Does it integrate with our existing stone inventory or Tally/ERP?", answer: "Yes. We build real-time or scheduled sync adapters so sold-out lots automatically disappear from quoting while remaining archived for reference." },
    ],
    relatedLinks: [
      { label: "AI Visualizers & Product Discovery", href: "/ai-solutions/ai-visualizers-product-discovery", description: "Deep dive into our visual intelligence architecture." },
      { label: "Architecture & Interior Design", href: "/industries/architecture-interior-design", description: "Collaborative specification workspaces for studios." },
      { label: "Custom Business Solutions", href: "/services/custom-business-solutions", description: "Bespoke yard ERP and B2B dealer networks." },
    ],
  },

  "architecture-interior-design": {
    slug: "architecture-interior-design",
    routePath: "/industries/architecture-interior-design",
    category: "Industries",
    categoryHref: "/industries",
    title: "Architecture & Interior Design",
    seoTitle: "AI Visualizers & Studio Platforms for Architecture & Interior Design",
    seoDescription:
      "Concept-to-BOQ AI visualizers, searchable material libraries, and client approval portals for architecture and interior design studios.",
    eyebrow: "Industries · Architecture & Interiors",
    headline: "Accelerate concept approvals from weeks to a single client review.",
    subheadline:
      "Equip design studios with rapid AI spatial visualization, intelligent material & vendor libraries, and structured client approval portals linked directly to Bills of Quantities.",
    preview: {
      title: "Design Studio Specification Workspace",
      endpoint: "studio://spec-boq.navkriti.ai",
      metrics: [
        { label: "Concept Approval", value: "3.5x", status: "Faster sign-off" },
        { label: "Spec Lookup", value: "4 sec", status: "RAG material library" },
        { label: "Revision Cycles", value: "-48%", status: "Live finish swaps" },
      ],
      rows: [
        { code: "01", label: "Interactive Finish & Lighting Explorer", detail: "Swap veneers, stone, fabrics & lighting in live meetings", badge: "VISUALIZER" },
        { code: "02", label: "Private Material & Vendor RAG Index", detail: "Search specs, lead times, and past project pricing instantly", badge: "KNOWLEDGE" },
        { code: "03", label: "Client Approval & BOQ Sync Portal", detail: "Versioned sign-offs tied directly to procurement line items", badge: "WORKFLOW" },
      ],
    },
    kpis: [
      { value: "3.5x", label: "Faster client sign-off", context: "Iterate material palettes live instead of waiting days for re-renders." },
      { value: "-48%", label: "Fewer unpaid revision loops", context: "Clear versioned approvals locked to budget estimates." },
      { value: "100%", label: "Institutional design memory", context: "Every past vendor rate and detail spec searchable in seconds." },
    ],
    capabilities: [
      { code: "01", title: "AI Spatial & Material Visualizer", description: "Generate rapid material and lighting variations from sketches, 3D clay renders, or site photos." },
      { code: "02", title: "Intelligent Material & Vendor Library", description: "Multimodal search across past project specs, vendor catalogs, and rate cards." },
      { code: "03", title: "Automated BOQ & Cost Estimation", description: "Link selected finishes and fixtures directly to live client budget worksheets." },
      { code: "04", title: "Client Review & Sign-Off Portal", description: "Centralize comments, approvals, and revision history outside scattered WhatsApp threads." },
      { code: "05", title: "Drawing & Spec Knowledge Copilot", description: "Query building codes, studio CAD standards, and vendor installation guides." },
      { code: "06", title: "Portfolio & Authority Web Platform", description: "Editorial-grade studio websites engineered for high-net-worth and commercial leads." },
    ],
    workflowSteps: [
      { step: "01", title: "Studio Workflow & Library Audit", detail: "Map your current rendering, BOQ, and client sign-off bottlenecks." },
      { step: "02", title: "Visualizer & Material Index Setup", detail: "Ingest your preferred vendor catalogs and tune rendering fidelity." },
      { step: "03", title: "Client Portal & BOQ Integration", detail: "Deploy branded approval rooms with automated spec export." },
      { step: "04", title: "Designer Onboarding & Iteration", detail: "Embed smoothly alongside AutoCAD, Revit, SketchUp, and Blender." },
    ],
    deliverables: [
      "Studio AI visualization & finish-swap workspace",
      "Searchable material, vendor, and rate-card RAG library",
      "Client approval portal with versioned BOQ exports",
      "Private cloud deployment protecting unreleased project IP",
    ],
    faqs: [
      { question: "Does our studio's unpublished architectural IP stay private?", answer: "Yes. Every sketch, render, and vendor rate card stays inside your isolated workspace with zero external model training." },
      { question: "Can it complement our existing 3D rendering team?", answer: "Absolutely. Studios use our AI visualizer for rapid early-stage alignment and finish iterations, letting 3D artists focus on hero final renders." },
    ],
    relatedLinks: [
      { label: "Marble, Stone & Tiles Solution", href: "/industries/marble-stone-tiles", description: "Connected supplier visualizers and slab catalogs." },
      { label: "AI Visualizers & Product Discovery", href: "/ai-solutions/ai-visualizers-product-discovery", description: "Explore our real-time visual intelligence stack." },
      { label: "AI Consultation & Contact", href: "/contact", description: "Discuss a custom workspace for your design studio." },
    ],
  },

  "ecommerce-retail": {
    slug: "ecommerce-retail",
    routePath: "/industries/ecommerce-retail",
    category: "Industries",
    categoryHref: "/industries",
    title: "E-commerce & Retail",
    seoTitle: "AI Product Discovery & Commerce Engineering for E-commerce & Retail",
    seoDescription:
      "Semantic product search, conversational shopping copilots, AI visualizers, and high-speed headless storefronts for retail brands.",
    eyebrow: "Industries · E-commerce & Retail",
    headline: "Turn high-SKU catalogs into effortless, high-converting discovery.",
    subheadline:
      "Replace brittle keyword search with multimodal product discovery, AI shopping assistants that know live inventory, and sub-second Next.js storefronts built for conversion.",
    preview: {
      title: "Commerce Discovery & Conversion Engine",
      endpoint: "commerce://discovery.navkriti.ai",
      metrics: [
        { label: "Search Conversion", value: "+37%", status: "Semantic + Visual" },
        { label: "Zero-Result Queries", value: "-82%", status: "Intent-aware ranking" },
        { label: "Support Deflection", value: "64%", status: "Order & sizing AI" },
      ],
      rows: [
        { code: "01", label: "Natural-Language & Visual Search", detail: "Understands style, occasion, compatibility, and budget", badge: "DISCOVERY" },
        { code: "02", label: "Inventory-Aware Shopping Copilot", detail: "Compares SKUs, checks live stock, and builds carts", badge: "CONVERSION" },
        { code: "03", label: "Automated Post-Purchase Support Agent", detail: "Handles WISMO, exchanges, and policy-verified returns", badge: "AGENTIC" },
      ],
    },
    kpis: [
      { value: "+37%", label: "Lift in search-to-cart rate", context: "Shoppers find exact matches using natural language or photos." },
      { value: "64%", label: "Automated support resolution", context: "Instant, policy-compliant order tracking and return handling." },
      { value: "< 1.2s", label: "Storefront LCP", context: "Server-rendered Next.js storefronts engineered for mobile speed." },
    ],
    capabilities: [
      { code: "01", title: "Semantic & Visual Catalog Search", description: "Rank products by intent, visual similarity, margin, and real-time stock." },
      { code: "02", title: "Conversational Shopping Assistant", description: "Guided product comparison, compatibility checks, and bundle recommendations." },
      { code: "03", title: "Automated Catalog Enrichment", description: "Standardize messy supplier attributes, SEO copy, and taxonomy tags at scale." },
      { code: "04", title: "Post-Purchase Support Agents", description: "Integrated with Shopify, Medusa, or custom OMS for instant ticket resolution." },
      { code: "05", title: "High-Speed Headless Storefronts", description: "Next.js commerce frontends with SEO/AEO/GEO structured Product JSON-LD." },
      { code: "06", title: "Demand & Merchandising Signals", description: "Surface unmet shopper queries and zero-inventory demand hotspots." },
    ],
    workflowSteps: [
      { step: "01", title: "Catalog & Funnel Telemetry Audit", detail: "Analyze search drop-offs, zero-result queries, and support ticket volume." },
      { step: "02", title: "Multimodal Index & Ranking Setup", detail: "Sync product feed, attributes, and stock levels into hybrid vector search." },
      { step: "03", title: "A/B Tested Storefront Integration", detail: "Roll out discovery and copilot features behind controlled conversion experiments." },
      { step: "04", title: "Merchandising Optimization", detail: "Continuously tune relevance weights, margins, and seasonal campaigns." },
    ],
    deliverables: [
      "Hybrid semantic + visual product search API & UI",
      "Inventory-grounded shopping & post-purchase AI agent",
      "Automated catalog enrichment pipeline",
      "A/B conversion telemetry and merchandising dashboard",
    ],
    faqs: [
      { question: "Does this work with Shopify, WooCommerce, Magento, or custom stacks?", answer: "Yes. Our discovery engine and support agents connect via clean APIs and webhooks to Shopify Plus, WooCommerce, Medusa, and bespoke commerce backends." },
      { question: "Will the AI assistant ever recommend out-of-stock products?", answer: "No. Retrieval filters directly against live inventory and regional warehouse availability before rendering recommendations." },
    ],
    relatedLinks: [
      { label: "AI Visualizers & Product Discovery", href: "/ai-solutions/ai-visualizers-product-discovery", description: "Visual try-on and room previews for commerce." },
      { label: "SEO, AEO & GEO Website Development", href: "/services/seo-aeo-geo-website-development", description: "Organic product visibility across Google and AI engines." },
      { label: "Web Application Development", href: "/services/web-application-development", description: "High-speed Next.js headless storefronts." },
    ],
  },

  "manufacturing-distribution": {
    slug: "manufacturing-distribution",
    routePath: "/industries/manufacturing-distribution",
    category: "Industries",
    categoryHref: "/industries",
    title: "Manufacturing & Distribution",
    seoTitle: "AI & Automation Platforms for Manufacturing & Distribution",
    seoDescription:
      "Automated PO processing, B2B distributor portals, technical manual RAG copilots, and ERP workflow automation for industrial enterprises.",
    eyebrow: "Industries · Manufacturing & Distribution",
    headline: "Eliminate operational friction from factory floor to distributor network.",
    subheadline:
      "Automate unstructured purchase orders, give technicians instant citation-backed access to equipment manuals, and modernize B2B distributor ordering without ripping out your core ERP.",
    preview: {
      title: "Industrial Ops & Dealer Automation",
      endpoint: "mfg://erp-agent.navkriti.ai",
      metrics: [
        { label: "PO Entry Speed", value: "9.4x", status: "Auto-parsed to ERP" },
        { label: "Order Error Rate", value: "-86%", status: "SKU & price verified" },
        { label: "Tech Lookup Time", value: "12 sec", status: "Manuals RAG" },
      ],
      rows: [
        { code: "01", label: "Inbound PO & RFQ Extraction Agent", detail: "Parses PDF/email/WhatsApp orders into ERP sales orders", badge: "AGENTIC ERP" },
        { code: "02", label: "Technician & Maintenance RAG Copilot", detail: "Instant troubleshooting across OEM manuals & SOPs", badge: "FLOOR AI" },
        { code: "03", label: "B2B Distributor Self-Serve Portal", detail: "Live dispatch status, credit ledger, and repeat ordering", badge: "B2B PORTAL" },
      ],
    },
    kpis: [
      { value: "9x", label: "Faster PO-to-ERP processing", context: "Eliminates manual re-keying of distributor emails and PDFs." },
      { value: "-86%", label: "Drop in order entry errors", context: "Automated SKU, MOQ, and tiered-pricing validation." },
      { value: "Zero", label: "ERP rip-and-replace", context: "Layers cleanly over SAP, Tally, Oracle, or custom ERPs." },
    ],
    capabilities: [
      { code: "01", title: "Automated PO & RFQ Processing", description: "Extract line items from messy PDFs, Excel sheets, and emails directly into ERP drafts." },
      { code: "02", title: "Maintenance & SOP Knowledge Copilot", description: "Citation-backed troubleshooting across thousands of machine manuals and safety SOPs." },
      { code: "03", title: "B2B Distributor & Dealer Portals", description: "Self-serve ordering, live shipment tracking, credit limits, and invoice downloads." },
      { code: "04", title: "Quality & Compliance Documentation", description: "Automated COA/COC extraction, batch traceability, and audit-ready reporting." },
      { code: "05", title: "Inventory & Demand Forecasting", description: "Surface reorder alerts, slow-moving stock, and regional distributor demand shifts." },
      { code: "06", title: "WhatsApp & Field Sales Enablement", description: "Let field reps check stock, pricing, and dispatch status in seconds on mobile." },
    ],
    workflowSteps: [
      { step: "01", title: "ERP & Order-Flow Mapping", detail: "Audit inbound order channels, approval rules, and ERP integration endpoints." },
      { step: "02", title: "Shadow-Mode PO Agent Pilot", detail: "Benchmark extraction accuracy on 200+ real historical purchase orders." },
      { step: "03", title: "Portal & Floor Copilot Rollout", detail: "Launch distributor self-service and plant knowledge retrieval." },
      { step: "04", title: "Plant & Network Expansion", detail: "Scale across SKUs, warehouses, and regional distributor tiers." },
    ],
    deliverables: [
      "Automated PO/RFQ extraction & ERP staging pipeline",
      "B2B distributor ordering & dispatch visibility portal",
      "Private RAG assistant for technical manuals and SOPs",
      "Audit-logged approval queues and ERP integration adapters",
    ],
    faqs: [
      { question: "Can this integrate with our existing SAP, Tally, or legacy ERP?", answer: "Yes. We build decoupled adapter services using official APIs, staging tables, or secure file connectors so your core ERP stays stable and untouched." },
      { question: "How do you handle distributors who still send orders via WhatsApp or scanned PDFs?", answer: "Our ingestion agents normalize WhatsApp messages, photos, PDFs, and spreadsheets into structured, validated order drafts—and flag any ambiguous SKU for 1-click human confirmation." },
    ],
    relatedLinks: [
      { label: "Agentic AI & Workflow Automation", href: "/ai-solutions/agentic-ai-workflow-automation", description: "Multi-step ERP and order automation architecture." },
      { label: "Custom Business Solutions", href: "/services/custom-business-solutions", description: "Bespoke B2B portals and inventory platforms." },
      { label: "AI Readiness Assessment", href: "/ai-consulting/ai-readiness-assessment", description: "Audit your highest-ROI industrial automation candidates." },
    ],
  },
};
