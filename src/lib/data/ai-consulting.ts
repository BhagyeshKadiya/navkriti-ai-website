import type { OverviewCardItem } from "@/components/shared/OverviewPageTemplate";
import type { SolutionPageData } from "@/components/shared/SolutionPageTemplate";

export const CONSULTING_AREAS = [
  {
    title: "Business Technology Consultation",
    detail:
      "Discuss how your business operates today, where teams lose time and whether software, integration or automation makes practical sense.",
  },
  {
    title: "AI Readiness Assessment",
    detail:
      "Review your existing workflows, software tools, document quality and team processes before investing in AI development.",
  },
  {
    title: "AI Opportunity Identification",
    detail:
      "Separate high-value, realistic AI applications from unnecessary hype so effort goes only where AI adds clear operational usefulness.",
  },
  {
    title: "Digital Transformation Planning",
    detail:
      "Plan a sensible transition from paper registers and scattered spreadsheets to connected web, mobile and management software.",
  },
  {
    title: "Business Workflow Assessment",
    detail:
      "Walk through enquiries, approvals, inventory and customer service step by step to spot bottlenecks and simplify handovers.",
  },
  {
    title: "Custom Software Planning",
    detail:
      "Define user roles, screen flows, feature priorities and phased scope before writing application code.",
  },
  {
    title: "AI Strategy & Roadmap",
    detail:
      "Sequence practical software, data organisation and AI initiatives in manageable stages aligned with your operational priorities.",
  },
  {
    title: "Existing Software Modernisation",
    detail:
      "Evaluate ageing applications or disconnected tools and decide whether to integrate, upgrade incrementally or rebuild cleanly.",
  },
  {
    title: "Integration Planning",
    detail:
      "Map how CRMs, websites, catalogues, accounting systems and AI assistants can exchange data safely.",
  },
  {
    title: "AI Risk & Governance Considerations",
    detail:
      "Establish sensible boundaries around data permissions, customer transparency, human review and clinical or commercial safety.",
  },
] as const;

export const AI_CONSULTING_OVERVIEW_ITEMS: OverviewCardItem[] = [
  {
    categoryTag: "Readiness Review",
    title: "AI Readiness Assessment",
    description:
      "Understand how ready your current workflows, documents and software systems are for AI—and what practical steps come first.",
    challengesSummary:
      "Helps businesses avoid rushing into AI tools before clarifying workflows and data readiness.",
    href: "/ai-consulting/ai-readiness-assessment",
    highlights: ["Workflow Review", "Data & Tool Check", "Practical Next Steps"],
  },
  {
    categoryTag: "Phased Planning",
    title: "AI Strategy & Roadmap",
    description:
      "Plan sensible software, automation and AI priorities around your business goals, team capacity and risk boundaries.",
    challengesSummary:
      "Turns broad technology ideas into a clear, phased implementation plan tailored to your business.",
    href: "/ai-consulting/ai-strategy-roadmap",
    highlights: ["Priority Sequencing", "Integration Plan", "Governance Rules"],
  },
  {
    categoryTag: "Custom Software Scope",
    title: "Custom Software & Workflow Planning",
    description:
      "Clarify requirements for custom applications, CRMs, portals or modernisation projects before committing to full development.",
    challengesSummary:
      "Gives non-technical owners and enterprise teams a shared, plain-English blueprint.",
    href: "/services/custom-software-development",
    highlights: ["Role Mapping", "Feature Scope", "Build vs Adapt"],
  },
];

export const AI_CONSULTING_PAGES: Record<string, SolutionPageData> = {
  "ai-readiness-assessment": {
    slug: "ai-readiness-assessment",
    routePath: "/ai-consulting/ai-readiness-assessment",
    category: "Consulting",
    categoryHref: "/ai-consulting",
    title: "AI Readiness Assessment",
    seoTitle: "AI Readiness Assessment & Workflow Consulting",
    seoDescription:
      "Explore whether your business workflows, existing software and documents are ready for practical AI adoption with Navkriti AI.",
    eyebrow: "Consulting · AI Readiness",
    headline: "Understand What Your Business Needs Before Building with AI",
    subheadline:
      "Businesses do not always know whether a problem needs AI, simpler automation or better-organised software. Our AI Readiness Assessment reviews your current operations, data and tools so you can make informed decisions.",
    primaryCtaLabel: "Discuss Your Business Requirements",
    overviewParagraphs: [
      "Many AI initiatives stall because nobody checked where the underlying information lives—for example, whether product catalogues are consistent, whether SOPs are up to date, or whether existing software allows safe integration.",
      "During an AI Readiness Assessment, we sit down with you and your key team members to understand everyday workflows, inspect how records are stored today, and give honest guidance on where AI helps—and where straightforward software comes first.",
    ],
    diagram: {
      title: "Consultancy-Led Readiness Review",
      subtitle:
        "Reviewing workflows, information quality, software connections and oversight requirements.",
      highlights: [
        {
          label: "Workflow Understanding",
          detail: "Examine how enquiries, documents, stock or services move day to day.",
        },
        {
          label: "Information & Tool Check",
          detail: "Review spreadsheets, catalogues, PDFs and existing software capabilities.",
        },
        {
          label: "Honest Recommendations",
          detail: "Distinguish simple software fixes from genuine AI opportunities.",
        },
      ],
      stages: [
        {
          label: "Business & Team Conversations",
          summary: "Understand operational challenges, priorities and current pain points.",
          tag: "LISTEN",
        },
        {
          label: "Data, Software & Permission Review",
          summary: "Check how records are organised and what integration or cleanup may be needed.",
          tag: "ASSESS",
        },
        {
          label: "Practical Options & Scope Discussion",
          summary: "Outline sensible next steps tailored to your requirements and comfort level.",
          tag: "RECOMMEND",
        },
      ],
    },
    challenges: [
      "Uncertainty about whether AI will genuinely help your team or simply add another tool to manage.",
      "Important product, customer or operational data scattered across unorganised files and messages.",
      "Unclear boundaries around privacy, staff permissions and human review when considering AI.",
      "Wanting objective advice before committing budget to custom development.",
    ],
    capabilities: [
      {
        title: "Operational Workflow Walkthroughs",
        description: "Understand how your sales, reception, showroom or operations staff handle daily work.",
      },
      {
        title: "Data & Document Readiness Check",
        description: "Review whether catalogues, SOPs, forms and records are structured enough to support AI features.",
      },
      {
        title: "Existing Software & Integration Review",
        description: "Check how your current CRM, website, accounting or management tools store and share information.",
      },
      {
        title: "Software vs Automation vs AI Guidance",
        description: "Clarify openly which challenges call for custom software, rule-based automation or AI.",
      },
      {
        title: "Permission & Oversight Planning",
        description: "Identify where human approval, privacy controls or clinical/commercial boundaries are essential.",
      },
      {
        title: "Clear Plain-English Summary",
        description: "Receive practical observations and options explained without confusing technical jargon.",
      },
    ],
    applicationsTitle: "Who benefits from a readiness consultation",
    applications: [
      {
        title: "Business Owners Exploring AI First Steps",
        detail: "Clarify practical starting points across clinics, stone showrooms, retail, real estate or salons.",
      },
      {
        title: "Organisations with Existing Software",
        detail: "Check how AI assistants or automation could connect safely with current internal tools.",
      },
      {
        title: "Teams Planning Digital Modernisation",
        detail: "Ensure new custom software is structured cleanly so future AI capabilities fit naturally.",
      },
    ],
    integrationNotes: [
      "Scope and depth of review depend on the size of your operations and number of workflows discussed—we never force a rigid one-size-fits-all package.",
      "You do not need clean data before speaking with us; identifying practical data preparation steps is part of the conversation.",
    ],
    approachSteps: [
      {
        title: "Initial Discovery Discussion",
        detail: "Talk through your business model, current tools and the challenges on your mind.",
      },
      {
        title: "Workflow & Sample Information Review",
        detail: "Look at representative workflows, catalogues or documents together.",
      },
      {
        title: "Identify Practical Opportunities & Risks",
        detail: "Highlight realistic options alongside data, integration and oversight considerations.",
      },
      {
        title: "Agree Sensible Next Steps",
        detail: "Decide at your own pace whether to start with a small software module, workflow or AI assistant.",
      },
    ],
    faqs: [
      {
        question: "Do we have to build an AI system after an assessment?",
        answer: "Not at all. Sometimes the most helpful outcome of a consultation is realising that a clean CRM, digital catalogue or simple rule-based workflow solves your immediate challenge better than AI.",
      },
      {
        question: "How long does a consultation or readiness review take?",
        answer: "That depends on whether we are discussing a single focused workflow or multiple departments. After an initial phone or online conversation, we outline a sensible scope based on your requirements.",
      },
    ],
    relatedLinks: [
      {
        label: "AI Strategy & Roadmap",
        href: "/ai-consulting/ai-strategy-roadmap",
        description: "Plan phased software, automation and AI priorities.",
      },
      {
        label: "What Businesses Should Consider Before Adopting AI",
        href: "/insights/what-businesses-should-consider-before-adopting-ai",
        description: "Read our educational guide for business decision-makers.",
      },
      {
        label: "Contact Navkriti AI",
        href: "/contact",
        description: "Speak with us directly on +91 92135 60608.",
      },
    ],
  },

  "ai-strategy-roadmap": {
    slug: "ai-strategy-roadmap",
    routePath: "/ai-consulting/ai-strategy-roadmap",
    category: "Consulting",
    categoryHref: "/ai-consulting",
    title: "AI Strategy & Roadmap",
    seoTitle: "AI Strategy & Technology Roadmap Consulting",
    seoDescription:
      "Plan practical, phased software, automation and AI initiatives aligned with your business operations and governance needs with Navkriti AI.",
    eyebrow: "Consulting · Strategy & Planning",
    headline: "A Practical Technology and AI Roadmap Shaped Around Your Business",
    subheadline:
      "When you have several ideas across customer experience, internal software and AI, trying to build everything at once creates disruption. We help you organise priorities into clear, manageable stages.",
    primaryCtaLabel: "Discuss Your Business Requirements",
    overviewParagraphs: [
      "Good technology planning connects everyday operational realities—how staff actually enter records, how customers enquire, what software is already in place—with long-term business goals.",
      "Navkriti AI works with founders, clinic directors, showroom owners and enterprise leaders to sequence foundational software, data organisation, automation and AI capabilities sensibly, without unrealistic promises or rigid templates.",
    ],
    diagram: {
      title: "Staged Technology & AI Planning",
      subtitle:
        "Sequencing foundational software, clean records and practical AI capabilities in sensible order.",
      highlights: [
        {
          label: "Foundations First",
          detail: "Organise core records, catalogues or workflows where AI will later rely on them.",
        },
        {
          label: "Manageable Phases",
          detail: "Adopt improvements step by step so teams stay comfortable and productive.",
        },
        {
          label: "Built-In Oversight",
          detail: "Plan permissions, privacy and human review from day one.",
        },
      ],
      stages: [
        {
          label: "Clarify Business Goals & Friction",
          summary: "Align on which customer or operational challenges matter most to your business.",
          tag: "PRIORITIES",
        },
        {
          label: "Sequence Software, Data & AI Steps",
          summary: "Map dependencies—such as structuring a catalogue before adding visual search.",
          tag: "ROADMAP",
        },
        {
          label: "Define Scope, Governance & Implementation",
          summary: "Establish clear project scope, roles and oversight for the first agreed stage.",
          tag: "EXECUTION PLAN",
        },
      ],
    },
    challenges: [
      "Multiple competing software and AI ideas with no clear view of what depends on what.",
      "Risk of building disconnected point tools that cannot share customer or inventory data later.",
      "Leadership teams wanting a clear, jargon-free plan covering scope, integration and governance.",
    ],
    capabilities: [
      {
        title: "Use-Case Prioritisation",
        description: "Weigh candidate software, automation and AI ideas by operational usefulness, data readiness and complexity.",
      },
      {
        title: "Dependency & Architecture Planning",
        description: "Ensure early modules—such as a CRM, portal or digital catalogue—create a clean base for later capabilities.",
      },
      {
        title: "Build, Customise or Integrate Decisions",
        description: "Compare where existing tools can be integrated versus where custom software provides a better fit.",
      },
      {
        title: "Governance & Permission Guidelines",
        description: "Define clear policies on data access, customer disclosures and staff approval checkpoints.",
      },
      {
        title: "Team Adoption & Change Planning",
        description: "Consider how receptionists, sales teams or operators will adopt new workflows comfortably.",
      },
      {
        title: "Iterative Implementation Continuity",
        description: "Move smoothly from planning into custom software or AI development when you are ready.",
      },
    ],
    applicationsTitle: "When roadmap planning is most helpful",
    applications: [
      {
        title: "Growing Multi-Branch Businesses",
        detail: "Coordinate websites, CRM, inventory and AI assistants into one coherent plan.",
      },
      {
        title: "Catalog-Rich Commercial Brands",
        detail: "Sequence digital cataloguing, dealer portals, AI visualizers and visual similarity search logically.",
      },
      {
        title: "Enterprise Departmental Initiatives",
        detail: "Align internal knowledge assistants, document workflows and system integrations responsibly.",
      },
    ],
    integrationNotes: [
      "Every business operates at its own pace; scope, costs and implementation stages depend on your specific requirements rather than fixed calendar promises.",
      "Designed to leave you with clear, practical decisions whether you implement all stages at once or one step at a time.",
    ],
    approachSteps: [
      {
        title: "Leadership & Operations Alignment",
        detail: "Understand your commercial priorities, team structure and existing technology landscape.",
      },
      {
        title: "Evaluate Options & Dependencies",
        detail: "Map which foundational systems or data structures support your desired capabilities.",
      },
      {
        title: "Structure Phased Roadmap & Governance",
        detail: "Organise clear stages, responsibilities and oversight rules.",
      },
      {
        title: "Support Phase-One Kickoff",
        detail: "Help scope and begin implementation of your chosen starting priority.",
      },
    ],
    faqs: [
      {
        question: "How are scope and costs determined for roadmap implementation?",
        answer: "Scope and cost depend on the specific applications, integrations, data preparation and customisation your business requires. Planning in phases lets you start with a well-defined first project and evaluate next steps clearly.",
      },
      {
        question: "Can Navkriti AI also develop the software and AI solutions in the roadmap?",
        answer: "Yes. Because we combine technology consulting with hands-on software and AI development, we can build and support the solutions we plan together.",
      },
    ],
    relatedLinks: [
      {
        label: "AI Readiness Assessment",
        href: "/ai-consulting/ai-readiness-assessment",
        description: "Review your current workflows and data readiness.",
      },
      {
        label: "Products & Solutions",
        href: "/products-solutions",
        description: "Explore industry solution blueprints that can be customised.",
      },
      {
        label: "Custom Software Development",
        href: "/services/custom-software-development",
        description: "Learn how we build tailored operational software.",
      },
    ],
  },
};
