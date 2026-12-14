import type { SolutionPageData } from "@/components/shared/SolutionPageTemplate";

export const SERVICES_CORE_PAGES: Record<string, SolutionPageData> = {
  "custom-software-development": {
    slug: "custom-software-development",
    routePath: "/services/custom-software-development",
    category: "Services",
    categoryHref: "/services",
    title: "Custom Software Development",
    seoTitle: "Custom Software Development Company",
    seoDescription:
      "Navkriti AI develops custom business software around your workflows, team responsibilities and operational requirements across India and international markets.",
    eyebrow: "Services · Custom Software",
    headline: "Custom Software Built Around the Way Your Business Works",
    subheadline:
      "Off-the-shelf software often forces teams to change how they work or juggle Excel spreadsheets on the side. We start by understanding your operations and build software shaped around your actual processes.",
    overviewParagraphs: [
      "Every growing organisation develops its own way of quoting customers, coordinating teams, tracking stock or managing service delivery. When generic software does not match those steps, staff spend hours copying information between files and chasing updates manually.",
      "At Navkriti AI, we consult with business owners, operations managers and department leads before designing anything. Together we map what your team needs day to day, keep the interface straightforward, and introduce automation or AI only where it genuinely simplifies work.",
    ],
    diagram: {
      title: "Custom Business Application Flow",
      subtitle:
        "How tailored software brings scattered spreadsheets, approvals and team updates into one clear workflow.",
      highlights: [
        {
          label: "Role-Based Views",
          detail: "Staff, managers and partners each see clear screens suited to their responsibilities.",
        },
        {
          label: "Structured Records",
          detail: "Enquiries, orders, tasks and documents stay organised in one central system.",
        },
        {
          label: "Optional AI Support",
          detail: "Add document assistance, search or summaries where they genuinely save effort.",
        },
      ],
      stages: [
        {
          label: "Daily Operational Input",
          summary: "Team members or customers submit enquiries, orders, schedules or operational records.",
          tag: "CAPTURE",
        },
        {
          label: "Business Rules & Approvals",
          summary: "Routing, pricing rules and manager sign-offs follow your agreed internal process.",
          tag: "WORKFLOW",
        },
        {
          label: "Clear Reporting & Next Actions",
          summary: "Decision-makers review live operational status without assembling manual spreadsheets.",
          tag: "VISIBILITY",
        },
      ],
    },
    challenges: [
      "Teams trying to replace Excel trackers and chat messages used for managing critical orders, bookings or client records.",
      "Rigid packaged software that charges per user while still missing essential steps in your business process.",
      "Lack of clear visibility into pending approvals, branch activity or customer follow-ups.",
      "Difficulty connecting customer-facing enquiries with internal fulfilment, billing or service teams.",
    ],
    capabilities: [
      {
        title: "Operational Management Systems",
        description: "Central applications for managing enquiries, jobs, dispatches, service schedules and internal handovers.",
      },
      {
        title: "Customer, Dealer & Partner Portals",
        description: "Dedicated login spaces where clients, architects or dealers can browse catalogues, submit requests and track progress.",
      },
      {
        title: "Role-Based Permissions & Approvals",
        description: "Clear user roles so receptionists, sales executives, coordinators and directors each access appropriate actions.",
      },
      {
        title: "Reporting & Operational Dashboards",
        description: "Practical summaries of daily activity, pending tasks and departmental workload tailored to business owners.",
      },
      {
        title: "System & API Connections",
        description: "Structured links between your custom software, website forms, accounting tools and existing databases.",
      },
      {
        title: "Practical AI Enablement",
        description: "Optional knowledge search, document extraction or task assistance built cleanly into your application.",
      },
    ],
    applicationsTitle: "Business types that benefit from custom software",
    applications: [
      {
        title: "Growing Clinics & Service Practices",
        detail: "Coordinate appointments, intake questionnaires, multi-visit treatment schedules and staff handovers in one place.",
      },
      {
        title: "Stone, Tile & Trading Businesses",
        detail: "Manage lot-level stock, showroom selections, dealer enquiries and quotation workflows around how physical goods move.",
      },
      {
        title: "Enterprises & Multi-Branch Operations",
        detail: "Standardise departmental requests, document approvals and branch reporting across teams.",
      },
    ],
    integrationNotes: [
      "Can work alongside your existing accounting, CRM or inventory tools rather than forcing an abrupt replacement.",
      "User roles, forms and terminology are written in your industry's own language so staff adopt the system naturally.",
      "Can be rolled out in sensible phases, starting with the workflow causing the most daily friction.",
    ],
    approachSteps: [
      {
        title: "Understand Your Operations",
        detail: "We speak with you and the people who run the process daily to understand current bottlenecks and exceptions.",
      },
      {
        title: "Define Clear Scope & Screens",
        detail: "We outline workflows, user roles and screen layouts in plain language before development begins.",
      },
      {
        title: "Iterative Development & Testing",
        detail: "We build and review working modules with your team so feedback shapes the application early.",
      },
      {
        title: "Deployment, Handover & Ongoing Support",
        detail: "We assist with launch, team onboarding and ongoing improvements as your business evolves.",
      },
    ],
    faqs: [
      {
        question: "When should a business choose custom software over ready-made tools?",
        answer: "Ready-made software works well for standard tasks like basic accounting. Custom software becomes valuable when your core operations rely on unique workflows, industry-specific inventory or multi-step coordination that standard tools cannot handle cleanly.",
      },
      {
        question: "Do we need technical knowledge to plan custom software with Navkriti AI?",
        answer: "No. You simply explain how your business works today and what challenges you want to solve. Our consulting team translates your operational needs into a clear software plan.",
      },
    ],
    relatedLinks: [
      {
        label: "Web Application Development",
        href: "/services/web-application-development",
        description: "Browser-based portals and internal web applications.",
      },
      {
        label: "Custom CRM Development",
        href: "/services/custom-crm-development",
        description: "Manage leads, client conversations and follow-ups around your sales cycle.",
      },
      {
        label: "AI & Technology Consulting",
        href: "/ai-consulting",
        description: "Discuss your requirements before deciding what to build.",
      },
    ],
  },

  "web-application-development": {
    slug: "web-application-development",
    routePath: "/services/web-application-development",
    category: "Services",
    categoryHref: "/services",
    title: "Web Application Development",
    seoTitle: "Web Application Development Company",
    seoDescription:
      "Custom web application development for customer portals, internal dashboards, booking platforms and interactive business tools by Navkriti AI.",
    eyebrow: "Services · Web Applications",
    headline: "Web Applications Designed for Clarity, Usability and Daily Work",
    subheadline:
      "We design and develop browser-based applications that customers, partners and internal teams can access smoothly across desktop, tablet and mobile devices without installing extra software.",
    overviewParagraphs: [
      "Unlike a static brochure website, a web application lets people get real work done—booking appointments, exploring product catalogues, managing dealer orders, reviewing documents or coordinating internal operations.",
      "We focus on clean screen layouts, sensible navigation, responsive behaviour on showroom tablets and phones, and clear permission controls so every user knows exactly what to do.",
    ],
    diagram: {
      title: "Connected Web Portal Architecture",
      subtitle:
        "A single browser application serving customers, field staff and administrators with role-appropriate tools.",
      highlights: [
        {
          label: "No Installation Needed",
          detail: "Runs directly in desktop, showroom tablet and mobile web browsers.",
        },
        {
          label: "Clean User Journeys",
          detail: "Thoughtful forms, search filters and status views designed for non-technical users.",
        },
        {
          label: "Connected Back Office",
          detail: "Customer submissions flow straight into internal review and management screens.",
        },
      ],
      stages: [
        {
          label: "Customer or Partner Interaction",
          summary: "Visitors browse products, upload references, book slots or submit structured requests.",
          tag: "FRONT END",
        },
        {
          label: "Validation & Business Logic",
          summary: "Requests are organised, checked for completeness and routed to the right team.",
          tag: "PROCESSING",
        },
        {
          label: "Staff Action & Status Updates",
          summary: "Your team reviews, approves or responds from an organised administrative workspace.",
          tag: "MANAGEMENT",
        },
      ],
    },
    challenges: [
      "Customers having to call or message repeatedly just to check availability, status or product options.",
      "Clunky internal web tools that are difficult to use on mobile phones or showroom tablets.",
      "Manual re-entry between website enquiry forms and internal tracking sheets.",
      "Outdated portals that can no longer accommodate new services, branches or catalogue categories.",
    ],
    capabilities: [
      {
        title: "Customer & Client Portals",
        description: "Self-service spaces for bookings, enquiry tracking, document sharing and account history.",
      },
      {
        title: "B2B Dealer & Architect Workspaces",
        description: "Structured catalogue browsing, project shortlists and quotation requests for trade partners.",
      },
      {
        title: "Internal Operations Dashboards",
        description: "Multi-user web consoles for reception desks, sales coordinators and operations managers.",
      },
      {
        title: "Interactive Catalogue & Visualizer Web Apps",
        description: "Rich product exploration experiences including filters, comparisons and AI-assisted discovery.",
      },
      {
        title: "Booking & Scheduling Applications",
        description: "Appointment calendars, slot management and automated customer reminders for clinics and salons.",
      },
      {
        title: "AI-Assisted Web Features",
        description: "Embed conversational search, document helpers or knowledge lookup directly inside your web portal.",
      },
    ],
    applicationsTitle: "Where web applications create practical value",
    applications: [
      {
        title: "Showroom & Catalogue Businesses",
        detail: "Let buyers, architects and dealers explore materials, save shortlists and request quotes from any browser.",
      },
      {
        title: "Healthcare Clinics & Diagnostic Centres",
        detail: "Provide structured appointment booking, pre-visit forms and administrative coordination portals.",
      },
      {
        title: "Real Estate & Property Teams",
        detail: "Give channel partners and buyers searchable property listings, site-visit scheduling and enquiry tracking.",
      },
    ],
    integrationNotes: [
      "Designed mobile-first so staff and customers get a comfortable experience on any screen size.",
      "Connects via APIs with mobile apps, CRM software, payment gateways or internal databases where required.",
      "Structured permissions keep public pages, partner accounts and internal admin tools cleanly separated.",
    ],
    approachSteps: [
      {
        title: "User Journey & Requirement Mapping",
        detail: "Clarify every user group—customers, partners and internal staff—and what each needs to accomplish.",
      },
      {
        title: "Interface & Workflow Design",
        detail: "Create clear navigation, readable forms and uncluttered layouts aligned with your brand.",
      },
      {
        title: "Application Build & Quality Checks",
        detail: "Develop frontend and backend workflows alongside responsive layout and functional testing.",
      },
      {
        title: "Launch & Iterative Refinement",
        detail: "Deploy smoothly and refine features based on real day-to-day usage from your team and customers.",
      },
    ],
    faqs: [
      {
        question: "What is the difference between a website and a web application?",
        answer: "A standard website mainly presents information about your company and services. A web application is interactive software—such as a booking system, CRM, dealer portal or product visualizer—where users log in, search data and complete workflows.",
      },
      {
        question: "Can a web application later be paired with a mobile app?",
        answer: "Yes. When planned properly, a web application and a mobile app can share the same underlying business logic and data so updates appear across both channels.",
      },
    ],
    relatedLinks: [
      {
        label: "Mobile Application Development",
        href: "/services/mobile-application-development",
        description: "Dedicated mobile apps for customers and on-the-move teams.",
      },
      {
        label: "AI Visualizers",
        href: "/ai-solutions/ai-visualizers",
        description: "Interactive room and surface exploration inside web browsers.",
      },
      {
        label: "Custom Software Development",
        href: "/services/custom-software-development",
        description: "End-to-end tailored operational software.",
      },
    ],
  },

  "mobile-application-development": {
    slug: "mobile-application-development",
    routePath: "/services/mobile-application-development",
    category: "Services",
    categoryHref: "/services",
    title: "Mobile Application Development",
    seoTitle: "Mobile Application Development Company",
    seoDescription:
      "Custom Android and iOS mobile application development for customer engagement, bookings, field operations and business workflows by Navkriti AI.",
    eyebrow: "Services · Mobile Applications",
    headline: "Mobile Applications for Customers, Field Teams and Daily Operations",
    subheadline:
      "When your customers or staff work primarily from their phones, a dedicated Android and iOS mobile app makes booking, capturing site photos, checking stock and receiving updates simple and reliable.",
    overviewParagraphs: [
      "Mobile applications are particularly helpful when users interact with your business repeatedly—such as salon memberships, clinic appointment companions, field sales visits, warehouse stock checks or dealer ordering.",
      "Before recommending a mobile app, we discuss whether your audience is better served by a mobile-friendly web application, a dedicated mobile app, or both working together.",
    ],
    diagram: {
      title: "Mobile App & Back-Office Connection",
      subtitle:
        "Connecting on-the-go mobile actions with your central business system.",
      highlights: [
        {
          label: "Camera & Media Input",
          detail: "Capture site photos, product references or documents directly from the phone.",
        },
        {
          label: "Timely Notifications",
          detail: "Keep customers or staff informed about appointments, approvals and order updates.",
        },
        {
          label: "Synced Central Data",
          detail: "Mobile activity updates the same records used by your office or clinic team.",
        },
      ],
      stages: [
        {
          label: "On-Device Action",
          summary: "A customer books a visit, or a field executive logs an enquiry and uploads reference photos.",
          tag: "MOBILE APP",
        },
        {
          label: "Central Synchronisation",
          summary: "Data syncs securely with your central business platform and team calendars.",
          tag: "SYNC",
        },
        {
          label: "Follow-Up & Notification",
          summary: "Users receive clear status updates, reminders or approved responses on their phone.",
          tag: "UPDATES",
        },
      ],
    },
    challenges: [
      "Field sales executives, site supervisors or showroom staff taking notes on paper and forgetting to update the office.",
      "Repeat customers struggling to rebook appointments, track memberships or view past orders easily on mobile.",
      "Difficulty collecting clear reference photos or structured site details during customer visits.",
      "Disconnected communication between mobile teams and back-office administrators.",
    ],
    capabilities: [
      {
        title: "Customer Booking & Membership Apps",
        description: "Convenient appointment scheduling, visit history, loyalty tracking and reminders for clinics, salons and service brands.",
      },
      {
        title: "Field Sales & Site Visit Apps",
        description: "Log client visits, capture site measurements or photos, check catalogue availability and submit quotation requests.",
      },
      {
        title: "Dealer & Distributor Ordering Apps",
        description: "Allow trade buyers to browse products, place repeat orders and check dispatch progress from their phones.",
      },
      {
        title: "AI-Assisted Mobile Workflows",
        description: "Support visual product search from phone camera photos, voice notes or quick knowledge lookup.",
      },
      {
        title: "Push Alerts & Reminder Workflows",
        description: "Send relevant booking confirmations, schedule changes and task alerts without manual follow-up.",
      },
      {
        title: "Admin Web Console Pairing",
        description: "Pair your mobile app with a clean browser dashboard so office managers can manage users, content and settings.",
      },
    ],
    applicationsTitle: "Practical mobile app scenarios across industries",
    applications: [
      {
        title: "Salons, Wellness & Clinics",
        detail: "Make repeat appointment booking, package tracking and visit reminders effortless for regular clients.",
      },
      {
        title: "Real Estate & Architecture",
        detail: "Help site teams log client preferences, site photos and follow-up tasks immediately during property visits.",
      },
      {
        title: "Distribution & Manufacturing",
        detail: "Equip dealers and sales representatives with up-to-date catalogues and structured order placement.",
      },
    ],
    integrationNotes: [
      "Can connect with your existing web platform, CRM or inventory database through clean APIs.",
      "Designed with straightforward navigation and readable typography for busy everyday users.",
      "Store publishing requirements and privacy permissions are planned early in the project.",
    ],
    approachSteps: [
      {
        title: "Assess Mobile vs Web Fit",
        detail: "Confirm whether a dedicated Android and iOS mobile app or a mobile-friendly web app best suits your users.",
      },
      {
        title: "Screen Flow & Prototype Review",
        detail: "Map simple tap-by-tap user journeys before building full features.",
      },
      {
        title: "Development & Device Testing",
        detail: "Build and test across common phone screen sizes, camera permissions and network conditions.",
      },
      {
        title: "Release Preparation & Support",
        detail: "Assist with app distribution, user onboarding and ongoing maintenance updates.",
      },
    ],
    faqs: [
      {
        question: "Do our customers always need to download an app?",
        answer: "Not always. For one-time visitors or showroom discovery, a mobile-friendly web application is often easier because nothing needs to be installed. For repeat customers or internal field staff, a dedicated Android and iOS mobile app offers convenience and push notifications.",
      },
      {
        question: "Can our office team manage the mobile app from a desktop computer?",
        answer: "Yes. We typically pair mobile applications with a browser-based admin panel so your office team can manage listings, bookings and users comfortably.",
      },
    ],
    relatedLinks: [
      {
        label: "Explore Commerce 360",
        href: "/commerce360",
        description:
          "Launch a branded Android & iOS shopping app connected with your e-commerce store.",
      },
      {
        label: "Web Application Development",
        href: "/services/web-application-development",
        description: "Companion web dashboards and browser portals.",
      },
      {
        label: "AI Visual Similarity Search",
        href: "/ai-solutions/ai-visual-similarity-search",
        description: "Let mobile users snap a photo to search your catalogue.",
      },
      {
        label: "Salons & Beauty Solutions",
        href: "/industries/salons-beauty",
        description: "Appointment and membership software for salons.",
      },
    ],
  },

  "custom-crm-development": {
    slug: "custom-crm-development",
    routePath: "/services/custom-crm-development",
    category: "Services",
    categoryHref: "/services",
    title: "Custom CRM Development",
    seoTitle: "Custom CRM Software Development",
    seoDescription:
      "Navkriti AI builds custom CRM software tailored to your enquiry sources, sales stages, site visits, dealer networks and customer follow-up workflows.",
    eyebrow: "Services · Custom CRM",
    headline: "A CRM Built Around Your Actual Sales and Enquiry Process",
    subheadline:
      "Many businesses abandon generic CRM tools because the screens feel cluttered and do not reflect how their team actually handles enquiries, site visits, samples or repeat clients. We build focused CRM systems around your real workflow.",
    overviewParagraphs: [
      "A marble company tracking architect samples, a real estate developer coordinating site visits, and a clinic managing patient consultations all handle enquiries very differently. Forcing all three into the same rigid sales pipeline creates confusion and missed follow-ups.",
      "We design custom CRM software with only the fields, stages, reminders and permissions your team genuinely needs—making daily adoption natural for sales executives, receptionists and managers.",
    ],
    diagram: {
      title: "Custom Lead & Relationship Workflow",
      subtitle:
        "From initial enquiry to consultation, quotation and long-term relationship management.",
      highlights: [
        {
          label: "Centralised Enquiries",
          detail: "Keep phone calls, web enquiries, walk-ins and referrals organised in one place.",
        },
        {
          label: "Tailored Stages",
          detail: "Track consultations, site visits, sample dispatches or quotations in your own terms.",
        },
        {
          label: "Timely Follow-Ups",
          detail: "Clear task lists and reminders help staff follow up consistently.",
        },
      ],
      stages: [
        {
          label: "Enquiry Capture & Assignment",
          summary: "New leads from calls, forms or partners are logged and assigned to the right team member.",
          tag: "LEAD INTAKE",
        },
        {
          label: "Consultation, Visit or Sample Tracking",
          summary: "Record notes, customer preferences, quotations and next follow-up dates clearly.",
          tag: "ENGAGEMENT",
        },
        {
          label: "Ongoing Relationship & Repeat Care",
          summary: "Maintain clean history for repeat orders, renewals or scheduled check-ins.",
          tag: "RETENTION",
        },
      ],
    },
    challenges: [
      "Enquiries scattered across personal notebooks, phone call logs and individual spreadsheets.",
      "No easy way to see which leads are awaiting a callback, site visit, sample or revised quotation.",
      "Bloated subscription CRMs filled with unused menus while missing simple industry-specific fields.",
      "Customer history getting lost whenever a sales executive or coordinator changes roles.",
    ],
    capabilities: [
      {
        title: "Industry-Specific Lead Pipelines",
        description: "Custom stages for showroom visits, architect specifications, property tours, clinic consultations or B2B quotes.",
      },
      {
        title: "Follow-Up Tasks & Reminders",
        description: "Daily action queues so team members know exactly whom to call or update each morning.",
      },
      {
        title: "Quotation & Requirement History",
        description: "Attach customer preferences, shortlisted products, site notes and quotation versions to each contact.",
      },
      {
        title: "Channel Partner & Dealer Tracking",
        description: "Manage relationships with referring architects, brokers, dealers and institutional accounts.",
      },
      {
        title: "Team Permissions & Branch Views",
        description: "Give executives visibility over their own leads while managers oversee branch or company-wide activity.",
      },
      {
        title: "AI Enquiry Assistance",
        description: "Optional call/note summarisation, duplicate detection and intelligent lead routing.",
      },
    ],
    applicationsTitle: "Examples of tailored CRM workflows",
    applications: [
      {
        title: "Real Estate CRM",
        detail: "Organise buyer budgets, preferred configurations, channel partner attributions and site-visit schedules.",
      },
      {
        title: "Marble, Stone & Interior Showrooms",
        detail: "Link walk-in buyers and architects with shortlisted materials, room areas and sample follow-ups.",
      },
      {
        title: "Clinics & Service Centres",
        detail: "Manage general enquiries, appointment coordination and post-visit administrative follow-ups responsibly.",
      },
    ],
    integrationNotes: [
      "Connects cleanly with your website enquiry forms, catalogue pages and internal billing or ERP software.",
      "Can import existing contact lists from spreadsheets after cleaning and organising columns.",
      "Designed for fast mobile and desktop entry so staff can log notes right after a call or visit.",
    ],
    approachSteps: [
      {
        title: "Map Your Enquiry Journey",
        detail: "Trace how enquiries arrive today, who handles them and where follow-ups typically slip.",
      },
      {
        title: "Design Clean Screens & Stages",
        detail: "Keep data entry brief and practical so sales and front-desk teams enjoy using the CRM.",
      },
      {
        title: "Build, Migrate & Test",
        detail: "Develop the CRM, connect enquiry channels and help organise existing contact spreadsheets.",
      },
      {
        title: "Team Onboarding & Refinement",
        detail: "Support your staff during rollout and fine-tune views or reports as needed.",
      },
    ],
    faqs: [
      {
        question: "What is a custom CRM and why not use a standard CRM subscription?",
        answer: "A standard CRM works well if your sales process follows a generic B2B template. A custom CRM is built around your exact stages—such as slab shortlisting, property site visits or multi-branch clinic enquiries—without per-seat licence sprawl or confusing extra menus.",
      },
      {
        question: "Can AI be added to a custom CRM?",
        answer: "Yes, where helpful—for example, summarising long enquiry notes, helping search past client conversations, or routing incoming enquiries to the right department.",
      },
    ],
    relatedLinks: [
      {
        label: "Real Estate Industry Solutions",
        href: "/industries/real-estate",
        description: "Property CRM, site-visit workflows and buyer portals.",
      },
      {
        label: "Business Process Automation",
        href: "/services/business-process-automation",
        description: "Automate routine assignments, reminders and handovers.",
      },
      {
        label: "Products & Solutions",
        href: "/products-solutions",
        description: "Explore customisable CRM and management solution blueprints.",
      },
    ],
  },

  "erp-business-management-solutions": {
    slug: "erp-business-management-solutions",
    routePath: "/services/erp-business-management-solutions",
    category: "Services",
    categoryHref: "/services",
    title: "ERP & Business Management Solutions",
    seoTitle: "ERP & Business Management Software Development",
    seoDescription:
      "Custom ERP modules and business management software for inventory, procurement, orders, multi-branch operations and internal workflows by Navkriti AI.",
    eyebrow: "Services · ERP & Operations",
    headline: "Practical ERP and Business Management Software for Daily Operations",
    subheadline:
      "Keep inventory, purchase orders, branch coordination, dealer dispatches and internal approvals organised in software designed around your operational rules.",
    overviewParagraphs: [
      "Not every business needs a massive, overly complex enterprise suite—yet spreadsheets quickly break down once multiple warehouses, showrooms, branches or product lots are involved.",
      "Navkriti AI develops focused ERP modules and business management applications—either as a standalone operational backbone or as companion modules that fill gaps around your existing accounting software.",
    ],
    diagram: {
      title: "Connected Operations & Inventory Flow",
      subtitle:
        "Coordinating stock, orders, approvals and management visibility across teams.",
      highlights: [
        {
          label: "Inventory Clarity",
          detail: "Track stock by SKU, batch, slab/lot, showroom or warehouse location.",
        },
        {
          label: "Structured Approvals",
          detail: "Purchase orders, discounts and dispatches follow clear sign-off rules.",
        },
        {
          label: "Management Summaries",
          detail: "View stock movement, pending orders and branch activity in one place.",
        },
      ],
      stages: [
        {
          label: "Procurement & Stock Entry",
          summary: "Record incoming goods, batches, slabs or supplier deliveries with clear attributes.",
          tag: "INVENTORY",
        },
        {
          label: "Quotation, Order & Allocation",
          summary: "Reserve stock against approved orders and coordinate fulfilment across teams.",
          tag: "FULFILMENT",
        },
        {
          label: "Billing Handover & Reporting",
          summary: "Generate structured order summaries and sync relevant records with accounting.",
          tag: "OPERATIONS",
        },
      ],
    },
    challenges: [
      "Sales teams quoting items without knowing whether stock is physically available or already reserved.",
      "Industry-specific inventory attributes—such as stone slab dimensions, batch shades or clinic consumables—not fitting standard stock tools.",
      "Purchase orders, vendor follow-ups and dispatch approvals happening informally over phone calls.",
      "Hours spent every week reconciling branch Excel sheets and manual trackers for management review.",
    ],
    capabilities: [
      {
        title: "Inventory, Lot & Warehouse Management",
        description: "Track quantities, dimensions, batches, reservations and stock transfers across locations.",
      },
      {
        title: "Order, Quotation & Dispatch Workflows",
        description: "Move smoothly from customer quote to order confirmation, packing and dispatch tracking.",
      },
      {
        title: "Procurement & Vendor Coordination",
        description: "Manage purchase requests, supplier quotes, goods receipt notes and reorder alerts.",
      },
      {
        title: "Clinic, Salon & Service Practice Management",
        description: "Coordinate staff schedules, rooms, memberships, consumables and multi-branch administration.",
      },
      {
        title: "Approval Rules & Audit History",
        description: "Maintain clear accountability for pricing exceptions, purchase sign-offs and stock adjustments.",
      },
      {
        title: "Document & AI Operational Helpers",
        description: "Add intelligent document extraction for supplier invoices/POs or natural-language report lookup.",
      },
    ],
    applicationsTitle: "Operational scenarios we build for",
    applications: [
      {
        title: "Marble, Stone & Tile Yards",
        detail: "Manage block, bundle and slab-level inventory alongside showroom reservations and dealer portals.",
      },
      {
        title: "Manufacturing & Distribution",
        detail: "Streamline distributor orders, purchase documentation, stock allocation and dispatch visibility.",
      },
      {
        title: "Multi-Branch Clinics & Salons",
        detail: "Centralise scheduling, branch administration, service packages and operational reporting.",
      },
    ],
    integrationNotes: [
      "Can be built modularly—start with inventory or order management first, then expand into other departments.",
      "Designed to exchange data cleanly with existing accounting or invoicing systems via APIs or structured exports.",
      "Role-based access ensures warehouse staff, sales teams and finance users only see relevant modules.",
    ],
    approachSteps: [
      {
        title: "Study Real Floor & Office Workflows",
        detail: "Understand how stock, orders and approvals actually move—including common exceptions.",
      },
      {
        title: "Design Modular Data & Rules",
        detail: "Structure item attributes, pricing tiers and approval permissions cleanly.",
      },
      {
        title: "Phased Module Delivery",
        detail: "Launch core workflows first so teams gain clarity without disrupting daily business.",
      },
      {
        title: "Training & Continuous Refinement",
        detail: "Support operators during adoption and expand modules as operational needs grow.",
      },
    ],
    faqs: [
      {
        question: "Do we have to replace our existing accounting software to use a custom management system?",
        answer: "No. Many businesses keep their familiar statutory accounting tool for tax and ledgers while using a custom operational platform for inventory, dealer orders, CRM and workflow approvals.",
      },
      {
        question: "Can we roll out the system one department or branch at a time?",
        answer: "Yes. Phased rollouts are often the safest way for teams to adopt new operational software comfortably.",
      },
    ],
    relatedLinks: [
      {
        label: "Manufacturing & Distribution",
        href: "/industries/manufacturing-distribution",
        description: "Operational software and automation for industrial businesses.",
      },
      {
        label: "Intelligent Document Processing",
        href: "/ai-solutions/intelligent-document-processing",
        description: "Extract structured line items from purchase orders and invoices.",
      },
      {
        label: "API & System Integration",
        href: "/services/api-system-integration",
        description: "Connect operational modules with existing business software.",
      },
    ],
  },

  "ai-powered-application-development": {
    slug: "ai-powered-application-development",
    routePath: "/services/ai-powered-application-development",
    category: "Services",
    categoryHref: "/services",
    title: "AI-Powered Application Development",
    seoTitle: "AI Application Development Services",
    seoDescription:
      "Navkriti AI designs and develops business applications with practical embedded AI capabilities for search, documents, customer assistance and workflows.",
    eyebrow: "Services · AI-Enabled Software",
    headline: "Business Applications Enhanced with Practical AI Capabilities",
    subheadline:
      "AI is most useful when it works naturally inside the software your customers and staff already use—helping people search catalogues, understand documents, draft responses or organise tasks.",
    overviewParagraphs: [
      "Standalone AI experiments often go unused because they sit disconnected from real business data, user permissions and daily workflows.",
      "We build complete web and mobile applications where traditional, reliable software handles core records and permissions, while thoughtfully placed AI features assist with unstructured questions, images, documents or repetitive coordination.",
    ],
    diagram: {
      title: "Software + AI Working Together",
      subtitle:
        "Combining structured business software with targeted AI assistance and human review.",
      highlights: [
        {
          label: "Structured Foundation",
          detail: "Databases, forms, permissions and business rules handle core operations reliably.",
        },
        {
          label: "Targeted AI Layer",
          detail: "AI assists where language, images, documents or complex search are involved.",
        },
        {
          label: "Human Control",
          detail: "Users can review sources, edit suggestions and approve important actions.",
        },
      ],
      stages: [
        {
          label: "User Action Inside the App",
          summary: "A customer uploads a photo, or a staff member asks a question across company policies.",
          tag: "INTERFACE",
        },
        {
          label: "Context & Permission Check",
          summary: "The application retrieves only approved catalogue items or authorised records.",
          tag: "GOVERNANCE",
        },
        {
          label: "Helpful Output & Next Step",
          summary: "The user receives relevant options, a structured draft or a guided workflow step.",
          tag: "ASSISTANCE",
        },
      ],
    },
    challenges: [
      "Wanting to adopt AI practically without risking unpredictable behaviour in core business processes.",
      "Teams copying sensitive company text into public chat tools because internal apps lack smart assistance.",
      "Customers struggling to find the right product or answer across large catalogues and policy documents.",
      "Difficulty turning an early AI idea into a complete, usable application with logins, roles and admin controls.",
    ],
    capabilities: [
      {
        title: "Catalogue Discovery & Visual Search Apps",
        description: "Customer-facing portals combining standard filters with visual similarity search and room visualisation.",
      },
      {
        title: "Knowledge-Assisted Internal Portals",
        description: "Staff workspaces with built-in document search and citation-backed answers from company SOPs.",
      },
      {
        title: "Document-Smart Business Workflows",
        description: "Applications that read uploaded forms, invoices or enquiries and pre-fill structured fields for human review.",
      },
      {
        title: "Guided Enquiry & Consultation Intake",
        description: "Conversational intake flows that gather clear requirement details before handing over to your team.",
      },
      {
        title: "Role Permissions & Review Queues",
        description: "Clear administrative controls defining what AI features can access and which actions require staff sign-off.",
      },
      {
        title: "Usage Monitoring & Quality Review",
        description: "Tools for administrators to update approved knowledge sources and review how features perform.",
      },
    ],
    applicationsTitle: "Practical ways AI enhances business applications",
    applications: [
      {
        title: "Product & Material Showrooms",
        detail: "Combine digital catalogues with photo-based matching and room previews for buyers and designers.",
      },
      {
        title: "Enterprise Departmental Apps",
        detail: "Pair internal request portals with policy assistants and structured document summarisation.",
      },
      {
        title: "Customer Service & Operations",
        detail: "Help support and sales teams draft informed replies using approved product and policy records.",
      },
    ],
    integrationNotes: [
      "We never force AI into steps better handled by simple, deterministic software logic.",
      "Access controls ensure AI features respect user permissions and approved company data boundaries.",
      "Designed so approved documents, catalogues and rules can be updated easily over time.",
    ],
    approachSteps: [
      {
        title: "Separate Rules from AI Opportunities",
        detail: "Identify which parts of your application need standard software logic and where AI adds clear value.",
      },
      {
        title: "Design Transparent User Interactions",
        detail: "Make sure users always understand when AI is assisting and can verify or edit results easily.",
      },
      {
        title: "Build & Test with Real Scenarios",
        detail: "Develop the full application and test AI behaviour against realistic business inputs and edge cases.",
      },
      {
        title: "Controlled Launch & Ongoing Care",
        detail: "Roll out with appropriate human oversight and refine prompts, data and workflows over time.",
      },
    ],
    faqs: [
      {
        question: "Does every custom application need AI?",
        answer: "No. Many workflows are best solved with clean forms, clear rules and well-organised databases. We recommend AI only where tasks involve natural language, unstructured documents, visual matching or complex information retrieval.",
      },
      {
        question: "Can AI features be added to an application we already use?",
        answer: "Often, yes. Depending on how your existing software is structured, we can integrate AI capabilities via APIs or build a connected companion module.",
      },
    ],
    relatedLinks: [
      {
        label: "AI Solutions Overview",
        href: "/ai-solutions",
        description: "Explore our full catalogue of business AI capabilities.",
      },
      {
        label: "AI Evaluation & Governance",
        href: "/ai-solutions/ai-evaluation-governance",
        description: "How we approach testing, permissions and human oversight.",
      },
      {
        label: "Custom Software Development",
        href: "/services/custom-software-development",
        description: "Tailored software built around your operational needs.",
      },
    ],
  },

  "ecommerce-development": {
    slug: "ecommerce-development",
    routePath: "/services/ecommerce-development",
    category: "Services",
    categoryHref: "/services",
    title: "E-commerce Development",
    seoTitle: "E-commerce Website & Application Development",
    seoDescription:
      "Custom e-commerce storefronts, B2B ordering portals, product catalogue systems and AI-assisted shopping experiences developed by Navkriti AI.",
    eyebrow: "Services · E-commerce",
    headline: "E-commerce Storefronts and Ordering Portals Built for Your Catalogue",
    subheadline:
      "Whether you sell directly to consumers, supply trade buyers in bulk, or showcase complex configurable products, we build clean online shopping and ordering experiences around how you sell.",
    overviewParagraphs: [
      "Selling standard retail items, made-to-order furnishings, or B2B dealer stock each involves different pricing, shipping, minimum quantity and enquiry rules.",
      "We develop responsive e-commerce websites, mobile shopping apps and trade ordering portals—with clean catalogue management, straightforward checkout or quote-request flows, and optional AI product discovery.",
    ],
    diagram: {
      title: "Digital Storefront & Order Flow",
      subtitle:
        "Supporting product discovery, cart or quote checkout, and back-office fulfilment.",
      highlights: [
        {
          label: "Organised Catalogues",
          detail: "Clear categories, attributes, variants and search filters for easy browsing.",
        },
        {
          label: "B2C & B2B Flexibility",
          detail: "Support direct online checkout, trade account pricing or quotation requests.",
        },
        {
          label: "Order Coordination",
          detail: "Connect orders cleanly with inventory, dispatch updates and customer support.",
        },
      ],
      stages: [
        {
          label: "Product Search & Exploration",
          summary: "Shoppers browse categories, filter attributes or use visual and conversational search.",
          tag: "DISCOVERY",
        },
        {
          label: "Cart, Checkout or Trade Enquiry",
          summary: "Customers complete orders or submit bulk B2B quote requests smoothly on mobile or desktop.",
          tag: "CHECKOUT",
        },
        {
          label: "Inventory & Fulfilment Management",
          summary: "Your team processes orders, updates stock and keeps buyers informed on delivery.",
          tag: "FULFILMENT",
        },
      ],
    },
    challenges: [
      "Large or technical product catalogues where shoppers struggle to find the right item using basic keyword search.",
      "Businesses selling both retail and wholesale needing separate trade pricing, minimum quantities or enquiry workflows.",
      "Manual effort spent updating product details, stock availability and order statuses across disconnected tools.",
      "Mobile checkout journeys that feel slow, confusing or cluttered.",
    ],
    capabilities: [
      {
        title: "Custom Retail Storefronts",
        description: "Clean, mobile-friendly online stores designed around your brand identity and product categories.",
      },
      {
        title: "B2B Trade & Dealer Ordering Portals",
        description: "Account-based catalogues supporting repeat orders, bulk quantities and quotation approvals.",
      },
      {
        title: "Product Catalogue & Variant Management",
        description: "Structured administration tools for managing attributes, images, collections and stock status.",
      },
      {
        title: "AI Shopping & Visual Search Options",
        description: "Optional photo-based product matching, room visualizers and conversational catalogue assistants.",
      },
      {
        title: "Payment, Shipping & Accounting Links",
        description: "Integration with approved payment gateways, courier tracking and inventory or invoicing systems.",
      },
      {
        title: "Search-Friendly Product Architecture",
        description: "Clean URLs, semantic product pages and structured metadata to help buyers find your products online.",
      },
    ],
    applicationsTitle: "Commerce models we support",
    applications: [
      {
        title: "Direct-to-Consumer Brands",
        detail: "Present your range clearly with smooth mobile browsing, clear product details and reliable order management.",
      },
      {
        title: "Home, Decor, Stone & Tile Brands",
        detail: "Combine rich visual catalogues with sample ordering, area calculators, visualizers or trade enquiries.",
      },
      {
        title: "Wholesale & Distributor Networks",
        detail: "Give registered dealers a convenient portal to check availability and submit repeat orders.",
      },
    ],
    integrationNotes: [
      "Can be built as a new storefront or integrated alongside existing inventory, CRM and accounting software.",
      "Supports hybrid models where some products are bought directly online and custom items trigger an enquiry.",
      "Product search and AI discovery depend on maintaining clean catalogue images and product attributes.",
    ],
    approachSteps: [
      {
        title: "Catalogue & Selling Model Review",
        detail: "Understand your SKU structure, pricing rules, shipping workflows and buyer questions.",
      },
      {
        title: "Storefront UX & Checkout Design",
        detail: "Design intuitive category navigation, product detail pages and mobile-first checkout flows.",
      },
      {
        title: "Development & System Connections",
        detail: "Implement catalogue management, payment/order workflows and inventory integrations.",
      },
      {
        title: "Testing, Launch & Ongoing Care",
        detail: "Verify order flows end to end and support your merchandising team post-launch.",
      },
    ],
    faqs: [
      {
        question: "Can our website support quotation requests instead of direct online payment?",
        answer: "Yes. Many B2B, architectural material and custom-order businesses prefer a 'shortlist and request quotation' workflow rather than standard retail cart checkout, or a mix of both.",
      },
      {
        question: "Can visual search or AI shopping assistants be added later?",
        answer: "Yes. Starting with a well-structured digital catalogue makes it straightforward to add visual similarity search or conversational product assistance whenever you are ready.",
      },
    ],
    relatedLinks: [
      {
        label: "Explore Commerce 360",
        href: "/commerce360",
        description:
          "Connected website, mobile app, AI catalogue, WhatsApp & retention suite for brands.",
      },
      {
        label: "E-commerce & Retail Industry",
        href: "/industries/ecommerce-retail",
        description: "See how we tailor software and AI for retail businesses.",
      },
      {
        label: "AI Commerce & Shopping Assistants",
        href: "/ai-solutions/ai-commerce-shopping-assistants",
        description: "Guided product discovery and customer assistance.",
      },
      {
        label: "AI Visual Similarity Search",
        href: "/ai-solutions/ai-visual-similarity-search",
        description: "Help shoppers find matching products from reference images.",
      },
    ],
  },
};
