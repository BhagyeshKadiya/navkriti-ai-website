import type { OverviewCardItem } from "@/components/shared/OverviewPageTemplate";
import type { SolutionPageData } from "@/components/shared/SolutionPageTemplate";
import { AI_SOLUTIONS_AGENTS_PAGES } from "@/lib/data/ai-solutions-agents";
import { AI_SOLUTIONS_VISUAL_DATA_PAGES } from "@/lib/data/ai-solutions-visual-data";

export const AI_SOLUTIONS_PAGES: Record<string, SolutionPageData> = {
  ...AI_SOLUTIONS_AGENTS_PAGES,
  ...AI_SOLUTIONS_VISUAL_DATA_PAGES,
};

export const AI_SOLUTIONS_OVERVIEW_ITEMS: OverviewCardItem[] = [
  {
    categoryTag: "Agentic AI",
    title: "Agentic AI & AI Agents",
    description:
      "Task-focused AI agents that gather context, interact with approved applications and prepare actions with human oversight.",
    challengesSummary:
      "Supports lead preparation, internal support, enquiry triage and task coordination.",
    href: "/ai-solutions/agentic-ai-workflow-automation",
    highlights: ["Role Permissions", "Approval Gates", "Escalation Rules"],
  },
  {
    categoryTag: "Coordinated Agents",
    title: "Multi-Agent AI Systems",
    description:
      "Specialised, role-bounded AI agents collaborating across multi-stage business workflows under deterministic control.",
    challengesSummary:
      "Separates intake, lookup and verification duties on complex multi-step processes.",
    href: "/ai-solutions/multi-agent-ai-systems",
    highlights: ["Scoped Roles", "Step Traceability", "Human Checkpoints"],
  },
  {
    categoryTag: "Knowledge & SOPs",
    title: "RAG & Business Knowledge Assistants",
    description:
      "Retrieve relevant passages from approved company documents, SOPs and catalogues to generate source-referenced answers.",
    challengesSummary:
      "Helps staff and customers find documented answers quickly without guessing.",
    href: "/ai-solutions/rag-knowledge-assistants",
    highlights: ["Source References", "Document Permissions", "SOP & Catalogue Q&A"],
  },
  {
    categoryTag: "Customer Chat",
    title: "Conversational AI & Chatbots",
    description:
      "Website and portal assistants for service enquiries, product exploration, lead capture and appointment requests.",
    challengesSummary:
      "Answers common visitor questions politely and hands complex enquiries to staff.",
    href: "/ai-solutions/conversational-ai-chatbots",
    highlights: ["Enquiry Capture", "Booking Assistance", "Staff Handover"],
  },
  {
    categoryTag: "Spoken Enquiries",
    title: "AI Voice Agents",
    description:
      "Spoken telephone assistants for call routing, overflow enquiry capture and appointment intake with clear consent.",
    challengesSummary:
      "Assists busy reception desks and captures structured callback details responsibly.",
    href: "/ai-solutions/ai-voice-agents",
    highlights: ["Consent & Privacy", "Call Routing", "Human Transfer"],
  },
  {
    categoryTag: "Surface Exploration",
    title: "AI Visualizers",
    description:
      "Visualise marble, natural stone, tiles, flooring, countertops and interior materials inside application spaces.",
    challengesSummary:
      "Helps buyers, homeowners and architects explore surface options before physical sample selection.",
    href: "/ai-solutions/ai-visualizers",
    highlights: ["Floors & Walls", "Bookmatch Concepts", "Showroom & Web"],
  },
  {
    categoryTag: "Image Discovery",
    title: "AI Visual Similarity Search",
    description:
      "Upload reference or moodboard images to explore visually similar products from your catalogue alongside filters.",
    challengesSummary:
      "Bridges the gap when buyers or designers have a photo rather than a product code.",
    href: "/ai-solutions/ai-visual-similarity-search",
    highlights: ["Photo Upload", "Colour & Pattern", "Catalogue Filters"],
  },
  {
    categoryTag: "Visual Workflows",
    title: "Computer Vision & Visual Intelligence",
    description:
      "Organise, tag and review product, warehouse and site photographs systematically with human verification.",
    challengesSummary:
      "Reduces manual effort sorting large collections of product and operational photos.",
    href: "/ai-solutions/computer-vision-visual-intelligence",
    highlights: ["Image Tagging", "Upload Quality", "Visual Cataloguing"],
  },
  {
    categoryTag: "Documents & Forms",
    title: "Intelligent Document Processing",
    description:
      "Extract, classify and summarise purchase orders, invoices, forms and PDFs into side-by-side human review screens.",
    challengesSummary:
      "Cuts repetitive manual re-typing from PDFs and scanned business paperwork.",
    href: "/ai-solutions/intelligent-document-processing",
    highlights: ["Field Extraction", "Document Sorting", "Human Verification"],
  },
  {
    categoryTag: "Process + AI",
    title: "AI Workflow Automation",
    description:
      "Combine deterministic business rules with AI classification and extraction across everyday workflows.",
    challengesSummary:
      "Connects unstructured emails and notes to structured CRM and operations queues.",
    href: "/ai-solutions/ai-workflow-automation",
    highlights: ["Enquiry Triage", "Rule Routing", "Review Queues"],
  },
  {
    categoryTag: "Drafting & Content",
    title: "Generative AI Applications",
    description:
      "Controlled internal tools for drafting catalogue descriptions, proposal summaries and consultation recaps.",
    challengesSummary:
      "Helps teams prepare structured drafts faster using verified company data.",
    href: "/ai-solutions/generative-ai-applications",
    highlights: ["Template Guided", "Catalogue Copy", "Editable Drafts"],
  },
  {
    categoryTag: "Combined Media",
    title: "Multimodal AI Solutions",
    description:
      "Applications that work across combinations of text, images, documents and audio in a single workflow.",
    challengesSummary:
      "Supports real-world enquiries and field notes that mix photos, files and text.",
    href: "/ai-solutions/multimodal-ai-solutions",
    highlights: ["Image + Text", "Field Notes", "Document Diagrams"],
  },
  {
    categoryTag: "Digital Commerce",
    title: "AI Commerce & Shopping Assistants",
    description:
      "Consultative product discovery, visual search and catalogue Q&A grounded in your product and inventory data.",
    challengesSummary:
      "Guides online shoppers and trade buyers through large or technical catalogues.",
    href: "/ai-solutions/ai-commerce-shopping-assistants",
    highlights: ["Guided Shopping", "Product Comparison", "Trade Handover"],
  },
  {
    categoryTag: "Operational Data",
    title: "AI Analytics & Business Intelligence",
    description:
      "Pair clear operational dashboards with permission-checked natural-language filtering across business records.",
    challengesSummary:
      "Makes everyday enquiry, order and inventory data easier for managers to explore.",
    href: "/ai-solutions/ai-analytics-business-intelligence",
    highlights: ["Verifiable Queries", "Role Dashboards", "Operational Trends"],
  },
  {
    categoryTag: "Interface Support",
    title: "AI Computer-Use & Task Automation",
    description:
      "Supervised interface assistants for approved software workflows where direct APIs are unavailable.",
    challengesSummary:
      "Assists repetitive form preparation under strict permissions and operator confirmation.",
    href: "/ai-solutions/ai-computer-use-task-automation",
    highlights: ["API-First Check", "Action Logging", "Operator Confirm"],
  },
  {
    categoryTag: "Risk & Oversight",
    title: "AI Evaluation & Governance",
    description:
      "Test AI behaviour on realistic scenarios, enforce data permissions and establish clear human review rules.",
    challengesSummary:
      "Gives leadership confidence around boundaries, privacy and responsible oversight.",
    href: "/ai-solutions/ai-evaluation-governance",
    highlights: ["Scenario Testing", "Access Controls", "Refusal Guardrails"],
  },
  {
    categoryTag: "Bespoke AI",
    title: "Custom AI Development & Integration",
    description:
      "Explore your specific business problem statement and integrate tailored AI capabilities into new or existing software.",
    challengesSummary:
      "Designs practical solutions around unique workflows rather than forcing templates.",
    href: "/ai-solutions/custom-ai-development-integration",
    highlights: ["Problem-First", "Existing App Sync", "Tailored Build"],
  },
];
