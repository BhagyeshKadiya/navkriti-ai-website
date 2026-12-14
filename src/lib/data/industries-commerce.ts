import type { SolutionPageData } from "@/components/shared/SolutionPageTemplate";

export const COMMERCE_INDUSTRY_PAGES: Record<string, SolutionPageData> = {
  enterprises: {
    slug: "enterprises",
    routePath: "/industries/enterprises",
    category: "Industries",
    categoryHref: "/industries",
    title: "Enterprises",
    seoTitle: "Enterprise Custom Software, AI & Workflow Solutions",
    seoDescription:
      "Explore enterprise AI knowledge assistants, custom CRM, document workflows, departmental applications, approvals and operational automation by Navkriti AI.",
    eyebrow: "Industries · Enterprises",
    headline: "Practical Software, Knowledge Assistants and Automation for Enterprises",
    subheadline:
      "Larger organisations often contend with departmental silos, scattered SOP documents, multi-level approval chains and internal processes that outgrew spreadsheets years ago. We build focused software and well-governed AI tools around how your departments collaborate.",
    overviewParagraphs: [
      "Even when an enterprise runs core accounting or ERP systems, day-to-day coordination—vendor onboarding, internal policy lookup, RFQ preparation, field reporting and cross-department approvals—frequently falls back onto emails and spreadsheets.",
      "Navkriti AI works with operations heads, IT leaders and business unit managers to build clean departmental portals, role-permissioned RAG knowledge assistants, document processing workflows and supervised AI agents.",
    ],
    diagram: {
      title: "Enterprise Departmental Workflow",
      subtitle:
        "Connecting internal requests, approved knowledge, role permissions and audit logs.",
      highlights: [
        {
          label: "Role Permissions",
          detail: "Department and role-level access across documents, portals and approvals.",
        },
        {
          label: "Knowledge & Docs",
          detail: "Source-referenced SOP lookup and verified document extraction.",
        },
        {
          label: "Clear Governance",
          detail: "Human approval checkpoints and traceable operational history.",
        },
      ],
      stages: [
        {
          label: "Departmental Request, Document or Query",
          summary: "An employee submits an internal request, uploads vendor paperwork or searches policies.",
          tag: "INITIATE",
        },
        {
          label: "Permissioned Processing & AI Assistance",
          summary: "Retrieves authorised context, extracts structured fields or routes approvals.",
          tag: "WORKFLOW",
        },
        {
          label: "Manager Sign-Off & System Sync",
          summary: "Approvers review clear summaries and confirmed records sync with core systems.",
          tag: "GOVERNED",
        },
      ],
    },
    challenges: [
      "Employees struggling to find current policies, technical manuals and SOPs across sprawling shared folders.",
      "Cross-departmental approvals stalling in long email chains without clear ownership or status visibility.",
      "Back-office teams manually re-entering data from vendor documents, RFQs and compliance forms.",
      "Concern around shadow AI use when staff lack safe, permission-controlled internal tools.",
    ],
    capabilities: [
      {
        title: "Enterprise AI Knowledge Assistants",
        description: "Permission-aware RAG search across approved company manuals, HR policies and technical guides with source links.",
      },
      {
        title: "Departmental Web & Mobile Applications",
        description: "Focused internal portals replacing fragile operational spreadsheets across procurement, HR, sales or field teams.",
      },
      {
        title: "Document Workflows & Extraction",
        description: "Classify, summarise and extract structured fields from invoices, RFQs and forms with side-by-side human review.",
      },
      {
        title: "Multi-Level Approval & Task Automation",
        description: "Configurable sign-off workflows, escalations and clear audit histories.",
      },
      {
        title: "Custom Enterprise CRM & Partner Portals",
        description: "Manage institutional accounts, dealer networks, tender pipelines and service requests.",
      },
      {
        title: "Supervised AI Agents & Governance",
        description: "Task-bounded AI agents operating through controlled APIs with human approval gates.",
      },
    ],
    applicationsTitle: "Illustrative enterprise scenarios",
    applications: [
      {
        title: "Internal Policy & Technical SOP Copilot",
        detail: "Allow operations and field staff to look up documented procedures quickly with direct page references.",
      },
      {
        title: "Vendor & Procurement Intake Portal",
        detail: "Collect structured vendor details, extract document fields for review and route multi-stage approvals.",
      },
      {
        title: "Sales & RFQ Preparation Workspace",
        detail: "Help B2B teams organise client requirement documents and search approved product specifications.",
      },
    ],
    integrationNotes: [
      "Designed to complement—rather than disrupt—your existing core enterprise databases and identity roles.",
      "Every AI initiative includes practical evaluation scenarios, refusal boundaries and administrative oversight.",
    ],
    approachSteps: [
      {
        title: "Departmental Discovery & Security Review",
        detail: "Understand user roles, data sensitivity, existing systems and approval rules.",
      },
      {
        title: "Scoped Pilot or First Module Plan",
        detail: "Start with one well-defined workflow or department before expanding organisation-wide.",
      },
      {
        title: "Iterative Engineering & Validation",
        detail: "Build, connect APIs and test thoroughly with real departmental users.",
      },
      {
        title: "Rollout, Handover & Ongoing Support",
        detail: "Support multi-team adoption, documentation and continuous improvements.",
      },
    ],
    faqs: [
      {
        question: "Can we start with one department before rolling out across the enterprise?",
        answer: "Yes. Starting with one focused operational bottleneck—such as an SOP knowledge assistant or a procurement workflow—lets your team evaluate usability and governance practically before expanding.",
      },
      {
        question: "How do permissions work when different departments share a knowledge assistant?",
        answer: "Documents are tagged by role or department so the retrieval step filters out restricted files before an answer is ever generated.",
      },
    ],
    relatedLinks: [
      {
        label: "RAG & Business Knowledge Assistants",
        href: "/ai-solutions/rag-knowledge-assistants",
        description: "Explore source-referenced internal knowledge search.",
      },
      {
        label: "AI Evaluation & Governance",
        href: "/ai-solutions/ai-evaluation-governance",
        description: "Review how permissions, testing and oversight are handled.",
      },
      {
        label: "AI & Business Technology Consulting",
        href: "/ai-consulting",
        description: "Plan phased software and AI adoption across teams.",
      },
    ],
  },

  "marble-stone-tiles": {
    slug: "marble-stone-tiles",
    routePath: "/industries/marble-stone-tiles",
    category: "Industries",
    categoryHref: "/industries",
    title: "Marble, Stone & Tiles",
    seoTitle: "AI & Software Solutions for Marble and Stone",
    seoDescription:
      "Explore marble visualizers, visual similarity search, product catalogues, inventory management and custom software for stone businesses.",
    eyebrow: "Industries · Marble, Stone & Tiles",
    headline: "Software and Visual AI Built Around How Stone and Tile Businesses Work",
    subheadline:
      "Natural marble, granite, quartzite, quartz and tile businesses deal with unique visual inventory—every block, bundle and slab has its own veining, dimensions and finish. We build visualizers, visual search, digital catalogues and yard/dealer software tailored to your trade.",
    overviewParagraphs: [
      "Generic e-commerce and inventory tools treat products as identical boxes. In a stone yard or tile showroom, buyers care about how veining looks across a floor or feature wall, architects search using moodboard photos, and sales teams need to know exact slab dimensions and lot availability.",
      "Navkriti AI combines visual AI exploration tools with practical operational software—helping stone processors, showrooms, exporters and tile brands connect product discovery with real inventory and trade relationships.",
    ],
    oversightCallout: {
      heading: "Natural Material & Visualisation Note",
      body: "AI surface visualizers, bookmatch previews and visual similarity search are designed to assist product exploration and shortlisting. Because natural stone veining, slab dimensions and lighting vary, customers and architects should always verify physical samples or actual slabs before final selection.",
    },
    diagram: {
      title: "Stone Showroom, Yard & Trade Workflow",
      subtitle:
        "Connecting visual product exploration with slab catalogues, architect boards and dealer enquiries.",
      highlights: [
        {
          label: "Visual Exploration",
          detail: "Room visualizers, bookmatch concepts and photo-based stone search.",
        },
        {
          label: "Slab & Lot Clarity",
          detail: "Digital catalogues and inventory organised by block, bundle, finish and size.",
        },
        {
          label: "Trade & CRM Portals",
          detail: "Dedicated workflows for dealers, architects, designers and showroom sales.",
        },
      ],
      stages: [
        {
          label: "Buyer or Architect Explores Materials",
          summary: "Searches by reference photo, browses the digital catalogue or previews surfaces in a room scene.",
          tag: "DISCOVERY",
        },
        {
          label: "Shortlist, Area Notes & Sample Request",
          summary: "Selected slabs or tiles are saved to a project board and shared with your sales team.",
          tag: "SHORTLIST",
        },
        {
          label: "Inventory Check, Quotation & Follow-Up",
          summary: "Sales checks lot availability, prepares a quotation in CRM and coordinates physical viewing.",
          tag: "TRADE FLOW",
        },
      ],
    },
    challenges: [
      "Buyers and homeowners struggling to imagine how a vertical slab in the yard will look laid across a living room floor or kitchen counter.",
      "Architects sending inspiration images and waiting while staff manually search yard photos for matching veining or colour.",
      "Stock tracked on spreadsheets that cannot cleanly record block numbers, bundle slab counts, dimensions and showroom holds.",
      "Sales follow-ups with visiting architects, builders and regional dealers slipping through the cracks.",
    ],
    capabilities: [
      {
        title: "AI Surface & Room Visualizers",
        description: "Preview marble, stone, quartzite, quartz and tiles on floors, walls and countertops in sample scenes or uploaded room photos, always paired with physical sample or slab inspection.",
      },
      {
        title: "AI Visual Similarity Search (Stone Finder)",
        description: "Upload a moodboard or sample photograph to discover visually similar stones and tiles from your catalogue.",
      },
      {
        title: "Bookmatch Layout Exploration",
        description: "Explore mirrored slab veining concepts digitally for feature walls and statement floors.",
      },
      {
        title: "Slab, Lot & Yard Inventory Management",
        description: "Track blocks, bundles, slab dimensions, finishes, yard locations and temporary customer holds.",
      },
      {
        title: "Digital Catalogue, Dealer & Architect Portals",
        description: "Searchable online and showroom-tablet catalogues with project boards for architects and ordering views for dealers.",
      },
      {
        title: "Stone CRM & Product Knowledge Assistant",
        description: "Manage showroom visits, sample dispatches and quotations, alongside Q&A on stone care, sealing and applications.",
      },
    ],
    applicationsTitle: "Illustrative stone and tile business workflows",
    applications: [
      {
        title: "Showroom Tablet & QR Yard Discovery",
        detail: "Scan a bundle or tile board code in the showroom to view product details and explore application room previews.",
      },
      {
        title: "Architect Moodboard Matching",
        detail: "Allow interior designers to upload a reference image, filter by finish or tone, and request physical samples.",
      },
      {
        title: "Dealer & Export Enquiry Portal",
        detail: "Give registered dealers clean visibility into available collections and structured quotation requests.",
      },
    ],
    integrationNotes: [
      "Can start with a digital catalogue and AI visualizer on your website, or expand into full slab inventory and CRM software.",
      "Visual search and visualizers work best when paired with consistent, well-lit slab or tile photography.",
    ],
    approachSteps: [
      {
        title: "Understand Your Yard, Showroom & Buyers",
        detail: "Discuss whether you focus on natural blocks/slabs, calibrated tiles, retail walk-ins, architects or export dealers.",
      },
      {
        title: "Structure Catalogue & Photography Standards",
        detail: "Organise material categories, finishes, dimensions and practical photo guidelines.",
      },
      {
        title: "Build Visual, Catalogue or Inventory Modules",
        detail: "Develop the agreed combination of visualizer, visual search, portal and management tools.",
      },
      {
        title: "Showroom Onboarding & Ongoing Care",
        detail: "Help your sales team use the tools comfortably with buyers and architects.",
      },
    ],
    faqs: [
      {
        question: "Can AI visualizers show exact natural marble colours and veining scale?",
        answer: "Visualizers (and surface visualiser tools) provide a helpful conceptual preview for comparing tones and styles, but screen colours, room lighting and natural lot variations always differ from physical stone. Final confirmation should always be done using physical samples or slab inspection.",
      },
      {
        question: "Can we adopt slab inventory or CRM first and add AI visualizers later?",
        answer: "Yes. Organising your digital catalogue and slab inventory first actually makes adding visual similarity search and room visualizers even smoother.",
      },
    ],
    relatedLinks: [
      {
        label: "AI Visualizers",
        href: "/ai-solutions/ai-visualizers",
        description: "Explore how surface and room previews support buyers.",
      },
      {
        label: "AI Visual Similarity Search",
        href: "/ai-solutions/ai-visual-similarity-search",
        description: "Learn how reference-photo matching works across catalogues.",
      },
      {
        label: "How AI Supports Marble & Stone Companies (Guide)",
        href: "/insights/ai-visualizers-and-visual-search-for-marble-and-stone",
        description: "Read our in-depth guide for stone and tile business owners.",
      },
    ],
  },

  "architecture-interior-design": {
    slug: "architecture-interior-design",
    routePath: "/industries/architecture-interior-design",
    category: "Industries",
    categoryHref: "/industries",
    title: "Architecture & Interior Design",
    seoTitle: "Software & AI Solutions for Architecture & Interior Design",
    seoDescription:
      "Explore material library software, visual similarity search, surface visualizers, client selection portals and project tools for architecture and interior studios.",
    eyebrow: "Industries · Architecture & Interiors",
    headline: "Material Discovery, Client Boards and Studio Tools for Design Practices",
    subheadline:
      "Architecture and interior design studios coordinate hundreds of material selections, vendor catalogues, client sign-offs and site updates across active projects. We build studio workspaces and visual discovery tools tailored to your design process.",
    overviewParagraphs: [
      "Designers spend hours hunting through physical sample shelves, old project folders and scattered chat threads just to find a stone, tile, veneer or fixture specification—and tracking which revision a client actually approved.",
      "Navkriti AI develops organised digital material libraries, visual similarity search, early-stage surface visualizers and structured client selection portals that complement your studio's creative workflow.",
    ],
    diagram: {
      title: "Studio Material & Client Approval Flow",
      subtitle:
        "Organising material discovery, project boards and versioned client selections.",
      highlights: [
        {
          label: "Material Library",
          detail: "Searchable vendor catalogues, finishes and past project specifications.",
        },
        {
          label: "Visual Shortlisting",
          detail: "Match moodboard references and explore early surface combinations.",
        },
        {
          label: "Client Sign-Offs",
          detail: "Keep room-by-room selections, comments and approvals in one portal.",
        },
      ],
      stages: [
        {
          label: "Concept & Moodboard Exploration",
          summary: "Designers search studio or supplier catalogues by photo, material type and application.",
          tag: "CONCEPT",
        },
        {
          label: "Room-Wise Selection Board",
          summary: "Assemble shortlisted finishes, notes and indicative schedules for client review.",
          tag: "CURATION",
        },
        {
          label: "Client Feedback & Recorded Sign-Off",
          summary: "Clients review options in a clean portal, keeping revision history clear for procurement.",
          tag: "APPROVAL",
        },
      ],
    },
    challenges: [
      "Valuable vendor contacts, material specs and past project selections trapped in individual designers' folders.",
      "Client material approvals scattered across endless messaging threads, causing confusion during site execution.",
      "Waiting days to explore simple early-stage floor or wall finish alternatives during client discussions.",
    ],
    capabilities: [
      {
        title: "Searchable Studio Material & Vendor Library",
        description: "Centralise preferred stone, tile, wood, fabric and fixture specifications with vendor notes.",
      },
      {
        title: "Visual Reference & Moodboard Search",
        description: "Upload inspiration images to locate visually matching materials across indexed supplier catalogues.",
      },
      {
        title: "Early-Stage Surface Visualisation",
        description: "Explore conceptual floor, wall and surface combinations during early client alignment.",
      },
      {
        title: "Client Selection & Approval Portals",
        description: "Share room-by-room material boards where clients can review options and record clear approvals.",
      },
      {
        title: "Specification & Studio Knowledge Lookup",
        description: "Private RAG assistant to search studio standards, installation notes and vendor catalogues.",
      },
      {
        title: "Portfolio & Studio Websites",
        description: "Refined, fast-loading architecture and interior websites showcasing completed projects and design ethos.",
      },
    ],
    applicationsTitle: "Illustrative studio workflows",
    applications: [
      {
        title: "Centralised Material Specification Vault",
        detail: "Help junior and senior designers reuse trusted materials and vendor specifications across projects.",
      },
      {
        title: "Room-Wise Client Approval Workspace",
        detail: "Replace scattered message approvals with a clean, versioned selection board per room.",
      },
      {
        title: "Supplier-Studio Collaborative Portals",
        detail: "Connect material suppliers directly with specifying architects through project shortlist boards.",
      },
    ],
    integrationNotes: [
      "Complements—never replaces—your studio's CAD, BIM and hero 3D rendering workflows.",
      "Project boards and unpublished designs stay protected behind authenticated user permissions.",
    ],
    approachSteps: [
      {
        title: "Understand Your Studio's Design Stages",
        detail: "Map how your team moves from concept moodboards to client sign-off and site schedules.",
      },
      {
        title: "Structure Material & Project Views",
        detail: "Design calm, visual interfaces worthy of a design practice.",
      },
      {
        title: "Build Library, Search or Client Portal",
        detail: "Develop the modules that address your biggest studio coordination bottleneck.",
      },
      {
        title: "Team Adoption & Ongoing Care",
        detail: "Support designers during rollout and refine workflows based on project feedback.",
      },
    ],
    faqs: [
      {
        question: "Does an AI surface visualizer replace our 3D visualisation artists?",
        answer: "No. Detailed architectural 3D renders remain essential for final design sign-off. AI visualizers simply help explore quick material directions early before commissioning full renders.",
      },
      {
        question: "Are our studio's private project boards visible publicly?",
        answer: "No. Client portals and internal studio libraries are access-controlled so only invited team members and clients can view a project.",
      },
    ],
    relatedLinks: [
      {
        label: "Marble, Stone & Tiles Solutions",
        href: "/industries/marble-stone-tiles",
        description: "Connected stone catalogues, visualizers and architect portals.",
      },
      {
        label: "AI Visual Similarity Search",
        href: "/ai-solutions/ai-visual-similarity-search",
        description: "Match moodboard photos against material catalogues.",
      },
      {
        label: "Real Estate Industry Solutions",
        href: "/industries/real-estate",
        description: "Explore property showcase and buyer portal solutions.",
      },
    ],
  },

  "real-estate": {
    slug: "real-estate",
    routePath: "/industries/real-estate",
    category: "Industries",
    categoryHref: "/industries",
    title: "Real Estate",
    seoTitle: "Real Estate CRM & AI Software Solutions",
    seoDescription:
      "Explore custom real estate CRM systems, property platforms, lead management and AI-powered property discovery solutions.",
    eyebrow: "Industries · Real Estate",
    headline: "Custom Real Estate CRM, Property Portals and Lead Coordination",
    subheadline:
      "Property developers, brokerages and commercial real estate teams manage enquiries from multiple portals, channel partners, walk-ins and phone calls. We build custom real estate software and helpful AI tools around your sales and site-visit cycle.",
    overviewParagraphs: [
      "Real estate sales rarely close in a single phone call—buyers compare localities, unit configurations and floor plans, bring family members for repeat site visits, and enquire through brokers as well as direct campaigns.",
      "Navkriti AI develops tailored real estate websites, property catalogues, custom CRM systems, site-visit schedulers, channel-partner portals and conversational property discovery assistants.",
    ],
    diagram: {
      title: "Real Estate Enquiry to Site-Visit Flow",
      subtitle:
        "Organising buyer enquiries, channel-partner attributions, property shortlists and site visits.",
      highlights: [
        {
          label: "Property CRM",
          detail: "Track enquiries, preferred configurations, budgets and follow-up tasks.",
        },
        {
          label: "Site-Visit Coordination",
          detail: "Schedule visits, assign executives and log post-visit feedback.",
        },
        {
          label: "Partner & Buyer Portals",
          detail: "Share project brochures, unit availability and milestone updates cleanly.",
        },
      ],
      stages: [
        {
          label: "Buyer or Broker Enquiry",
          summary: "Enquiry arrives via project website, phone call, walk-in or registered channel partner.",
          tag: "LEAD CAPTURE",
        },
        {
          label: "Property Matching & Site-Visit Scheduling",
          summary: "Sales executive or discovery assistant shares relevant units and books a site visit.",
          tag: "DISCOVERY",
        },
        {
          label: "Visit Follow-Up & Booking Handover",
          summary: "Post-visit notes, unit holds and customer documents stay organised in one system.",
          tag: "FOLLOW-UP",
        },
      ],
    },
    challenges: [
      "Property leads scattered across campaign spreadsheets, broker messages and individual sales phones.",
      "Disputes or confusion over whether a lead came directly or through a channel partner.",
      "Sales executives missing timely follow-ups after weekend site visits.",
      "Static project websites where buyers struggle to filter available configurations, floor plans or localities.",
    ],
    capabilities: [
      {
        title: "Custom Real Estate CRM",
        description: "Lead capture, duplicate checking, executive assignment, follow-up queues and project-wise pipelines.",
      },
      {
        title: "Property Websites & Interactive Catalogues",
        description: "Showcase residential and commercial projects with clear floor plans, amenities, locality details and unit filters.",
      },
      {
        title: "Site-Visit Scheduling & Feedback Logs",
        description: "Coordinate site visits, cab/sales assignments and structured post-visit buyer notes.",
      },
      {
        title: "Channel Partner & Customer Portals",
        description: "Allow brokers to register leads transparently and access approved marketing kits, while buyers view booking updates.",
      },
      {
        title: "AI Property Discovery & Lead Assistant",
        description: "Help website visitors explore listings by locality, configuration and requirements, capturing structured enquiries for sales.",
      },
      {
        title: "Property & Leasing Management Tools",
        description: "Support commercial or rental operators with tenant records, lease renewals and maintenance tracking.",
      },
    ],
    applicationsTitle: "Illustrative real estate workflows",
    applications: [
      {
        title: "Multi-Project Developer Sales Desk",
        detail: "Manage enquiries, unit inventory statuses and site-visit teams across multiple ongoing developments.",
      },
      {
        title: "Broker & Channel Partner Portal",
        detail: "Provide time-stamped lead registration and up-to-date brochure downloads for partner networks.",
      },
      {
        title: "Guided Property Listing Discovery",
        detail: "Let prospective buyers describe what they are looking for in plain language and explore matching properties.",
      },
    ],
    integrationNotes: [
      "Connects cleanly with website landing pages, telephony callback logs and accounting/booking systems.",
      "AI assistants share only approved project specifications and route pricing negotiations directly to your sales team.",
    ],
    approachSteps: [
      {
        title: "Map Your Projects, Teams & Broker Rules",
        detail: "Understand how direct sales, pre-sales tele-callers and channel partners collaborate.",
      },
      {
        title: "Design Mobile-Ready Sales & Portal Views",
        detail: "Ensure site executives can update visit notes effortlessly from their phones.",
      },
      {
        title: "Develop CRM, Website or Discovery Modules",
        detail: "Build and test the agreed workflows around your real project inventory.",
      },
      {
        title: "Sales Onboarding & Support",
        detail: "Help your pre-sales and site teams adopt the platform smoothly.",
      },
    ],
    faqs: [
      {
        question: "How can real estate businesses organise leads from multiple sources?",
        answer: "By routing website forms, phone enquiries, walk-in registrations and broker submissions into one central real estate CRM that checks for duplicate phone numbers and creates dated follow-up tasks automatically.",
      },
      {
        question: "Can the CRM work smoothly on mobile phones during site visits?",
        answer: "Yes. We build mobile-responsive web apps and dedicated mobile apps so executives can check unit details and log visit feedback right on site.",
      },
    ],
    relatedLinks: [
      {
        label: "Custom CRM Development",
        href: "/services/custom-crm-development",
        description: "Explore how we tailor CRM systems around your sales process.",
      },
      {
        label: "Products & Solutions — Real Estate",
        href: "/products-solutions",
        description: "View customisable real estate CRM and portal blueprints.",
      },
      {
        label: "Architecture & Interior Design",
        href: "/industries/architecture-interior-design",
        description: "Material boards and visualisation tools for property interiors.",
      },
    ],
  },

  "ecommerce-retail": {
    slug: "ecommerce-retail",
    routePath: "/industries/ecommerce-retail",
    category: "Industries",
    categoryHref: "/industries",
    title: "E-commerce & Retail",
    seoTitle: "E-commerce Software, Mobile Apps & AI Solutions",
    seoDescription:
      "Custom storefronts, mobile shopping apps, visual product search, catalogue management, customer support assistants and order workflows for retail brands.",
    eyebrow: "Industries · E-commerce & Retail",
    headline: "Storefronts, Catalogue Discovery and Order Software for Retail Brands",
    subheadline:
      "Online and omnichannel retailers juggle growing product catalogues, mobile shoppers, stock sync across stores and warehouses, and repetitive customer enquiries. We build clean commerce software and helpful AI discovery tools.",
    overviewParagraphs: [
      "When shoppers cannot find what they want quickly on mobile—or have unanswered questions about sizing, materials or delivery—they leave. Meanwhile, back-office teams spend hours updating product listings and order statuses manually.",
      "Navkriti AI develops responsive e-commerce storefronts, mobile apps, catalogue management portals, visual similarity search and conversational shopping/support assistants grounded in your real inventory.",
    ],
    diagram: {
      title: "Connected Retail Discovery & Fulfilment",
      subtitle:
        "Supporting shopper discovery, order placement, inventory sync and post-order care.",
      highlights: [
        {
          label: "Storefronts & Apps",
          detail: "Clean mobile and desktop shopping across retail and wholesale.",
        },
        {
          label: "Visual & Guided Search",
          detail: "Help buyers search by reference photo or everyday product needs.",
        },
        {
          label: "Order & Stock Sync",
          detail: "Keep catalogue availability, fulfilment and support aligned.",
        },
      ],
      stages: [
        {
          label: "Browse, Search or Upload Reference Photo",
          summary: "Shoppers explore collections via category filters, visual search or guided Q&A.",
          tag: "DISCOVERY",
        },
        {
          label: "Checkout or Wholesale Order",
          summary: "Clear cart, payment or B2B bulk-order submission synced with inventory.",
          tag: "ORDER",
        },
        {
          label: "Fulfilment Updates & Customer Care",
          summary: "Dispatch tracking and policy-grounded customer support with human escalation.",
          tag: "SUPPORT",
        },
      ],
    },
    challenges: [
      "Basic keyword search failing when shoppers describe styles, occasions or upload inspiration photos.",
      "Product attributes and descriptions taking excessive manual effort to standardise across suppliers.",
      "Stock discrepancies between physical retail stores, warehouses and the online storefront.",
      "Support teams overwhelmed by routine order-status, sizing and return-policy questions.",
    ],
    capabilities: [
      {
        title: "Custom Web Storefronts & Mobile Apps",
        description: "Fast, accessible online stores and repeat-customer mobile shopping applications.",
      },
      {
        title: "AI Visual Product Search",
        description: "Let shoppers upload a photo to discover visually matching items from your catalogue.",
      },
      {
        title: "Conversational Shopping & Support Assistants",
        description: "Guide buyers using verified product specs and answer approved delivery or return questions.",
      },
      {
        title: "Catalogue & Attribute Management",
        description: "Organise variants, collections, supplier sheets and human-reviewed product descriptions.",
      },
      {
        title: "Inventory & Order Workflows",
        description: "Coordinate stock across locations, manage B2C/B2B orders and track fulfilment stages.",
      },
      {
        title: "SEO, AEO & GEO Product Structure",
        description: "Clean category architecture, semantic product pages and accurate structured metadata.",
      },
    ],
    applicationsTitle: "Illustrative retail and e-commerce workflows",
    applications: [
      {
        title: "Photo-to-Product Discovery for Home & Lifestyle",
        detail: "Help shoppers find matching furniture, decor, tiles or apparel from an inspiration picture.",
      },
      {
        title: "Omnichannel Store + Online Stock View",
        detail: "Keep showroom availability and online orders coordinated from one inventory view.",
      },
      {
        title: "Merchandising Catalogue Assistant",
        detail: "Turn messy supplier spreadsheets into clean, consistent draft product listings for team review.",
      },
    ],
    integrationNotes: [
      "Can integrate with existing commerce platforms, payment gateways and warehouse software or run as a tailored custom build.",
      "Recommendations and answers draw strictly from real catalogue data and live availability flags.",
    ],
    approachSteps: [
      {
        title: "Review Catalogue, Channels & Fulfilment",
        detail: "Understand your SKU structure, buyer journeys and back-office operations.",
      },
      {
        title: "Design Mobile-First Shopping & Admin UX",
        detail: "Create clear browsing, filtering, checkout and merchandising workflows.",
      },
      {
        title: "Build Storefront, Search or Support Modules",
        detail: "Implement and connect inventory, order and optional AI discovery features.",
      },
      {
        title: "Test & Support Ongoing Operations",
        detail: "Verify order and search accuracy across devices and support seasonal growth.",
      },
    ],
    faqs: [
      {
        question: "Can we add AI visual search or a shopping assistant to our existing online store?",
        answer: "In many cases, yes—if your existing store exposes product catalogue and stock data via APIs or structured feeds, we can integrate discovery and support modules cleanly.",
      },
      {
        question: "Does your e-commerce development support both B2C retail and B2B wholesale?",
        answer: "Yes. We build storefronts that handle direct retail purchases alongside logged-in trade pricing or bulk quotation workflows.",
      },
    ],
    relatedLinks: [
      {
        label: "Explore Commerce 360",
        href: "/commerce360",
        description:
          "Connected storefront website, branded app, AI catalogue, WhatsApp & retention suite.",
      },
      {
        label: "E-commerce Development Service",
        href: "/services/ecommerce-development",
        description: "Explore our custom storefront and B2B portal engineering.",
      },
      {
        label: "AI Commerce & Shopping Assistants",
        href: "/ai-solutions/ai-commerce-shopping-assistants",
        description: "Learn more about consultative catalogue assistants.",
      },
      {
        label: "AI Visual Similarity Search",
        href: "/ai-solutions/ai-visual-similarity-search",
        description: "Explore reference-image product matching.",
      },
    ],
  },

  "manufacturing-distribution": {
    slug: "manufacturing-distribution",
    routePath: "/industries/manufacturing-distribution",
    category: "Industries",
    categoryHref: "/industries",
    title: "Manufacturing & Distribution",
    seoTitle: "Software & AI Solutions for Manufacturing & Distribution",
    seoDescription:
      "Explore custom inventory systems, purchase order workflows, dealer portals, document processing, dashboards and automation for manufacturers and distributors.",
    eyebrow: "Industries · Manufacturing & Distribution",
    headline: "Streamlined Inventory, Dealer Portals and Document Workflows",
    subheadline:
      "Manufacturers, traders and distributors coordinate raw materials, finished batches, dealer networks, purchase orders and dispatch paperwork daily. We build practical operational software and document AI tools that reduce manual friction.",
    overviewParagraphs: [
      "Even well-run plants and distribution houses lose hours every day when dealers place orders in unstructured emails or PDFs, stock visibility lags across warehouses, and technical manuals sit locked inside paper binders.",
      "Navkriti AI develops custom dealer portals, batch/warehouse inventory systems, human-verified purchase order extraction, internal SOP knowledge assistants and clear management dashboards.",
    ],
    diagram: {
      title: "Order, Inventory & Dealer Coordination",
      subtitle:
        "Connecting dealer orders, document verification, warehouse stock and dispatch updates.",
      highlights: [
        {
          label: "Dealer Portals",
          detail: "Structured repeat ordering, catalogue access and dispatch status.",
        },
        {
          label: "Document Intake",
          detail: "Extract purchase order and invoice fields into human review screens.",
        },
        {
          label: "Stock & Dashboards",
          detail: "Clear batch, warehouse and order-pipeline visibility for managers.",
        },
      ],
      stages: [
        {
          label: "Dealer Portal Order or Uploaded PO",
          summary: "Distributors submit orders online, or uploaded PDFs are extracted into draft line items.",
          tag: "ORDER INTAKE",
        },
        {
          label: "Operator Check, Stock Allocation & Approval",
          summary: "Sales ops verify item codes, pricing tiers and warehouse stock availability.",
          tag: "ALLOCATION",
        },
        {
          label: "Dispatch Tracking & Management Summary",
          summary: "Dealers view dispatch progress while directors track operational dashboards.",
          tag: "DISPATCH",
        },
      ],
    },
    challenges: [
      "Sales coordinators re-typing long distributor purchase orders and RFQs from PDFs and spreadsheets.",
      "Dealers calling repeatedly to ask whether specific items are in stock or whether their order has been dispatched.",
      "Batch, grade or multi-warehouse stock details tracked across disconnected spreadsheets.",
      "Technicians and new operators struggling to locate procedures across thick equipment and quality manuals.",
    ],
    capabilities: [
      {
        title: "B2B Dealer & Distributor Portals",
        description: "Give authorised dealers a clean login to browse catalogues, place repeat orders and check dispatch progress.",
      },
      {
        title: "Inventory, Batch & Warehouse Management",
        description: "Track stock levels, batches, reservations, purchase orders and inter-warehouse transfers.",
      },
      {
        title: "Purchase Order & Document Processing",
        description: "Extract line items from uploaded PDFs or spreadsheets into side-by-side operator verification screens.",
      },
      {
        title: "Technical Manual & SOP Knowledge Assistant",
        description: "Source-referenced RAG search across maintenance guides, quality SOPs and product specifications.",
      },
      {
        title: "Operational Dashboards & Reporting",
        description: "Clear daily visibility over pending orders, stock movement and regional distributor enquiries.",
      },
      {
        title: "Accounting & Existing ERP Integration",
        description: "Connect portals and document intake cleanly with your existing accounting or ERP software.",
      },
    ],
    applicationsTitle: "Illustrative industrial and distribution workflows",
    applications: [
      {
        title: "Assisted Purchase Order Intake",
        detail: "Turn varied distributor PO attachments into structured, code-matched order drafts for one-screen confirmation.",
      },
      {
        title: "Self-Service Distributor Portal",
        detail: "Let regional dealers check product specs, place structured orders and download dispatch summaries.",
      },
      {
        title: "Plant & Quality SOP Lookup",
        detail: "Help supervisors and technicians search approved internal manuals with exact page references.",
      },
    ],
    integrationNotes: [
      "Designed to work alongside your existing statutory accounting or ERP records rather than forcing a disruptive replacement.",
      "All extracted order quantities, item codes and pricing rules go through deterministic checks and human confirmation.",
    ],
    approachSteps: [
      {
        title: "Walk Through Order, Warehouse & Dealer Flows",
        detail: "Understand your SKU rules, pricing tiers, document formats and existing software.",
      },
      {
        title: "Prioritise Highest-Friction Module",
        detail: "Start with a dealer portal, inventory tracker or PO intake workflow based on immediate usefulness.",
      },
      {
        title: "Build, Integrate & Test with Real Orders",
        detail: "Verify calculations, permissions and data sync against realistic day-to-day scenarios.",
      },
      {
        title: "Phased Rollout Across Staff & Dealers",
        detail: "Onboard internal teams and pilot dealers smoothly with ongoing support.",
      },
    ],
    faqs: [
      {
        question: "Do our dealers need technical training to use a distributor portal?",
        answer: "No. We keep dealer portals as simple as browsing a familiar product list and submitting quantities, working smoothly on both mobile phones and office computers.",
      },
      {
        question: "Can purchase order extraction handle unfamiliar distributor formats?",
        answer: "Yes—extracted fields appear right next to the original PDF so your coordinator can verify or adjust any line item quickly before confirming the order.",
      },
    ],
    relatedLinks: [
      {
        label: "Intelligent Document Processing",
        href: "/ai-solutions/intelligent-document-processing",
        description: "See how invoices, POs and forms are extracted and verified.",
      },
      {
        label: "ERP & Business Management Solutions",
        href: "/services/erp-business-management-solutions",
        description: "Explore custom inventory, procurement and operational software.",
      },
      {
        label: "API & System Integration",
        href: "/services/api-system-integration",
        description: "Connect portals and workflows with existing business software.",
      },
    ],
  },

  "other-businesses-custom-solutions": {
    slug: "other-businesses-custom-solutions",
    routePath: "/industries/other-businesses-custom-solutions",
    category: "Industries",
    categoryHref: "/industries",
    title: "Other Businesses & Custom Solutions",
    seoTitle: "Custom Software & AI Solutions for Specialised Businesses",
    seoDescription:
      "Have a business model outside standard industry categories? Navkriti AI consults with you to design custom software, automation and AI around your operations.",
    eyebrow: "Industries · Bespoke Business Solutions",
    headline: "Custom Software and AI for Specialised Business Operations",
    subheadline:
      "Many successful businesses run specialised service, trading, professional, educational or operational models that never appear in standard software templates. Because we start by listening, we build around your actual workflow.",
    overviewParagraphs: [
      "Whether you run a professional services firm, an equipment rental operation, an educational institute, a logistics desk or a niche trading company, the core software questions are remarkably practical: how enquiries arrive, how work is tracked, who approves what, and where teams lose time.",
      "Navkriti AI follows the same consultancy-led process for every industry—first learning your terminology and operational bottlenecks, then designing clean custom software, web/mobile portals, CRM systems or AI capabilities tailored to your business.",
    ],
    diagram: {
      title: "Consultancy-Led Custom Solution Flow",
      subtitle:
        "Adapting software, automation and AI to your business model.",
      highlights: [
        {
          label: "Industry Agnostic",
          detail: "We learn your terminology, rules and exceptions before designing.",
        },
        {
          label: "Right-Sized Scope",
          detail: "Start with a focused portal, CRM or workflow and grow sensibly.",
        },
        {
          label: "AI Where Relevant",
          detail: "Add search, document or agent features only where they genuinely help.",
        },
      ],
      stages: [
        {
          label: "Explain How Your Business Operates",
          summary: "Share your current process, spreadsheets, pain points and goals.",
          tag: "CONSULTATION",
        },
        {
          label: "Map Practical Software & AI Options",
          summary: "Outline clean user roles, screens, integrations and optional AI helpers.",
          tag: "BLUEPRINT",
        },
        {
          label: "Build, Test & Support Long Term",
          summary: "Deliver working software iteratively and support your team as you grow.",
          tag: "DELIVERY",
        },
      ],
    },
    challenges: [
      "Being told by off-the-shelf software vendors that you must change your business model to fit their fixed menus.",
      "Relying on fragile spreadsheets and chat groups because no industry-specific software exists for your niche.",
      "Wanting an approachable consulting partner to explore ideas without jargon or pressure.",
    ],
    capabilities: [
      {
        title: "Tailored Operational Web & Mobile Apps",
        description: "Custom portals, booking systems, field apps and management consoles shaped around your rules.",
      },
      {
        title: "Bespoke CRM & Client Portals",
        description: "Track enquiries, proposals, recurring service schedules and client documents cleanly.",
      },
      {
        title: "Workflow & Approval Automation",
        description: "Replace manual status chasing with structured task queues, reminders and approvals.",
      },
      {
        title: "Document & Knowledge Assistants",
        description: "Help staff extract document fields or search internal reference files with source links.",
      },
      {
        title: "Website & Search Optimisation",
        description: "Communicate your specialised services clearly online for domestic and international clients.",
      },
      {
        title: "Integration & Modernisation",
        description: "Connect existing tools or upgrade older internal systems step by step.",
      },
    ],
    applicationsTitle: "Examples of specialised business needs we explore",
    applications: [
      {
        title: "Professional & B2B Service Firms",
        detail: "Client onboarding portals, document checklists, project tracking and internal knowledge search.",
      },
      {
        title: "Specialised Trading, Rental & Service Ops",
        detail: "Asset scheduling, custom quotation rules, field visit logs and partner portals.",
      },
      {
        title: "New Digital Product or Platform Ideas",
        detail: "Consultancy, scoping and custom development for founders validating a domain-specific application.",
      },
    ],
    integrationNotes: [
      "You do not need a written specification document to start—a straightforward conversation about how your business runs is enough.",
      "Works with small businesses, growing mid-sized firms and established enterprises across India and international markets.",
    ],
    approachSteps: [
      {
        title: "Discovery Conversation",
        detail: "Talk through your business model and what is slowing your team down today.",
      },
      {
        title: "Plain-English Solution Proposal",
        detail: "Review proposed workflows, user roles and sensible stage-one scope.",
      },
      {
        title: "Iterative Design & Development",
        detail: "See working screens early and shape refinements with real user feedback.",
      },
      {
        title: "Launch, Training & Ongoing Care",
        detail: "Deploy smoothly and continue improving the software alongside your business.",
      },
    ],
    faqs: [
      {
        question: "Does Navkriti AI work with small businesses as well as enterprises?",
        answer: "Yes. We work with clinic owners, showroom proprietors, studios and growing small or mid-sized businesses as well as larger enterprise teams—sizing the software scope appropriately for each organisation.",
      },
      {
        question: "How do we get started if we only have a rough business challenge in mind?",
        answer: "Simply call us on +91 92135 60608 or visit our Contact page to describe the challenge. Our role is to help translate operational problems into practical software options.",
      },
    ],
    relatedLinks: [
      {
        label: "AI & Business Technology Consulting",
        href: "/ai-consulting",
        description: "Explore how we consult with businesses before building.",
      },
      {
        label: "Custom Software Development",
        href: "/services/custom-software-development",
        description: "Learn about our custom software engineering services.",
      },
      {
        label: "Contact Navkriti AI",
        href: "/contact",
        description: "Tell us about your business and requirements.",
      },
    ],
  },
};
