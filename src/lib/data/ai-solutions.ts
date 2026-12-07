import type { SolutionPageData } from "@/components/shared/SolutionPageTemplate";

export const AI_SOLUTIONS_PAGES: Record<string, SolutionPageData> = {
  "agentic-ai-workflow-automation": {
    slug: "agentic-ai-workflow-automation",
    routePath: "/ai-solutions/agentic-ai-workflow-automation",
    category: "AI Solutions",
    categoryHref: "/ai-solutions",
    title: "Agentic AI & Workflow Automation",
    seoTitle: "Agentic AI & Enterprise Workflow Automation",
    seoDescription:
      "Autonomous multi-step AI agents with deterministic guardrails, tool-calling integrations, and human-in-the-loop governance.",
    eyebrow: "AI Solutions · Agentic Systems",
    headline: "Autonomous AI agents built with enterprise guardrails.",
    subheadline:
      "Move beyond chat interfaces. We engineer multi-step agents that read documents, query ERPs, execute verified actions, and escalate exceptions to humans with complete auditability.",
    preview: {
      title: "Agentic Orchestrator Runtime",
      endpoint: "agent://orchestrator.navkriti.ai",
      metrics: [
        { label: "Cycle Time Cut", value: "-68%", status: "End-to-end triage" },
        { label: "Policy Compliance", value: "99.9%", status: "Schema-enforced" },
        { label: "Human Escalation", value: "6.4%", status: "Edge-case review" },
      ],
      rows: [
        { code: "01", label: "Inbound PO & Invoice Extraction", detail: "Structured Zod parsing + ERP SKU cross-check", badge: "VERIFIED" },
        { code: "02", label: "Multi-System Action Execution", detail: "Idempotent CRM, email, and ticketing tool calls", badge: "GUARDRAILED" },
        { code: "03", label: "Human-in-the-Loop Approval Queue", detail: "High-value actions paused for 1-click manager sign-off", badge: "HITL ACTIVE" },
      ],
    },
    kpis: [
      { value: "68%", label: "Faster workflow completion", context: "Eliminates repetitive swivel-chair tasks across enterprise tools." },
      { value: "100%", label: "Action auditability", context: "Every prompt, tool call, and decision logged for compliance review." },
      { value: "< 5 wks", label: "To evaluated pilot", context: "Tested against historical edge cases before live activation." },
    ],
    capabilities: [
      { code: "01", title: "Deterministic Tool Orchestration", description: "Strict JSON/Zod schemas for every API call with automatic retry and rollback logic." },
      { code: "02", title: "Human-in-the-Loop (HITL) Gates", description: "Configurable confidence thresholds and approval queues for financial or clinical actions." },
      { code: "03", title: "Document & Email Triage Agents", description: "Parse PDFs, purchase orders, claims, and support threads into structured ERP records." },
      { code: "04", title: "Multi-Agent Specialization", description: "Planner, verifier, and executor agents separated to eliminate single-prompt fragility." },
      { code: "05", title: "Evaluation & Regression Harnesses", description: "Automated scoring on golden task suites before any prompt or model update ships." },
      { code: "06", title: "Cost & Latency Routing", description: "Route simple classifications to fast models and complex reasoning to frontier models." },
    ],
    workflowSteps: [
      { step: "01", title: "Process Decomposition & Risk Matrix", detail: "Identify deterministic rules vs. reasoning steps and define strict blast-radius limits." },
      { step: "02", title: "Tool Sandboxing & Golden Evals", detail: "Build mock-safe connectors and evaluate agent accuracy on 100+ historical cases." },
      { step: "03", title: "Shadow Mode Deployment", detail: "Run agents alongside human operators to verify precision before enabling live writes." },
      { step: "04", title: "Production Telemetry & Governance", detail: "Live trace inspection, cost alerts, and drift monitoring." },
    ],
    deliverables: [
      "Production agent orchestration service & tool connectors",
      "Human-in-the-loop review queue & audit log interface",
      "Automated golden-dataset evaluation suite",
      "Model fallback, rate-limit, and cost governance controls",
    ],
    faqs: [
      { question: "How do you prevent AI agents from taking unauthorized actions?", answer: "Agents never receive raw database credentials. Every tool call runs through a strict, schema-validated service layer with role-based permissions, spending caps, and mandatory human approval for high-impact actions." },
      { question: "Which LLM providers do your agent architectures support?", answer: "Our orchestration layer is model-agnostic—supporting Gemini, OpenAI, Anthropic, and private open-weights models hosted in your VPC." },
    ],
    relatedLinks: [
      { label: "RAG Knowledge Assistants", href: "/ai-solutions/rag-knowledge-assistants", description: "Ground agents in private enterprise SOPs and records." },
      { label: "AI Readiness Assessment", href: "/ai-consulting/ai-readiness-assessment", description: "Identify your highest-ROI automation workflows." },
      { label: "Custom Business Solutions", href: "/services/custom-business-solutions", description: "Internal ops software built to pair with AI agents." },
    ],
  },

  "ai-visualizers-product-discovery": {
    slug: "ai-visualizers-product-discovery",
    routePath: "/ai-solutions/ai-visualizers-product-discovery",
    category: "AI Solutions",
    categoryHref: "/ai-solutions",
    title: "AI Visualizers & Product Discovery",
    seoTitle: "AI Visualizers & Multimodal Product Discovery",
    seoDescription:
      "Real-time AI room visualizers, surface try-on tools, and semantic product discovery engines for stone, interiors, and retail.",
    eyebrow: "AI Solutions · Visual Intelligence",
    headline: "Help buyers visualize your catalog in their space—instantly.",
    subheadline:
      "High-consideration products stall when customers cannot picture the finished result. We build photorealistic AI room visualizers, visual similarity search, and guided catalog discovery.",
    preview: {
      title: "Visual Discovery & Rendering Pipeline",
      endpoint: "vision://visualizer.navkriti.ai",
      metrics: [
        { label: "Render Latency", value: "1.8s", status: "Perspective-locked" },
        { label: "Catalog Conversion", value: "2.4x", status: "Visualizer users" },
        { label: "SKUs Indexed", value: "85K+", status: "Multimodal vectors" },
      ],
      rows: [
        { code: "01", label: "Surface & Material Segmentation", detail: "Accurate floor, wall, countertop & lighting preservation", badge: "VISION AI" },
        { code: "02", label: "Visual Similarity & Vibe Search", detail: "Upload inspiration photo → match exact in-stock SKUs", badge: "MULTIMODAL" },
        { code: "03", label: "Instant BOQ & Sample Request", detail: "Auto-calculate area coverage and dispatch dealer quotes", badge: "CONVERSION" },
      ],
    },
    kpis: [
      { value: "2.4x", label: "Higher showroom & web conversion", context: "Buyers commit faster when viewing materials in real rooms." },
      { value: "-55%", label: "Drop in physical sample waste", context: "Shortlist exact textures and veining before shipping samples." },
      { value: "< 2s", label: "Interactive preview speed", context: "Optimized GPU inference pipeline with smart caching." },
    ],
    capabilities: [
      { code: "01", title: "Room & Surface Visualizers", description: "Apply marble slabs, tiles, flooring, wall panels, and paint to uploaded customer photos." },
      { code: "02", title: "Lighting & Perspective Fidelity", description: "Preserve shadows, reflections, furniture occlusions, and true physical scale." },
      { code: "03", title: "Image-to-SKU Visual Search", description: "Let architects and shoppers upload Pinterest or site photos to find in-stock matches." },
      { code: "04", title: "Conversational Guided Discovery", description: "Natural-language filters combining style, finish, budget, and stock availability." },
      { code: "05", title: "Showroom Kiosk & Mobile Web", description: "Zero-install web visualizers that run smoothly on showroom iPads and buyer phones." },
      { code: "06", title: "CRM & Quote Integration", description: "Capture rendered room designs directly alongside lead details and area estimates." },
    ],
    workflowSteps: [
      { step: "01", title: "Catalog & Texture Ingestion", detail: "Normalize high-res SKU photography, physical dimensions, and finish metadata." },
      { step: "02", title: "Segmentation & Rendering Pipeline", detail: "Tune perspective-accurate material replacement and natural lighting preservation." },
      { step: "03", title: "UX Integration & Quote Flow", detail: "Embed fast comparison sliders, favorites, and dealer quote capture." },
      { step: "04", title: "Inference Optimization & Analytics", detail: "Optimize GPU cost-per-render and track SKU-level engagement." },
    ],
    deliverables: [
      "Embedded web & showroom AI visualizer application",
      "Multimodal vector search index synced to live inventory",
      "Admin portal for uploading new SKUs and texture batches",
      "Lead capture & BOQ estimator integrated with your CRM",
    ],
    faqs: [
      { question: "Does the visualizer require customers to download a mobile app?", answer: "No. Our visualizers run directly in mobile and desktop browsers with zero app installation, maximizing adoption in both online traffic and physical showrooms." },
      { question: "Can it reflect real slab scale, veining, and bookmatching?", answer: "Yes. We calibrate texture tiling and real-world dimensions from your SKU metadata so veining, grout lines, and scale remain faithful." },
    ],
    relatedLinks: [
      { label: "Marble, Stone & Tiles Solution", href: "/industries/marble-stone-tiles", description: "Purpose-built visualizers and dealer portals for stone brands." },
      { label: "Architecture & Interior Design", href: "/industries/architecture-interior-design", description: "Material boards and client visualization workspaces." },
      { label: "E-commerce & Retail Solution", href: "/industries/ecommerce-retail", description: "Semantic discovery for high-SKU retail catalogs." },
    ],
  },

  "rag-knowledge-assistants": {
    slug: "rag-knowledge-assistants",
    routePath: "/ai-solutions/rag-knowledge-assistants",
    category: "AI Solutions",
    categoryHref: "/ai-solutions",
    title: "RAG Knowledge Assistants",
    seoTitle: "Enterprise RAG Knowledge Assistants",
    seoDescription:
      "Private, citation-grounded Retrieval-Augmented Generation assistants with document-level access control and sub-2% hallucination benchmarks.",
    eyebrow: "AI Solutions · Enterprise RAG",
    headline: "Private knowledge copilots backed by verifiable citations.",
    subheadline:
      "Unlock institutional knowledge trapped across SharePoint, Google Drive, PDFs, SOPs, and ticketing systems—with strict permission inheritance and inline source verification.",
    preview: {
      title: "Hybrid RAG Retrieval Engine",
      endpoint: "rag://knowledge-vpc.navkriti.ai",
      metrics: [
        { label: "Citation Faithfulness", value: "98.6%", status: "RAGAS verified" },
        { label: "Retrieval Latency", value: "310ms", status: "Hybrid BM25 + Dense" },
        { label: "ACL Enforcement", value: "100%", status: "Doc-level RBAC" },
      ],
      rows: [
        { code: "01", label: "Layout-Aware Document Parsing", detail: "Preserves tables, charts, and multi-column PDF specs", badge: "INGESTION" },
        { code: "02", label: "Hybrid Search + Cross-Encoder Rerank", detail: "High recall on part numbers, SKUs, and clinical terms", badge: "PRECISION" },
        { code: "03", label: "Inline Page-Level Citations", detail: "Every claim links directly to source document & page", badge: "GROUNDED" },
      ],
    },
    kpis: [
      { value: "98%+", label: "Grounded answer accuracy", context: "Verified continuously via automated faithfulness evaluations." },
      { value: "80%", label: "Faster knowledge lookup", context: "Engineers, clinicians, and reps find verified answers in seconds." },
      { value: "Zero", label: "External model training", context: "Private vector stores and zero-data-retention model endpoints." },
    ],
    capabilities: [
      { code: "01", title: "Complex PDF & Table Ingestion", description: "Accurate extraction of engineering specs, pricing tables, and scanned documents." },
      { code: "02", title: "Hybrid Semantic + Lexical Search", description: "Combines vector embeddings with exact keyword matching for SKU codes and acronyms." },
      { code: "03", title: "Permission-Aware Retrieval (ACLs)", description: "Users only retrieve answers from documents they are authorized to view." },
      { code: "04", title: "Inline Citations & Source Preview", description: "Click any citation to inspect the exact highlighted paragraph in the source file." },
      { code: "05", title: "Automated Incremental Sync", description: "Webhooks and connectors keep Google Drive, Notion, Confluence, and S3 always fresh." },
      { code: "06", title: "Continuous RAG Evaluation", description: "Automated faithfulness, context precision, and answer-relevancy dashboards." },
    ],
    workflowSteps: [
      { step: "01", title: "Corpus Audit & Chunking Strategy", detail: "Analyze document formats, update frequency, and permission boundaries." },
      { step: "02", title: "Hybrid Index & Reranker Tuning", detail: "Benchmark retrieval recall against real domain questions from your team." },
      { step: "03", title: "Copilot UI & Channel Deployment", detail: "Ship web copilot, Slack/Teams bot, or embedded widget inside your existing app." },
      { step: "04", title: "Feedback Loop & Eval Governance", detail: "Capture thumbs-up/down signals to continuously refine retrieval quality." },
    ],
    deliverables: [
      "Private ingestion pipeline & hybrid vector/lexical index",
      "Document-level RBAC and SSO integration",
      "Citation-grounded chat & search interface",
      "Automated RAGAS evaluation suite and freshness monitors",
    ],
    faqs: [
      { question: "Why do DIY RAG prototypes fail in production?", answer: "Most prototypes rely on naive fixed-size text chunking, ignore tables and exact SKU codes, skip reranking, and lack document-level permissions. Our hybrid pipeline solves each of these failure modes systematically." },
      { question: "Can the assistant refuse to answer when information is missing?", answer: "Yes. We enforce strict grounding thresholds so the assistant explicitly states when a topic is not covered in approved sources rather than fabricating an answer." },
    ],
    relatedLinks: [
      { label: "Agentic AI & Workflow Automation", href: "/ai-solutions/agentic-ai-workflow-automation", description: "Turn retrieved knowledge into verified downstream actions." },
      { label: "AI Strategy & Roadmap", href: "/ai-consulting/ai-strategy-roadmap", description: "Plan your enterprise knowledge architecture." },
      { label: "Homeopathy Clinics Solution", href: "/industries/homeopathy-clinics", description: "Domain RAG for clinical repertory and case research." },
    ],
  },
};
