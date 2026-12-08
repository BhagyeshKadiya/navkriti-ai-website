import type { SolutionPageData } from "@/components/shared/SolutionPageTemplate";

export const AI_SOLUTIONS_AGENTS_PAGES: Record<string, SolutionPageData> = {
  "agentic-ai-workflow-automation": {
    slug: "agentic-ai-workflow-automation",
    routePath: "/ai-solutions/agentic-ai-workflow-automation",
    category: "AI Solutions",
    categoryHref: "/ai-solutions",
    title: "Agentic AI & AI Agents",
    seoTitle: "Agentic AI & Business AI Agent Development",
    seoDescription:
      "Navkriti AI develops task-focused AI agents that work with approved business information, connected applications and clear human oversight.",
    eyebrow: "AI Solutions · Agentic AI",
    headline: "AI Agents Designed Around Defined Tasks, Permissions and Oversight",
    subheadline:
      "Whereas a basic chatbot only replies to questions, an AI agent can work towards a defined business task—gathering relevant details, checking connected records, preparing actions and pausing for human approval when required.",
    overviewParagraphs: [
      "In everyday business operations, many tasks involve several small steps: reading an incoming enquiry, checking customer history in a CRM, looking up catalogue availability and preparing a follow-up note for a coordinator.",
      "Navkriti AI designs practical AI agents around clearly bounded tasks. Every agent operates within defined permissions, interacts only with approved software actions, and escalates uncertain or sensitive decisions to your staff.",
    ],
    oversightCallout: {
      heading: "Permissions, Approvals & Escalation",
      body: "AI agents should never hold unrestricted access to core business systems. We configure explicit role permissions, approval checkpoints before external messages or financial updates are sent, and clear escalation paths to human staff.",
    },
    diagram: {
      title: "Supervised Business AI Agent Flow",
      subtitle:
        "How a task-oriented AI agent prepares work across business systems under human supervision.",
      highlights: [
        {
          label: "Defined Scope",
          detail: "Focused on a specific operational task rather than open-ended actions.",
        },
        {
          label: "Approved Tools",
          detail: "Uses controlled APIs to look up records or draft updates safely.",
        },
        {
          label: "Human Sign-Off",
          detail: "Sensitive updates and external replies pause for staff confirmation.",
        },
      ],
      stages: [
        {
          label: "Incoming Task or Enquiry",
          summary: "A lead arrives, a support request is logged, or an internal document needs triage.",
          tag: "INPUT",
        },
        {
          label: "Context Lookup & Action Draft",
          summary: "The agent checks authorised records, organises details and prepares the next step.",
          tag: "AGENT STEP",
        },
        {
          label: "Approval or Escalation",
          summary: "Routine drafts are queued for quick review, while complex cases route to a specialist.",
          tag: "OVERSIGHT",
        },
      ],
    },
    challenges: [
      "Coordinators spending time gathering scattered context across emails, forms and internal records before acting.",
      "Leads or internal support requests waiting unorganised when enquiries arrive outside working hours.",
      "Repetitive follow-up coordination across sales, operations and customer support teams.",
      "Uncertainty around how to give AI useful capabilities without losing operational control.",
    ],
    capabilities: [
      {
        title: "Lead Qualification & Preparation Agents",
        description: "Organise incoming enquiry details, identify relevant product or service categories and prepare briefs for sales teams.",
      },
      {
        title: "Internal Support & Desk Assistants",
        description: "Help staff trace order status, policy steps or internal requests across connected tools.",
      },
      {
        title: "Document & Enquiry Triage",
        description: "Read incoming forms or supplier documents, extract structured fields and assign tasks to the right queue.",
      },
      {
        title: "Task & Follow-Up Coordination",
        description: "Prepare reminder schedules, meeting notes and structured handovers between departments.",
      },
      {
        title: "Approval Queues & Action Logs",
        description: "Give managers a clear screen to review, edit or approve actions proposed by an agent.",
      },
      {
        title: "Rule + Agent Hybrid Design",
        description: "Keep strict business calculations in standard software code while using AI only where language understanding helps.",
      },
    ],
    applicationsTitle: "Relevant industries and workflows",
    applications: [
      {
        title: "Enterprises & Operations Teams",
        detail: "Coordinate internal service requests, vendor document intake and cross-departmental task routing.",
      },
      {
        title: "Real Estate, Stone & B2B Sales",
        detail: "Organise buyer requirements, match relevant catalogue options and prepare structured follow-ups for executives.",
      },
      {
        title: "Clinics & Service Practices",
        detail: "Assist reception teams with administrative enquiry triage and appointment preparation—never clinical decisions.",
      },
    ],
    integrationNotes: [
      "Connects with your custom CRM, web portal or ERP through controlled, permission-checked APIs.",
      "Requires clear definition of allowed actions, data boundaries and escalation rules during planning.",
      "Every agent action is logged so administrators can review behaviour and refine rules.",
    ],
    approachSteps: [
      {
        title: "Understand the Task & Boundaries",
        detail: "Review the exact business task and decide what the agent may read, draft or escalate.",
      },
      {
        title: "Design Safe Connections & Review Screens",
        detail: "Build controlled API actions and a straightforward staff approval view.",
      },
      {
        title: "Test Against Real Scenarios",
        detail: "Review how the agent handles typical enquiries as well as incomplete or unusual inputs.",
      },
      {
        title: "Supervised Rollout & Refinement",
        detail: "Start in draft/assist mode with your team and adjust behaviour based on practical feedback.",
      },
    ],
    faqs: [
      {
        question: "What is Agentic AI in plain business terms?",
        answer: "Agentic AI refers to an AI system designed to carry out a multi-step task—such as reading an enquiry, looking up relevant product records and preparing a draft response—within rules and permissions set by your business.",
      },
      {
        question: "Can an AI agent send messages or change records without human review?",
        answer: "We recommend keeping human review in place for external customer communications, financial updates and sensitive records. Low-risk internal steps like tagging or drafting can run automatically once your team is comfortable.",
      },
    ],
    relatedLinks: [
      {
        label: "What Is Agentic AI? (Insights Guide)",
        href: "/insights/what-is-agentic-ai-and-how-businesses-use-it",
        description: "Read our plain-English guide to AI agents in business.",
      },
      {
        label: "Multi-Agent AI Systems",
        href: "/ai-solutions/multi-agent-ai-systems",
        description: "See how specialised agents collaborate across larger workflows.",
      },
      {
        label: "AI Evaluation & Governance",
        href: "/ai-solutions/ai-evaluation-governance",
        description: "Learn how permissions, testing and oversight are structured.",
      },
    ],
  },

  "multi-agent-ai-systems": {
    slug: "multi-agent-ai-systems",
    routePath: "/ai-solutions/multi-agent-ai-systems",
    category: "AI Solutions",
    categoryHref: "/ai-solutions",
    title: "Multi-Agent AI Systems",
    seoTitle: "Multi-Agent AI System Development",
    seoDescription:
      "Explore custom multi-agent AI workflows where specialised, role-bounded AI assistants coordinate complex business processes with human oversight.",
    eyebrow: "AI Solutions · Multi-Agent Workflows",
    headline: "Specialised AI Agents Working Together Across Complex Workflows",
    subheadline:
      "When a business process spans several distinct responsibilities—such as document intake, catalogue matching, policy checking and summary drafting—splitting work across focused, specialised agents keeps each step clearer and easier to supervise.",
    overviewParagraphs: [
      "Asking a single general-purpose AI prompt to read documents, check company policies, look up products and write a summary all at once often leads to muddled results.",
      "In a multi-agent workflow, each agent is given one narrow responsibility and access only to the information needed for that step—coordinated by deterministic workflow software and supervised by your team.",
    ],
    oversightCallout: {
      heading: "Clear Responsibilities & Human Checkpoints",
      body: "More agents should never mean less control. We use multi-agent patterns only when a workflow genuinely benefits from separated roles, and we keep deterministic routing and human checkpoints between key stages.",
    },
    diagram: {
      title: "Role-Separated Multi-Agent Workflow",
      subtitle:
        "Dividing a complex business workflow into focused, reviewable stages.",
      highlights: [
        {
          label: "Focused Roles",
          detail: "Each agent handles one clear job—such as extraction, lookup or review.",
        },
        {
          label: "Scoped Access",
          detail: "Each step sees only the documents or fields relevant to its role.",
        },
        {
          label: "Coordinator Control",
          detail: "Standard workflow logic governs step order, limits and human review.",
        },
      ],
      stages: [
        {
          label: "Intake & Classification Agent",
          summary: "Reads incoming documents or enquiries and organises structured requirements.",
          tag: "STAGE 1",
        },
        {
          label: "Knowledge & Catalogue Lookup Agent",
          summary: "Retrieves matching products, internal SOPs or policy considerations.",
          tag: "STAGE 2",
        },
        {
          label: "Review Brief & Staff Sign-Off",
          summary: "Compiles a clear summary and recommended action for a human decision-maker.",
          tag: "HUMAN REVIEW",
        },
      ],
    },
    challenges: [
      "Multi-department workflows where enquiries require input from product catalogues, pricing rules and policy documents together.",
      "Single complex AI prompts becoming hard to test, audit or maintain when business rules change.",
      "Need to restrict sensitive data so customer-facing steps cannot access internal-only documents.",
    ],
    capabilities: [
      {
        title: "Role-Based Agent Separation",
        description: "Dedicated agents for document reading, policy verification, product matching and response drafting.",
      },
      {
        title: "Deterministic Workflow Orchestration",
        description: "Clear software rules controlling the sequence, retry limits and handover conditions between agents.",
      },
      {
        title: "Cross-Source Verification Steps",
        description: "Use a review step to check whether a drafted response stays grounded in retrieved company documents.",
      },
      {
        title: "Scoped Data Permissions per Agent",
        description: "Grant each specialist agent access only to the specific knowledge source or API its role requires.",
      },
      {
        title: "Step-by-Step Traceability",
        description: "Allow administrators to inspect intermediate outputs at every stage of the workflow.",
      },
      {
        title: "Human Escalation Handoffs",
        description: "Pause the workflow cleanly whenever inputs are ambiguous or require managerial judgement.",
      },
    ],
    applicationsTitle: "When multi-agent workflows make practical sense",
    applications: [
      {
        title: "B2B Quotation & Proposal Preparation",
        detail: "Extract client requirements from an RFQ, match catalogue specifications and assemble a draft quotation brief for sales review.",
      },
      {
        title: "Enterprise Operations & Compliance Review",
        detail: "Check internal requests against departmental guidelines before routing structured summaries to approvers.",
      },
      {
        title: "Complex Customer Support Escalations",
        detail: "Gather order details, consult troubleshooting guides and prepare a concise handover note for support specialists.",
      },
    ],
    integrationNotes: [
      "We keep architectures as simple as possible—if one well-designed step or rule solves the problem, we avoid unnecessary multi-agent complexity.",
      "Requires well-organised reference documents and clear definitions of each department's rules.",
    ],
    approachSteps: [
      {
        title: "Assess Workflow Complexity",
        detail: "Confirm whether the process truly warrants separated specialist agents.",
      },
      {
        title: "Define Agent Roles & Data Scopes",
        detail: "Document inputs, allowed data sources and expected outputs for each step.",
      },
      {
        title: "Build & Test Each Stage Independently",
        detail: "Verify each specialist step on its own before testing the combined workflow.",
      },
      {
        title: "Deploy with Staff Review Gates",
        detail: "Put clear human review points in place and monitor real operational behaviour.",
      },
    ],
    faqs: [
      {
        question: "Does every AI project need a multi-agent system?",
        answer: "No. Most business needs are solved more cleanly by a single focused assistant or rule-based automation. Multi-agent designs are useful mainly when a workflow combines several distinct tasks that need separate instructions and data permissions.",
      },
      {
        question: "How do humans stay in control when multiple agents are involved?",
        answer: "Standard workflow software—not the AI itself—controls the overall sequence, enforces step limits and routes final outputs to your staff for approval.",
      },
    ],
    relatedLinks: [
      {
        label: "Agentic AI & AI Agents",
        href: "/ai-solutions/agentic-ai-workflow-automation",
        description: "Single task-focused AI agents for everyday workflows.",
      },
      {
        label: "RAG & Business Knowledge Assistants",
        href: "/ai-solutions/rag-knowledge-assistants",
        description: "Ground agent workflows in approved company documents.",
      },
      {
        label: "AI Workflow Automation",
        href: "/ai-solutions/ai-workflow-automation",
        description: "Combine deterministic automation with AI steps.",
      },
    ],
  },

  "rag-knowledge-assistants": {
    slug: "rag-knowledge-assistants",
    routePath: "/ai-solutions/rag-knowledge-assistants",
    category: "AI Solutions",
    categoryHref: "/ai-solutions",
    title: "RAG & Business Knowledge Assistants",
    seoTitle: "RAG & AI Knowledge Assistant Development",
    seoDescription:
      "Custom Retrieval-Augmented Generation (RAG) business knowledge assistants—an AI chatbot trained on company documents so teams and customers find answers from approved files.",
    eyebrow: "AI Solutions · Knowledge Assistants (RAG)",
    headline: "Help Your Team Find Clear Answers from Your Own Business Documents",
    subheadline:
      "Retrieval-Augmented Generation (RAG) powers an AI chatbot trained on company documents—connecting AI search with your approved company manuals, SOPs, policies and product catalogues so answers are based on your business information and show where the details came from.",
    overviewParagraphs: [
      "In many organisations, valuable knowledge sits buried inside PDF manuals, product specification sheets, clinic protocols, HR policies and training folders. Staff interrupt senior colleagues repeatedly just to confirm basic details.",
      "A RAG knowledge assistant works in two plain steps: first, it searches your approved documents for the most relevant passages; second, it summarises an answer using those passages and displays source references so the reader can double-check the original page.",
    ],
    oversightCallout: {
      heading: "Source Grounding & Honest Boundaries",
      body: "No AI system can guarantee perfect accuracy on every question. That is why our knowledge assistants display direct links to the underlying source documents, respect user access permissions, and are configured to state clearly when an answer is not present in approved files.",
    },
    diagram: {
      title: "How a RAG Knowledge Assistant Works",
      subtitle:
        "Searching approved business documents first, then generating source-referenced answers.",
      highlights: [
        {
          label: "Approved Sources Only",
          detail: "Answers draw from documents, catalogues and SOPs selected by your business.",
        },
        {
          label: "Visible References",
          detail: "Shows which document or section was used so staff can verify details.",
        },
        {
          label: "Access Permissions",
          detail: "Users only receive answers from files their role is permitted to view.",
        },
      ],
      stages: [
        {
          label: "Staff or Customer Question",
          summary: "A user asks a plain-English question about a product spec, SOP or company policy.",
          tag: "QUESTION",
        },
        {
          label: "Document Search & Permission Filter",
          summary: "The system retrieves relevant sections from authorised company documents.",
          tag: "RETRIEVAL",
        },
        {
          label: "Answer with Source Links",
          summary: "Generates a clear summary alongside references to the original files.",
          tag: "GROUNDED ANSWER",
        },
      ],
    },
    challenges: [
      "New staff taking weeks to find answers across scattered policy PDFs, product binders and shared folders.",
      "Sales executives struggling to check technical product specifications, finishes or care instructions quickly during calls.",
      "Customer support teams answering the same policy and product questions repeatedly.",
      "Concern that general AI tools might invent answers unrelated to your company's actual rules.",
    ],
    capabilities: [
      {
        title: "Internal SOP & Policy Assistants",
        description: "Help employees look up operational procedures, HR policies and onboarding guides with source links.",
      },
      {
        title: "Product & Technical Specification Lookup",
        description: "Let sales and showroom teams query dimensions, finishes, usage guidelines and compatibility notes.",
      },
      {
        title: "Practitioner-Reviewed Reference Lookup",
        description: "Support clinicians or specialists in searching approved internal reference libraries—always under professional review.",
      },
      {
        title: "Role-Based Document Permissions",
        description: "Separate public product FAQs, dealer guides and management-only documents cleanly.",
      },
      {
        title: "Document Update & Management Tools",
        description: "Allow administrators to upload revised PDFs, catalogues or articles and retire outdated versions.",
      },
      {
        title: "Unanswered Question Visibility",
        description: "Highlight topics where approved documentation is missing so your team can fill content gaps.",
      },
    ],
    applicationsTitle: "Practical business uses for knowledge assistants",
    applications: [
      {
        title: "Stone, Tile & Manufacturing Catalogues",
        detail: "Answer trade and sales questions on material applications, maintenance guides and technical specifications.",
      },
      {
        title: "Enterprises & Multi-Branch Teams",
        detail: "Provide consistent operational guidance across branches without endless internal phone calls.",
      },
      {
        title: "Healthcare & Clinic Reference Libraries",
        detail: "Help staff locate administrative protocols and practitioner-approved educational material quickly.",
      },
    ],
    integrationNotes: [
      "Answer quality depends directly on keeping your underlying documents clear, current and free of conflicting versions.",
      "Can be embedded inside an internal web portal, custom CRM or customer support workspace.",
    ],
    approachSteps: [
      {
        title: "Review Your Document Collection",
        detail: "Inspect document formats, tables, update frequency and role-permission needs.",
      },
      {
        title: "Organise Indexing & Search",
        detail: "Structure how documents and product sheets are split and searched so tables and codes stay intact.",
      },
      {
        title: "Build Interface & Citation Display",
        detail: "Create a clean search/chat view showing clear source references alongside every response.",
      },
      {
        title: "Review Questions & Refine Sources",
        detail: "Test with real team questions and help establish a simple routine for keeping documents fresh.",
      },
    ],
    faqs: [
      {
        question: "What does RAG stand for and why is it useful for businesses?",
        answer: "RAG stands for Retrieval-Augmented Generation—often described in plain terms as a chatbot trained on company documents. Instead of relying on general internet memory, the AI first retrieves relevant pages from your own approved business documents and uses those pages to form an answer with source references.",
      },
      {
        question: "What happens if someone asks a question that is not in our documents?",
        answer: "We configure the assistant to say clearly when the approved documents do not contain the answer, rather than guessing—and optionally guide the user to contact your team.",
      },
    ],
    relatedLinks: [
      {
        label: "How Does a RAG Knowledge Assistant Work? (Guide)",
        href: "/insights/how-rag-knowledge-assistants-work",
        description: "Read our step-by-step plain-English explanation of RAG.",
      },
      {
        label: "Intelligent Document Processing",
        href: "/ai-solutions/intelligent-document-processing",
        description: "Extract structured fields from incoming business documents.",
      },
      {
        label: "Enterprises Industry Solutions",
        href: "/industries/enterprises",
        description: "Knowledge and workflow tools for multi-department organisations.",
      },
    ],
  },

  "conversational-ai-chatbots": {
    slug: "conversational-ai-chatbots",
    routePath: "/ai-solutions/conversational-ai-chatbots",
    category: "AI Solutions",
    categoryHref: "/ai-solutions",
    title: "Conversational AI & Chatbots",
    seoTitle: "Conversational AI & Business Chatbot Development",
    seoDescription:
      "Custom conversational AI assistants and business chatbots for customer enquiries, product guidance, lead capture and appointment requests.",
    eyebrow: "AI Solutions · Conversational AI",
    headline: "Helpful Conversational Assistants for Customer Enquiries and Bookings",
    subheadline:
      "Give website and portal visitors clear, polite assistance with common service questions, product exploration, appointment requests and structured enquiry capture—with smooth handover to your team.",
    overviewParagraphs: [
      "Traditional rigid menu bots often frustrate customers when their question does not match three pre-written buttons. At the same time, an unguided chatbot with no connection to your actual services is unhelpful.",
      "We design business chatbots grounded in your approved service information, product catalogue and enquiry workflows—making it clear to visitors that they are interacting with an AI assistant and offering an easy path to reach a human team member.",
    ],
    diagram: {
      title: "Customer Enquiry & Handover Flow",
      subtitle:
        "Answering everyday questions clearly while capturing structured leads for your team.",
      highlights: [
        {
          label: "Grounded Answers",
          detail: "Replies draw only from approved company FAQs, services and catalogue details.",
        },
        {
          label: "Structured Lead Capture",
          detail: "Collects contact details and requirements politely during the conversation.",
        },
        {
          label: "Human Handover",
          detail: "Transfers sensitive, complex or custom requests cleanly to your staff.",
        },
      ],
      stages: [
        {
          label: "Visitor Question on Website or Portal",
          summary: "A prospective customer asks about services, availability, materials or booking steps.",
          tag: "ENQUIRY",
        },
        {
          label: "Approved Knowledge & Guided Prompts",
          summary: "The assistant answers from verified content and asks helpful clarifying questions.",
          tag: "ASSISTANCE",
        },
        {
          label: "Appointment Request or Team Handover",
          summary: "Details are logged in your CRM or booking queue for prompt human follow-up.",
          tag: "HANDOVER",
        },
      ],
    },
    challenges: [
      "Prospective customers leaving your website when they have a quick question about services, locations or products.",
      "Front-desk and sales staff answering the same basic introductory questions dozens of times a day.",
      "Unstructured enquiry messages missing basic context like industry, requirement type or preferred contact details.",
    ],
    capabilities: [
      {
        title: "Website & Portal Enquiry Assistants",
        description: "Answer approved service, product and location questions naturally on desktop and mobile.",
      },
      {
        title: "Guided Lead & Requirement Capture",
        description: "Gather visitor contact details, project context and area of interest into your CRM.",
      },
      {
        title: "Appointment & Site-Visit Requests",
        description: "Help clinic visitors, salon clients or property buyers request suitable appointment slots.",
      },
      {
        title: "Product & Catalogue Guidance",
        description: "Point shoppers or trade buyers toward relevant product categories based on their stated use case.",
      },
      {
        title: "Clear Disclosure & Escalation",
        description: "Transparently identify the assistant and provide immediate telephone or staff callback options.",
      },
      {
        title: "Conversation Review & Content Tuning",
        description: "Admin views to review common visitor questions and keep approved answers up to date.",
      },
    ],
    applicationsTitle: "Where conversational assistants fit best",
    applications: [
      {
        title: "Clinics, Salons & Wellness Centres",
        detail: "Answer general administrative questions on timings, treatments offered and booking steps—without giving medical advice.",
      },
      {
        title: "Real Estate & Architecture",
        detail: "Share approved project details, capture buyer preferences and coordinate site-visit requests.",
      },
      {
        title: "E-commerce & Catalogue Businesses",
        detail: "Help buyers narrow down materials, sizes or product categories and connect with sales.",
      },
    ],
    integrationNotes: [
      "Connected to your CRM or enquiry workflow so captured leads are never stranded inside a chat log.",
      "In healthcare settings, assistants strictly handle administrative information and escalate all clinical questions to qualified staff.",
    ],
    approachSteps: [
      {
        title: "Map Real Customer Questions",
        detail: "Gather the genuine questions your receptionists and sales team hear every week.",
      },
      {
        title: "Define Approved Answers & Red Lines",
        detail: "Establish what the assistant may answer and which topics immediately trigger human handover.",
      },
      {
        title: "Build Widget & CRM Connection",
        detail: "Design a clean, accessible chat interface matched to your website brand and lead pipeline.",
      },
      {
        title: "Test & Refine Tone",
        detail: "Review sample conversations for warmth, accuracy and polite escalation.",
      },
    ],
    faqs: [
      {
        question: "How do you stop a business chatbot from inventing prices or policies?",
        answer: "We restrict the assistant to your approved service descriptions and catalogue data, instruct it never to guess unstated prices or terms, and route custom pricing enquiries directly to your team.",
      },
      {
        question: "Can visitors still call or fill out a regular form if they prefer?",
        answer: "Always. A conversational assistant should complement—never replace—clear telephone links and standard contact forms.",
      },
    ],
    relatedLinks: [
      {
        label: "AI Voice Agents",
        href: "/ai-solutions/ai-voice-agents",
        description: "Explore spoken telephone enquiry and routing assistants.",
      },
      {
        label: "RAG & Business Knowledge Assistants",
        href: "/ai-solutions/rag-knowledge-assistants",
        description: "Connect assistants to deeper company document libraries.",
      },
      {
        label: "Custom CRM Development",
        href: "/services/custom-crm-development",
        description: "Organise captured chat enquiries inside a tailored CRM.",
      },
    ],
  },

  "ai-voice-agents": {
    slug: "ai-voice-agents",
    routePath: "/ai-solutions/ai-voice-agents",
    category: "AI Solutions",
    categoryHref: "/ai-solutions",
    title: "AI Voice Agents",
    seoTitle: "AI Voice Agent Development for Business Enquiries",
    seoDescription:
      "Explore custom AI voice agents and AI receptionist workflows for customer enquiries, call routing, appointment booking and lead qualification with clear consent and human handover.",
    eyebrow: "AI Solutions · Voice Assistants",
    headline: "Spoken AI Assistants for Call Routing, Bookings and Enquiries",
    subheadline:
      "When phone lines are busy or callers ring outside office hours, a thoughtfully designed AI voice agent—acting as an overflow AI receptionist—can greet callers transparently, answer basic approved questions, capture callback details or route urgent calls to staff.",
    overviewParagraphs: [
      "Phone calls remain the primary way many customers in India and internationally reach clinics, showrooms, property offices and service businesses. When receptionists are occupied with walk-in visitors, incoming calls can go unanswered.",
      "Navkriti AI helps businesses explore and build voice assistants for clearly bounded administrative call flows—always considering caller transparency, consent, language needs and straightforward transfer to a real person.",
    ],
    oversightCallout: {
      heading: "Consent, Privacy, Language & Human Handover",
      body: "Voice assistants must inform callers clearly when they are speaking with an automated assistant and obtain appropriate consent if calls are recorded or transcribed. Spoken accents, background noise and regional language preferences require careful testing, and callers should always have a direct way to request a human team member.",
    },
    diagram: {
      title: "Responsible AI Voice Call Flow",
      subtitle:
        "Greeting callers transparently, handling routine requests and transferring cleanly to staff.",
      highlights: [
        {
          label: "Clear Greeting",
          detail: "Transparently introduces the assistant and explains any recording or note-taking.",
        },
        {
          label: "Focused Call Tasks",
          detail: "Handles routine hours/location FAQs, callback notes or appointment requests.",
        },
        {
          label: "Live Transfer",
          detail: "Hands urgent, sensitive or complex callers over to human staff.",
        },
      ],
      stages: [
        {
          label: "Incoming or Overflow Call",
          summary: "Caller hears a polite, transparent greeting in the configured language.",
          tag: "GREETING",
        },
        {
          label: "Enquiry Capture or Slot Check",
          summary: "Collects caller name, purpose and preferred time or answers approved administrative FAQs.",
          tag: "VOICE FLOW",
        },
        {
          label: "Human Transfer or CRM Callback Note",
          summary: "Transfers live during working hours or logs a structured callback summary for your team.",
          tag: "HANDOVER",
        },
      ],
    },
    challenges: [
      "Reception desks missing phone enquiries during peak clinic, salon or showroom hours.",
      "After-hours callers hanging up without leaving structured details for a morning callback.",
      "Staff spending repetitive call time sharing basic directions, timings or department routing.",
    ],
    capabilities: [
      {
        title: "Overflow & After-Hours Call Capture",
        description: "Greet callers politely when staff are unavailable and log structured callback notes in your CRM.",
      },
      {
        title: "Appointment Booking & Rescheduling Intake",
        description: "Check available calendar windows or capture preferred appointment times for confirmation.",
      },
      {
        title: "Lead Qualification & Department Routing",
        description: "Understand what the caller is looking for and transfer them to the appropriate desk or branch.",
      },
      {
        title: "Structured Call Summaries",
        description: "Provide receptionists or sales coordinators with concise call notes so callers do not have to repeat themselves.",
      },
      {
        title: "Consent & Telecom Compliance Controls",
        description: "Configure clear announcements, opt-outs and data retention rules aligned with applicable regulations.",
      },
      {
        title: "Language & Pronunciation Tuning",
        description: "Assess suitability across English and supported Indian or international languages for your caller base.",
      },
    ],
    applicationsTitle: "Practical scenarios for voice assistants",
    applications: [
      {
        title: "Clinics, Dental Practices & Salons",
        detail: "Capture appointment requests and administrative enquiries while directing urgent clinical concerns to staff.",
      },
      {
        title: "Real Estate & Property Enquiries",
        detail: "Log caller interest, preferred property type and callback windows from campaign enquiries.",
      },
      {
        title: "Service & Distribution Desks",
        detail: "Route trade callers to sales, dispatch or accounts and log out-of-hours messages cleanly.",
      },
    ],
    integrationNotes: [
      "Requires telephony integration and compliance with applicable telecom and call-consent rules in your region.",
      "We recommend starting with inbound overflow or callback capture before expanding to broader call flows.",
    ],
    approachSteps: [
      {
        title: "Review Call Types & Suitability",
        detail: "Identify which everyday calls are routine enough for voice assistance and which must go straight to humans.",
      },
      {
        title: "Script Guardrails, Consent & Languages",
        detail: "Design clear greetings, language handling and immediate human-transfer triggers.",
      },
      {
        title: "Telephony & CRM Integration",
        detail: "Connect call flows with your calendar or CRM and test across varied phone conditions.",
      },
      {
        title: "Pilot Review & Ongoing Tuning",
        detail: "Monitor caller experience closely with your reception or sales team.",
      },
    ],
    faqs: [
      {
        question: "Should an AI voice agent replace our human receptionists?",
        answer: "No. Personal human warmth matters greatly, especially in healthcare, hospitality and high-value sales. An AI receptionist or voice agent works best as a helpful backup when lines are busy or closed, and for routing routine administrative calls.",
      },
      {
        question: "How are privacy and consent handled on voice calls?",
        answer: "Callers should be informed clearly at the start of the call that they are speaking with an AI assistant and notified if transcription is used, with a simple option to speak directly with staff or request a callback.",
      },
    ],
    relatedLinks: [
      {
        label: "How AI Voice Assistants Support Enquiries (Insights)",
        href: "/insights/what-businesses-should-consider-before-adopting-ai",
        description: "Read practical considerations before adopting customer-facing AI.",
      },
      {
        label: "Conversational AI & Chatbots",
        href: "/ai-solutions/conversational-ai-chatbots",
        description: "Text-based enquiry and booking assistants for websites.",
      },
      {
        label: "Custom CRM Development",
        href: "/services/custom-crm-development",
        description: "Keep phone enquiries and callback queues organised.",
      },
    ],
  },

  "ai-workflow-automation": {
    slug: "ai-workflow-automation",
    routePath: "/ai-solutions/ai-workflow-automation",
    category: "AI Solutions",
    categoryHref: "/ai-solutions",
    title: "AI Workflow Automation",
    seoTitle: "AI Workflow Automation Solutions",
    seoDescription:
      "Combine structured business process automation with practical AI steps to classify enquiries, summarise documents and route daily operational tasks.",
    eyebrow: "AI Solutions · Workflow Automation",
    headline: "Combine Reliable Business Rules with Targeted AI Workflow Steps",
    subheadline:
      "Standard automation stalls whenever an email, PDF or customer message arrives in an unpredictable format. AI workflow automation bridges that gap—turning unstructured inputs into clean, reviewable workflow steps.",
    overviewParagraphs: [
      "Most real-world workflows mix unstructured communication (emails, scanned documents, free-text notes) with structured actions (creating a CRM task, preparing a quote draft, notifying a branch manager).",
      "We design hybrid workflows where AI handles only the unstructured interpretation step—such as classifying an enquiry or extracting key details—while dependable software rules govern routing, permissions and approvals.",
    ],
    diagram: {
      title: "Hybrid Rule + AI Workflow",
      subtitle:
        "Turning unstructured everyday inputs into organised, reviewable business actions.",
      highlights: [
        {
          label: "Unstructured Intake",
          detail: "Reads free-text enquiries, notes or uploaded documents.",
        },
        {
          label: "Rule-Based Routing",
          detail: "Applies your exact business rules for assignment and priority.",
        },
        {
          label: "Staff Visibility",
          detail: "Queues unclear or high-importance items for human confirmation.",
        },
      ],
      stages: [
        {
          label: "Incoming Email, Form or Document",
          summary: "Information arrives in varied wording or file formats.",
          tag: "INTAKE",
        },
        {
          label: "AI Classification & Field Extraction",
          summary: "Identifies intent, key details and missing information.",
          tag: "INTERPRETATION",
        },
        {
          label: "Structured Task & Approval",
          summary: "Creates an organised CRM/operations record for your team to review and complete.",
          tag: "ACTION",
        },
      ],
    },
    challenges: [
      "Enquiries and distributor requests arriving in free-form text that standard rule filters cannot sort cleanly.",
      "Staff manually reading long message threads just to assign a ticket or log a requirement.",
      "Delays between receiving customer documents and creating structured internal tasks.",
    ],
    capabilities: [
      {
        title: "Intelligent Enquiry Classification",
        description: "Categorise incoming enquiries by product line, branch, urgency or department.",
      },
      {
        title: "Meeting & Call Note Structuring",
        description: "Turn rough sales or consultation notes into tidy action items and CRM fields.",
      },
      {
        title: "Document-to-Task Pipelines",
        description: "Extract key fields from uploaded forms or purchase requests and route them into approval queues.",
      },
      {
        title: "Draft Response Preparation",
        description: "Prepare context-aware draft replies for staff to review, adjust and send.",
      },
      {
        title: "Exception & Confidence Routing",
        description: "Automatically flag incomplete or ambiguous items for manual attention.",
      },
      {
        title: "Audit Trails & Admin Controls",
        description: "Keep a clear record of original inputs, extracted fields and staff edits.",
      },
    ],
    applicationsTitle: "Everyday operations supported by AI workflows",
    applications: [
      {
        title: "Sales & Partner Desks",
        detail: "Turn inbound trade enquiries and requirement lists into structured quotation tasks.",
      },
      {
        title: "Operations & Administration",
        detail: "Sort supplier documents, internal requests and recurring operational updates.",
      },
      {
        title: "Customer Support Teams",
        detail: "Group incoming issues by topic and attach relevant knowledge references for faster human replies.",
      },
    ],
    integrationNotes: [
      "Works alongside your custom CRM, ERP modules or existing business applications via APIs.",
      "We keep financial calculations, tax logic and access permissions in deterministic code—never left to AI guesswork.",
    ],
    approachSteps: [
      {
        title: "Map Bottlenecks in Your Current Flow",
        detail: "Pinpoint where unstructured messages or documents slow down an otherwise clear process.",
      },
      {
        title: "Design Structured Output Fields",
        detail: "Define the exact fields, categories and validation checks needed downstream.",
      },
      {
        title: "Build Workflow & Review Interface",
        detail: "Connect intake, AI extraction, routing rules and staff confirmation screens.",
      },
      {
        title: "Test & Tune on Real Examples",
        detail: "Verify behaviour across varied wording and document layouts before everyday use.",
      },
    ],
    faqs: [
      {
        question: "How is AI workflow automation different from Agentic AI?",
        answer: "AI workflow automation follows a fixed, predefined sequence of steps where AI assists specific nodes (like classifying text or extracting fields). Agentic AI gives an assistant slightly more flexibility to choose which approved lookup tools to call to complete a bounded task.",
      },
      {
        question: "What happens if an incoming message is unclear or incomplete?",
        answer: "Rather than guessing missing details, the workflow flags the item in a review queue so a team member can clarify directly with the customer.",
      },
    ],
    relatedLinks: [
      {
        label: "Business Process Automation",
        href: "/services/business-process-automation",
        description: "Explore rule-based operational automation services.",
      },
      {
        label: "Intelligent Document Processing",
        href: "/ai-solutions/intelligent-document-processing",
        description: "Deep dive into extracting structured data from business files.",
      },
      {
        label: "Agentic AI & AI Agents",
        href: "/ai-solutions/agentic-ai-workflow-automation",
        description: "Explore task-focused AI agents with tool permissions.",
      },
    ],
  },

  "generative-ai-applications": {
    slug: "generative-ai-applications",
    routePath: "/ai-solutions/generative-ai-applications",
    category: "AI Solutions",
    categoryHref: "/ai-solutions",
    title: "Generative AI Applications",
    seoTitle: "Custom Generative AI Application Development",
    seoDescription:
      "Practical generative AI applications for business drafting, summarisation, catalogue enrichment and internal communication built by Navkriti AI.",
    eyebrow: "AI Solutions · Generative AI",
    headline: "Practical Generative AI Tools for Drafting, Summarising and Organising",
    subheadline:
      "Help your teams prepare structured proposals, product descriptions, meeting recaps and internal briefs faster—using controlled templates grounded in your business data and reviewed by your staff.",
    overviewParagraphs: [
      "Teams across sales, merchandising, operations and administration spend considerable time writing repetitive summaries, formatting product descriptions or compiling briefing notes from existing records.",
      "We build focused generative AI tools directly inside your business workspace so staff can generate helpful first drafts from structured inputs—without pasting company information into unmanaged public websites.",
    ],
    diagram: {
      title: "Controlled Drafting & Review Workspace",
      subtitle:
        "Using structured business records and brand guidelines to prepare human-reviewed drafts.",
      highlights: [
        {
          label: "Structured Inputs",
          detail: "Draws from actual product attributes, project notes or approved templates.",
        },
        {
          label: "Consistent Tone",
          detail: "Follows your company's terminology, formatting and style rules.",
        },
        {
          label: "Mandatory Editing",
          detail: "Outputs stay as editable drafts until approved by a team member.",
        },
      ],
      stages: [
        {
          label: "Select Record or Notes",
          summary: "A staff member selects a product SKU, project enquiry or consultation summary.",
          tag: "SOURCE DATA",
        },
        {
          label: "Template-Guided Draft Generation",
          summary: "Generates a structured draft following your approved format and terminology.",
          tag: "DRAFTING",
        },
        {
          label: "Human Review, Edit & Publish",
          summary: "Your team reviews facts, refines phrasing and approves the final output.",
          tag: "APPROVAL",
        },
      ],
    },
    challenges: [
      "Merchandising teams struggling to write clear, consistent descriptions across hundreds of catalogue items.",
      "Sales and consulting teams spending evenings formatting repetitive proposal summaries or visit recaps.",
      "Inconsistent tone and missing details when multiple staff draft customer communications manually.",
    ],
    capabilities: [
      {
        title: "Catalogue & Product Copy Assistance",
        description: "Turn raw material attributes, dimensions and usage notes into clear, consistent product listings for review.",
      },
      {
        title: "Proposal & Quotation Cover Briefs",
        description: "Assemble structured requirement summaries alongside your deterministic pricing tables.",
      },
      {
        title: "Consultation & Meeting Recaps",
        description: "Organise rough call notes into clear internal summaries and action checklists.",
      },
      {
        title: "Customer Follow-Up Templates",
        description: "Draft polite, context-aware follow-up emails or messages for staff to check before sending.",
      },
      {
        title: "Multilingual Content Adaptation",
        description: "Assist bilingual teams in preparing draft translations of approved business communications for human review.",
      },
      {
        title: "Role & Data Privacy Controls",
        description: "Keep company drafts and templates inside your managed application environment.",
      },
    ],
    applicationsTitle: "Where generative drafting assists teams",
    applications: [
      {
        title: "E-commerce, Stone & Interior Catalogues",
        detail: "Organise technical product attributes into readable specifications for buyers and architects.",
      },
      {
        title: "Real Estate & B2B Sales",
        detail: "Prepare clear property summaries, site-visit recaps and tailored client follow-up notes.",
      },
      {
        title: "Enterprise Internal Operations",
        detail: "Summarise long internal threads, policy updates and project handovers for busy managers.",
      },
    ],
    integrationNotes: [
      "Generative AI should assist human authors rather than publish unreviewed claims automatically.",
      "Works best when paired with structured product fields or approved reference documents.",
    ],
    approachSteps: [
      {
        title: "Identify High-Effort Writing Tasks",
        detail: "Review where your staff spend repetitive time drafting or reformatting routine text.",
      },
      {
        title: "Define Templates & Factual Constraints",
        detail: "Ensure drafts stick strictly to supplied attributes without inventing extra specifications.",
      },
      {
        title: "Embed Editor & Approval Flow",
        detail: "Build side-by-side source and draft editing inside your portal or CRM.",
      },
      {
        title: "Team Feedback & Style Tuning",
        detail: "Adjust tone and structure until drafts feel natural to your team.",
      },
    ],
    faqs: [
      {
        question: "Will generative AI publish content to our website automatically?",
        answer: "We advise against unreviewed auto-publishing. Our tools create structured drafts inside an editor so your team always verifies accuracy and tone before anything goes live.",
      },
      {
        question: "How do you prevent the tool from inventing product features?",
        answer: "We bind generation strictly to the structured product fields or approved notes supplied for that item and highlight any missing attributes for staff to fill in.",
      },
    ],
    relatedLinks: [
      {
        label: "RAG & Business Knowledge Assistants",
        href: "/ai-solutions/rag-knowledge-assistants",
        description: "Ground answers and summaries in approved company documents.",
      },
      {
        label: "AI-Powered Application Development",
        href: "/services/ai-powered-application-development",
        description: "Embed drafting and search tools inside custom software.",
      },
      {
        label: "AI Evaluation & Governance",
        href: "/ai-solutions/ai-evaluation-governance",
        description: "Review quality, permissions and responsible AI use.",
      },
    ],
  },

  "ai-evaluation-governance": {
    slug: "ai-evaluation-governance",
    routePath: "/ai-solutions/ai-evaluation-governance",
    category: "AI Solutions",
    categoryHref: "/ai-solutions",
    title: "AI Evaluation & Governance",
    seoTitle: "AI Evaluation, Testing & Governance Services",
    seoDescription:
      "Review AI behaviour, define data permissions, establish human oversight checkpoints and manage operational risk with Navkriti AI.",
    eyebrow: "AI Solutions · Testing & Governance",
    headline: "Practical Testing, Permissions and Human Oversight for Business AI",
    subheadline:
      "Adopting AI responsibly means knowing how an assistant behaves on difficult questions, restricting what data it can see, and keeping people in charge of important decisions.",
    overviewParagraphs: [
      "Many organisations hesitate to deploy AI—or pull back after an early trial—because nobody tested how the tool responds to incomplete questions, sensitive topics or permission boundaries.",
      "Navkriti AI helps businesses set up practical, plain-sense governance: representative test question sets, role-based access rules, clear user disclosures, human review queues and periodic quality checks.",
    ],
    oversightCallout: {
      heading: "Honest Risk Management, Not Absolute Guarantees",
      body: "No AI governance process eliminates every possible mistake. Good governance reduces risk by narrowing what AI is asked to do, checking behaviour against realistic test cases, enforcing strict software permissions, and ensuring humans review consequential actions.",
    },
    diagram: {
      title: "Practical AI Governance Lifecycle",
      subtitle:
        "Defining boundaries, testing realistic cases and maintaining ongoing human review.",
      highlights: [
        {
          label: "Access Boundaries",
          detail: "Clear rules on which documents, APIs and user roles AI features may touch.",
        },
        {
          label: "Scenario Testing",
          detail: "Reviewing responses against everyday, ambiguous and off-limits prompts.",
        },
        {
          label: "Human Review",
          detail: "Ongoing audit logs, feedback buttons and escalation workflows.",
        },
      ],
      stages: [
        {
          label: "Use-Case Risk & Permission Review",
          summary: "Classify whether an AI feature is internal-only, staff-reviewed or customer-facing.",
          tag: "POLICY",
        },
        {
          label: "Pre-Launch Scenario Evaluation",
          summary: "Test realistic questions, edge cases and refusal boundaries with your domain team.",
          tag: "TESTING",
        },
        {
          label: "Live Oversight & Periodic Review",
          summary: "Inspect flagged interactions, update approved sources and refine guardrails.",
          tag: "GOVERNANCE",
        },
      ],
    },
    challenges: [
      "Unclear policies on what business or customer information may be used with AI tools.",
      "Difficulty checking whether changes to documents or prompts improved or worsened answers.",
      "Lack of visibility into how customer-facing assistants handle unusual or sensitive questions.",
      "Need for sensible clinical, financial or operational red lines that AI assistants must never cross.",
    ],
    capabilities: [
      {
        title: "Business Test-Case Suites",
        description: "Assemble practical collections of real business questions and edge cases to review AI behaviour before updates.",
      },
      {
        title: "Role & Permission Architecture",
        description: "Enforce document-level and API-level permissions in deterministic application code.",
      },
      {
        title: "Refusal & Escalation Rules",
        description: "Configure clear topics—such as medical advice, legal commitments or custom discounts—where AI declines and hands over to staff.",
      },
      {
        title: "Interaction Logging & Feedback Tools",
        description: "Give staff simple ways to flag unhelpful outputs so prompts and source documents can be improved.",
      },
      {
        title: "Privacy & Sensitive-Data Handling",
        description: "Avoid sending unnecessary personal or confidential records to external services and define sensible retention rules.",
      },
      {
        title: "Team Guidelines & Acceptable Use",
        description: "Help leadership draft straightforward internal guidelines for how staff use AI tools day to day.",
      },
    ],
    applicationsTitle: "Where governance matters most",
    applications: [
      {
        title: "Healthcare & Clinic Workflows",
        detail: "Ensure tools stay strictly administrative or practitioner-reviewed, never offering autonomous diagnosis or treatment advice.",
      },
      {
        title: "Customer-Facing Chat & Voice Assistants",
        detail: "Verify polite tone, transparent disclosure and refusal to invent pricing or contractual commitments.",
      },
      {
        title: "Enterprise Knowledge & Agent Systems",
        detail: "Confirm that department-level permissions and approval gates work reliably across roles.",
      },
    ],
    integrationNotes: [
      "Built into our custom AI development process and also available as an advisory review for existing initiatives.",
      "Focuses on actionable operational controls rather than theoretical paperwork.",
    ],
    approachSteps: [
      {
        title: "Map Data Sensitivity & Impact",
        detail: "Review who uses the AI feature, what data it accesses and what happens if an output is wrong.",
      },
      {
        title: "Define Guardrails & Test Scenarios",
        detail: "Work with your subject-matter experts to write realistic test prompts and expected boundaries.",
      },
      {
        title: "Implement Technical Controls",
        detail: "Add permission filters, approval queues, source citations and review logs.",
      },
      {
        title: "Establish Ongoing Review Habits",
        detail: "Set up a lightweight routine for your team to inspect flagged logs and update approved content.",
      },
    ],
    faqs: [
      {
        question: "Does AI evaluation mean AI will never make an error?",
        answer: "No. Evaluation helps catch weaknesses early and measure whether updates behave sensibly, which is why we always pair evaluation with clear source links and human oversight where accuracy is critical.",
      },
      {
        question: "Do small and mid-sized businesses also need AI governance?",
        answer: "Yes, in a practical, right-sized form—such as deciding what data an assistant may read, ensuring it never quotes unauthorized discounts, and having staff review important outputs.",
      },
    ],
    relatedLinks: [
      {
        label: "What Businesses Should Consider Before Adopting AI",
        href: "/insights/what-businesses-should-consider-before-adopting-ai",
        description: "Read our practical checklist for business owners and leaders.",
      },
      {
        label: "AI Readiness Assessment",
        href: "/ai-consulting/ai-readiness-assessment",
        description: "Review your workflows, data and governance readiness.",
      },
      {
        label: "Agentic AI & AI Agents",
        href: "/ai-solutions/agentic-ai-workflow-automation",
        description: "See how permissions and approvals work in AI agents.",
      },
    ],
  },
};
