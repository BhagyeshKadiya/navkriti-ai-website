export interface InsightSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface InsightArticle {
  slug: string;
  category: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  keyTakeaways: string[];
  sections: InsightSection[];
  relatedLinks: { label: string; href: string }[];
}

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: "what-is-agentic-ai-and-how-businesses-use-it",
    category: "AI Concepts Explained",
    title: "What Is Agentic AI and How Can Businesses Use AI Agents Practically?",
    seoTitle: "What Is Agentic AI? Practical Business Guide",
    seoDescription:
      "A plain-English guide for business owners and decision-makers explaining what Agentic AI is, how AI agents differ from chatbots and where human oversight matters.",
    excerpt:
      "Understand the practical difference between a simple chatbot and a task-focused AI agent—and how permissions, connected software and human approvals keep business workflows safe.",
    keyTakeaways: [
      "A standard chatbot replies to single questions; an AI agent works through a bounded multi-step task using approved tools.",
      "Business AI agents should operate within strict permissions and pause for human approval on external or financial actions.",
      "Simple rule-based automation is still preferable whenever inputs and steps are completely predictable.",
    ],
    sections: [
      {
        heading: "What does Agentic AI mean in everyday business language?",
        paragraphs: [
          "Most people have used a conversational AI tool where you type a question and receive a written reply. While useful for quick explanations, that interaction stops at text.",
          "Agentic AI refers to an AI assistant designed around a defined business task. Within rules set by your organisation, an AI agent can read an incoming request, look up relevant details across approved software records, organise structured fields and prepare a next action—such as creating a follow-up task or drafting a reply for a coordinator to review.",
        ],
      },
      {
        heading: "How an AI agent differs from basic rule automation",
        paragraphs: [
          "Traditional business automation follows strict 'if-this-then-that' rules. For example, when a customer submits a website form with a dropdown choice, software can route that record immediately to the right desk. Where inputs are already structured, rule automation is simple and dependable.",
          "AI agents become helpful when real-world work arrives in unstructured formats—such as varied customer emails, free-text enquiry notes or multi-page supplier PDFs—that need interpretation before structured software rules take over.",
        ],
      },
      {
        heading: "Practical business examples with human oversight",
        paragraphs: [
          "Across commercial, enterprise and service businesses, well-scoped AI agents commonly support internal preparation rather than unsupervised decision-making:",
        ],
        bullets: [
          "Lead & enquiry preparation: Reading an incoming trade enquiry, matching relevant catalogue categories and preparing a concise brief for a sales executive.",
          "Internal desk support: Looking up order status, policy documents and previous ticket notes so support staff can reply with complete context.",
          "Document & task triage: Extracting key details from uploaded forms or purchase requests and placing them in the appropriate manager's approval queue.",
        ],
      },
      {
        heading: "Permissions, approvals and sensible boundaries",
        paragraphs: [
          "Giving an AI system broad, unrestricted access to company databases or customer messaging channels introduces unnecessary risk. Responsible implementation relies on three plain safeguards: least-privilege API permissions, mandatory human sign-off before sending external commitments or altering financial records, and clear escalation rules whenever an enquiry is ambiguous.",
        ],
      },
    ],
    relatedLinks: [
      {
        label: "Agentic AI & AI Agents",
        href: "/ai-solutions/agentic-ai-workflow-automation",
      },
      {
        label: "AI Evaluation & Governance",
        href: "/ai-solutions/ai-evaluation-governance",
      },
      {
        label: "Business Process Automation",
        href: "/services/business-process-automation",
      },
    ],
  },

  {
    slug: "how-rag-knowledge-assistants-work",
    category: "Knowledge & Documents",
    title: "How Does a RAG Knowledge Assistant Work with Company Documents?",
    seoTitle: "How RAG Knowledge Assistants Work for Businesses",
    seoDescription:
      "Learn what Retrieval-Augmented Generation (RAG) means in plain English, how business knowledge assistants use approved company documents and why source links matter.",
    excerpt:
      "Learn how Retrieval-Augmented Generation searches your approved manuals, catalogues and SOPs first so staff can verify every answer against the original document.",
    keyTakeaways: [
      "RAG stands for Retrieval-Augmented Generation—searching your approved files first before summarising an answer.",
      "Showing document and section references lets staff verify important details directly.",
      "Assistant usefulness depends on keeping company documents current, organised and permission-controlled.",
    ],
    sections: [
      {
        heading: "Why general AI tools struggle with company-specific questions",
        paragraphs: [
          "General-purpose AI tools do not know your internal operating procedures, your current product catalogue finishes, your showroom policies or your clinic's administrative checklists. If asked without context, a general tool may guess generic advice that contradicts how your business actually works.",
        ],
      },
      {
        heading: "The two steps inside a RAG knowledge assistant",
        paragraphs: [
          "Retrieval-Augmented Generation solves that gap using a straightforward two-step process:",
        ],
        bullets: [
          "Step 1 — Retrieval: When a user asks a question, the software searches only the approved documents their user role is allowed to access—finding the specific paragraphs, product sheets or policy sections that match.",
          "Step 2 — Grounded Generation: The assistant summarises a clear answer using those retrieved passages and displays links to the exact source files so the reader can inspect the original wording.",
        ],
      },
      {
        heading: "Where businesses apply knowledge assistants",
        paragraphs: [
          "Sales executives in stone, tile or manufacturing companies use knowledge assistants to check care guidelines, finishes and technical specifications quickly. Multi-branch enterprises use them so new employees can find HR and operational SOPs without interrupting managers. Healthcare practices use them strictly for internal administrative protocols or practitioner-reviewed reference lookup.",
        ],
      },
      {
        heading: "Important limitations to keep in mind",
        paragraphs: [
          "No RAG system produces flawless answers on every possible question. If two uploaded company PDFs contain outdated, conflicting instructions, the assistant will reflect that confusion. Organising clear master documents, enforcing role permissions and instructing the assistant to state openly when a topic is not covered in approved files are essential parts of setup.",
        ],
      },
    ],
    relatedLinks: [
      {
        label: "RAG & Business Knowledge Assistants",
        href: "/ai-solutions/rag-knowledge-assistants",
      },
      {
        label: "Enterprises Industry Solutions",
        href: "/industries/enterprises",
      },
      {
        label: "Intelligent Document Processing",
        href: "/ai-solutions/intelligent-document-processing",
      },
    ],
  },

  {
    slug: "custom-software-vs-ready-made-software",
    category: "Software Planning",
    title: "Custom Software vs Ready-Made Software: How to Decide What Fits Your Business",
    seoTitle: "Custom Software vs Off-the-Shelf Software Guide",
    seoDescription:
      "Compare custom software development and ready-made off-the-shelf tools practically so you can decide what suits your workflows, team and long-term plans.",
    excerpt:
      "Both ready-made subscriptions and custom-built applications have a rightful place. Here is a practical way to decide which approach fits your daily operations.",
    keyTakeaways: [
      "Ready-made software works well for standardised tasks such as email, payroll or statutory accounting.",
      "Custom software shines when your competitive strength or daily workflow differs from generic templates.",
      "Many businesses combine both—keeping standard accounting while building custom operational, CRM or catalogue tools.",
    ],
    sections: [
      {
        heading: "When ready-made software is the sensible choice",
        paragraphs: [
          "If a workflow is virtually identical across thousands of companies—such as standard office documents, basic bookkeeping or statutory tax filing—buying an established off-the-shelf tool is usually practical and sensible. There is rarely a business reason to reinvent standard utilities from scratch.",
        ],
      },
      {
        heading: "Signs your business has outgrown generic tools",
        paragraphs: [
          "Operational friction usually shows up when you try to force a distinctive business model into a generic subscription tool:",
        ],
        bullets: [
          "Your staff maintain parallel spreadsheets and messaging groups because the software misses key industry fields—like stone slab dimensions, multi-sitting clinic schedules or broker attributions.",
          "Employees feel overwhelmed by dozens of irrelevant menus and stop updating records consistently.",
          "Per-user subscription fees make it expensive to give occasional field staff, dealers or branch coordinators basic access.",
          "Two or three disconnected tools require repetitive manual data copying every afternoon.",
        ],
      },
      {
        heading: "How a hybrid, phased approach works in practice",
        paragraphs: [
          "Choosing custom software does not mean replacing everything overnight. Many organisations keep their familiar accounting software in place while developing a focused custom CRM, dealer portal, clinic scheduling platform or inventory system designed around how their front-line team actually works—connected cleanly where needed.",
        ],
      },
    ],
    relatedLinks: [
      {
        label: "Custom Software Development",
        href: "/services/custom-software-development",
      },
      {
        label: "Custom CRM Development",
        href: "/services/custom-crm-development",
      },
      {
        label: "Application Modernisation",
        href: "/services/application-modernisation",
      },
    ],
  },

  {
    slug: "ai-visualizers-and-visual-search-for-marble-and-stone",
    category: "Industry Spotlight",
    title: "How AI Visualizers and Visual Similarity Search Support Marble and Stone Businesses",
    seoTitle: "AI Visualizers & Visual Search for Marble & Stone",
    seoDescription:
      "Explore how marble, granite, quartz and tile businesses use AI surface visualizers, visual similarity search and slab catalogues to support buyers and architects.",
    excerpt:
      "See how stone showrooms, processors and tile brands help homeowners, architects and dealers explore surfaces digitally and connect shortlists with yard inventory.",
    keyTakeaways: [
      "Surface visualizers help buyers preview marble, quartz and tiles across floors, walls and countertops during early exploration.",
      "Visual similarity search lets architects upload moodboard images to find visually related items in your catalogue.",
      "Digital previews support shortlisting and always pair with physical sample or slab inspection before final purchase.",
    ],
    sections: [
      {
        heading: "Why buying stone and tiles is uniquely visual",
        paragraphs: [
          "Standing in front of a vertical marble slab in a yard—or looking at a small square swatch online—makes it hard for homeowners and commercial buyers to picture how veining movement, colour warmth and grout joints will feel across an entire room.",
          "At the same time, interior designers and architects frequently share inspiration photographs from moodboards without knowing a showroom's internal lot names.",
        ],
      },
      {
        heading: "Role of AI surface visualizers and bookmatch previews",
        paragraphs: [
          "An AI surface visualizer lets visitors select stone slabs or tiles from your digital catalogue and preview them across curated room scenes or uploaded space photographs—including conceptual two-slab or four-slab bookmatch layouts for feature walls.",
          "Because natural stone varies from block to block and screens display colours differently under varied room lighting, visualizers are presented clearly as an exploration aid rather than an exact guarantee of installed appearance.",
        ],
      },
      {
        heading: "Connecting visual discovery with catalogues, inventory and CRM",
        paragraphs: [
          "Visual tools become far more useful for a stone business when connected to daily operations:",
        ],
        bullets: [
          "AI Visual Similarity Search: Upload a reference photo and filter matching catalogue items by stone category, finish or thickness.",
          "Showroom QR lookup: Scan a physical bundle or sample board to open product specs and room application views on a tablet.",
          "Trade & CRM handover: Save shortlisted slabs to an architect project board or send a structured enquiry straight to your sales team.",
        ],
      },
    ],
    relatedLinks: [
      {
        label: "Marble, Stone & Tiles Industry",
        href: "/industries/marble-stone-tiles",
      },
      {
        label: "AI Visualizers",
        href: "/ai-solutions/ai-visualizers",
      },
      {
        label: "AI Visual Similarity Search",
        href: "/ai-solutions/ai-visual-similarity-search",
      },
    ],
  },

  {
    slug: "what-businesses-should-consider-before-adopting-ai",
    category: "Technology Consulting",
    title: "What Should Businesses Consider Before Adopting AI?",
    seoTitle: "What to Consider Before Adopting AI in Your Business",
    seoDescription:
      "A practical consultation checklist covering problem clarity, data readiness, permissions, human oversight and when standard software is simpler than AI.",
    excerpt:
      "Before investing in AI tools, walking through five practical business questions helps separate genuinely useful opportunities from unnecessary complexity.",
    keyTakeaways: [
      "Start with the operational bottleneck, not with a desire to use AI for its own sake.",
      "Check whether underlying product catalogues, documents and workflows are organised enough.",
      "Plan role permissions, customer transparency and human review before launch.",
    ],
    sections: [
      {
        heading: "1. Start with the business challenge, not the label",
        paragraphs: [
          "The best starting question is never 'Where can we put AI?'—it is 'Where does our team or customer experience repeated friction today?' Sometimes the cleanest answer is a well-designed custom CRM, a clear booking calendar or an API connection between two existing tools.",
        ],
      },
      {
        heading: "2. Check the state of your underlying information",
        paragraphs: [
          "AI assistants rely on the information you feed them. A product discovery assistant needs accurate catalogue photos and attributes; an internal knowledge assistant needs current, non-conflicting SOP documents. Reviewing and tidying those records first makes every downstream tool far more dependable.",
        ],
      },
      {
        heading: "3. Decide where human review is non-negotiable",
        paragraphs: [
          "Different workflows carry very different levels of sensitivity:",
        ],
        bullets: [
          "Low-risk assistance: Suggesting catalogue tags, drafting internal meeting summaries or helping staff search company manuals.",
          "Human-approved actions: Customer quotations, purchase order confirmations and external communications should pause for staff confirmation.",
          "Strict professional boundaries: In clinics and healthcare practices, software and AI must remain administrative or practitioner-reviewed—never making autonomous clinical or diagnostic decisions.",
        ],
      },
      {
        heading: "4. Adopt in sensible, manageable steps",
        paragraphs: [
          "Teams adapt best when improvements arrive one clear workflow at a time. Starting with a focused operational need lets staff build familiarity, share honest feedback and guide what is worth building next.",
        ],
      },
    ],
    relatedLinks: [
      {
        label: "AI & Business Technology Consulting",
        href: "/ai-consulting",
      },
      {
        label: "AI Readiness Assessment",
        href: "/ai-consulting/ai-readiness-assessment",
      },
      {
        label: "Contact Navkriti AI",
        href: "/contact",
      },
    ],
  },

  {
    slug: "difference-between-seo-aeo-and-geo",
    category: "Digital Visibility",
    title: "What Is the Difference Between SEO, AEO and GEO for Business Websites?",
    seoTitle: "Difference Between SEO, AEO and GEO Explained",
    seoDescription:
      "Understand how Search Engine Optimisation (SEO), Answer Engine Optimisation (AEO) and Generative Engine Optimisation (GEO) work together on modern websites.",
    excerpt:
      "Plain-English guidance on how technical crawlability, direct question-and-answer pages and consistent business entity details support modern search discovery.",
    keyTakeaways: [
      "SEO ensures search engines can crawl, index and understand your pages cleanly.",
      "AEO focuses on answering genuine customer questions directly and visibly on relevant pages.",
      "GEO focuses on consistent, factual business identity, offerings and structured context—without tricks or ranking guarantees.",
    ],
    sections: [
      {
        heading: "How people search for business solutions today",
        paragraphs: [
          "Prospective buyers still search traditional web engines for specific services and local businesses—while also asking longer, conversational questions in modern answer and AI-assisted search tools. Rather than treating SEO, AEO and GEO as competing buzzwords, it helps to view them as three layers of clear communication.",
        ],
      },
      {
        heading: "SEO, AEO and GEO compared simply",
        paragraphs: [
          "Each discipline focuses on a complementary part of your public website:",
        ],
        bullets: [
          "SEO (Search Engine Optimisation): Clean URLs, unique titles and meta descriptions, semantic headings, sitemaps, mobile usability and descriptive internal links so crawlers can index your site properly.",
          "AEO (Answer Engine Optimisation): Clear definitions, straightforward service explanations and visible FAQs written around the real questions buyers ask before getting in touch.",
          "GEO (Generative Engine Optimisation): Maintaining consistent company identity—who you are, where you are based, how to contact you, what services you confirm offering, and honest distinctions between live services and planned concepts.",
        ],
      },
      {
        heading: "What to avoid when optimising your website",
        paragraphs: [
          "Follow official search engine guidance and write for human readers first. Avoid stuffing repetitive city or keyword lists into paragraphs, creating dozens of near-identical doorway pages, adding hidden crawler-only text, or trusting anyone who promises fixed search rankings or assured AI citations.",
        ],
      },
    ],
    relatedLinks: [
      {
        label: "SEO, AEO & GEO Website Optimisation",
        href: "/services/seo-aeo-geo-website-development",
      },
      {
        label: "Website Development",
        href: "/services/website-development",
      },
      {
        label: "Discuss Your Website with Us",
        href: "/contact",
      },
    ],
  },
];

export const INSIGHTS_BY_SLUG: Record<string, InsightArticle> = Object.fromEntries(
  INSIGHT_ARTICLES.map((article) => [article.slug, article])
);
