import type { SolutionPageData } from "@/components/shared/SolutionPageTemplate";

export const AI_CONSULTING_PAGES: Record<string, SolutionPageData> = {
  "ai-readiness-assessment": {
    slug: "ai-readiness-assessment",
    routePath: "/ai-consulting/ai-readiness-assessment",
    category: "AI Consulting",
    categoryHref: "/ai-consulting",
    title: "AI Readiness Assessment",
    seoTitle: "Enterprise AI Readiness Assessment",
    seoDescription:
      "A 2-week technical and operational audit of your data pipelines, security posture, and highest-ROI AI use cases.",
    eyebrow: "AI Consulting · Readiness Audit",
    headline: "AI Readiness Assessment: Know Where You Stand Before You Invest.",
    subheadline:
      "Our two-week AI Readiness Assessment evaluates your data infrastructure, workflow bottlenecks, compliance boundaries, and unit economics to deliver an executive-ready action scorecard.",
    preview: {
      title: "Enterprise AI Readiness Scorecard",
      endpoint: "audit://readiness-v2.navkriti.ai",
      metrics: [
        { label: "Audit Duration", value: "10 Days", status: "Fixed-scope sprint" },
        { label: "Use Cases Scored", value: "12–18", status: "ROI vs Feasibility" },
        { label: "Data Readiness", value: "Scored", status: "5-pillar rubric" },
      ],
      rows: [
        { code: "01", label: "Data & Integration Maturity Audit", detail: "Assess ERP, CRM, document hygiene, and API accessibility", badge: "PILLAR 1" },
        { code: "02", label: "Security, Privacy & Compliance Review", detail: "PII boundaries, VPC requirements, and model governance", badge: "PILLAR 2" },
        { code: "03", label: "Prioritized 90-Day Pilot Shortlist", detail: "Top 3 initiatives ranked by payback period and risk", badge: "BOARD READY" },
      ],
    },
    kpis: [
      { value: "2 Weeks", label: "End-to-end assessment", context: "Fast executive clarity without months of slideware." },
      { value: "Top 3", label: "Bankable AI pilots", context: "Selected by measurable cost savings or revenue uplift." },
      { value: "Zero", label: "Vendor lock-in bias", context: "Objective evaluation across build, buy, and hybrid options." },
    ],
    capabilities: [
      { code: "01", title: "Workflow & Bottleneck Discovery", description: "Interview department leads to surface high-volume, repetitive decision bottlenecks." },
      { code: "02", title: "Data Estate & Pipeline Audit", description: "Inspect structured databases, unstructured documents, and data cleanliness gaps." },
      { code: "03", title: "Security & Governance Readiness", description: "Define PII redaction, access controls, and acceptable-use policies." },
      { code: "04", title: "Build vs. Buy Economics", description: "Compare total cost of ownership across SaaS tools vs. custom AI engineering." },
      { code: "05", title: "Inference & Cloud Cost Modeling", description: "Realistic token, GPU, and hosting projections at 1x, 5x, and 10x volume." },
      { code: "06", title: "Executive Readout & Scorecard", description: "Board-ready presentation with clear go/no-go recommendations." },
    ],
    workflowSteps: [
      { step: "01", title: "Stakeholder & Architecture Intake", detail: "Review system diagrams, data sources, and strategic business objectives." },
      { step: "02", title: "Technical Deep Dive & Sampling", detail: "Inspect live data samples, APIs, and security constraints with your engineers." },
      { step: "03", title: "ROI & Feasibility Matrix", detail: "Score every candidate use case on business impact, data readiness, and risk." },
      { step: "04", title: "Executive Briefing & Next Steps", detail: "Deliver the written scorecard, reference architecture, and 90-day pilot plan." },
    ],
    deliverables: [
      "5-Pillar Enterprise AI Readiness Scorecard",
      "Prioritized Use-Case Matrix with ROI & payback projections",
      "Security, privacy, and data-prep remediation checklist",
      "Reference technical architecture for top 2–3 pilot candidates",
    ],
    faqs: [
      { question: "Who should participate from our side during the assessment?", answer: "Typically a technical sponsor (CTO/VP Engineering), 1–2 operations leaders, and a data/IT owner—requiring roughly 4–6 hours of total stakeholder time over two weeks." },
      { question: "Do we need clean data before starting an AI Readiness Assessment?", answer: "No. Identifying exact data gaps and the minimum viable cleanup required for your top use case is one of the primary outputs of the assessment." },
    ],
    relatedLinks: [
      { label: "AI Strategy & Roadmap", href: "/ai-consulting/ai-strategy-roadmap", description: "Turn readiness findings into a 12-month execution blueprint." },
      { label: "Agentic AI & Workflow Automation", href: "/ai-solutions/agentic-ai-workflow-automation", description: "Move your top-scored workflow directly into pilot." },
      { label: "AI Consultation & Contact", href: "/contact", description: "Book your 2-week AI Readiness Assessment." },
    ],
  },

  "ai-strategy-roadmap": {
    slug: "ai-strategy-roadmap",
    routePath: "/ai-consulting/ai-strategy-roadmap",
    category: "AI Consulting",
    categoryHref: "/ai-consulting",
    title: "AI Strategy & Roadmap",
    seoTitle: "Enterprise AI Strategy & Implementation Roadmap",
    seoDescription:
      "Phased 90-day and 12-month AI transformation roadmaps aligning architecture, governance, team enablement, and business KPIs.",
    eyebrow: "AI Consulting · Executive Strategy",
    headline: "A pragmatic AI roadmap engineered to survive real execution.",
    subheadline:
      "We help leadership teams sequence AI investments across quick wins, foundational data infrastructure, and long-term competitive moats—complete with budget, hiring, and governance plans.",
    preview: {
      title: "12-Month AI Transformation Blueprint",
      endpoint: "strategy://roadmap-q1-q4.navkriti.ai",
      metrics: [
        { label: "Phase 1 Horizon", value: "90 Days", status: "First production ROI" },
        { label: "Governance Model", value: "Defined", status: "Eval + Risk tiers" },
        { label: "Executive KPIs", value: "Tracked", status: "Quarterly gates" },
      ],
      rows: [
        { code: "Q1", label: "Foundation & High-ROI Quick Win", detail: "Deploy first evaluated RAG or automation pilot in production", badge: "DAYS 1–90" },
        { code: "Q2", label: "Platform Reuse & Internal Enablement", detail: "Shared eval harness, model gateway, and team upskilling", badge: "DAYS 91–180" },
        { code: "Q3–4", label: "Cross-Department Scale & Moat", detail: "Multi-agent workflows and customer-facing AI differentiation", badge: "SCALE PHASE" },
      ],
    },
    kpis: [
      { value: "90 Days", label: "Time to first measurable ROI", context: "Sequenced so early wins fund deeper platform investments." },
      { value: "100%", label: "Aligned to P&L metrics", context: "Every initiative tied to margin, velocity, or revenue KPIs." },
      { value: "Clear", label: "Governance & risk tiers", context: "Practical policies teams actually follow in production." },
    ],
    capabilities: [
      { code: "01", title: "Portfolio Sequencing (90 / 180 / 365 Days)", description: "Balance fast operational wins with foundational platform capabilities." },
      { code: "02", title: "Target Reference Architecture", description: "Model gateway, vector infrastructure, observability, and security zones." },
      { code: "03", title: "AI Governance & Risk Framework", description: "Approval tiers, human oversight standards, and vendor compliance criteria." },
      { code: "04", title: "Org Design & Hiring Plan", description: "Define when to upskill existing engineers vs. hire specialists or partner." },
      { code: "05", title: "Budget & Unit-Economics Model", description: "Multi-quarter CapEx/OpEx forecasts with sensitivity analysis." },
      { code: "06", title: "Board & Investor Narrative", description: "Clear, defensible articulation of your AI moat and execution milestones." },
    ],
    workflowSteps: [
      { step: "01", title: "Strategic Alignment Workshop", detail: "Align founders, CTO, and business unit heads on 12-month commercial priorities." },
      { step: "02", title: "Architecture & Governance Design", detail: "Establish shared AI infrastructure standards and compliance guardrails." },
      { step: "03", title: "Sequenced Execution Plan", detail: "Map dependencies, milestones, resourcing, and KPI gates per quarter." },
      { step: "04", title: "Kickoff & Advisory Cadence", detail: "Transition smoothly into Phase 1 engineering delivery or fractional CTO advisory." },
    ],
    deliverables: [
      "Executive AI Strategy & 12-Month Phased Roadmap",
      "Enterprise AI Reference Architecture & Stack Selection",
      "AI Governance, Security & Acceptable-Use Playbook",
      "Quarterly KPI scorecard, budget, and resourcing plan",
    ],
    faqs: [
      { question: "How is Navkriti AI's strategy engagement different from traditional management consultancies?", answer: "Our strategists are principal engineers who build production AI systems daily. Every recommendation is grounded in real latency, cost, and integration realities—not generic slide decks." },
      { question: "Can Navkriti AI execute the roadmap after defining it?", answer: "Yes. You can execute with your internal team, co-build with our engineers, or have Navkriti AI lead end-to-end delivery of Phase 1 while enabling your internal team." },
    ],
    relatedLinks: [
      { label: "AI Readiness Assessment", href: "/ai-consulting/ai-readiness-assessment", description: "Start with a 2-week technical & data readiness audit." },
      { label: "AI Solutions Overview", href: "/ai-solutions", description: "Explore the production AI systems we build." },
      { label: "About Navkriti AI", href: "/about", description: "Meet our engineering principles and leadership approach." },
    ],
  },
};
