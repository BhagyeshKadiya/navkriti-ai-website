import type { Metadata } from "next";
import { OverviewPageTemplate } from "@/components/shared/OverviewPageTemplate";
import { SITE_CONFIG } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "AI Solutions Overview — Agentic AI, RAG & Visualizers",
  description:
    "Production-grade Agentic AI workflow automation, private RAG knowledge assistants, and real-time AI product visualizers built for enterprise ROI.",
  alternates: { canonical: `${SITE_CONFIG.url}/ai-solutions` },
};

export default function AiSolutionsOverviewPage() {
  return (
    <OverviewPageTemplate
      routePath="/ai-solutions"
      eyebrow="AI Solutions Overview"
      headline="Artificial Intelligence That Works for Your Business."
      subheadline="We move organizations past fragile demos into production AI systems backed by golden evaluation datasets, deterministic guardrails, and full VPC data sovereignty."
      sectionEyebrow="Production AI Systems"
      sectionTitle="AI Capability Architecture"
      sectionDescription="Each solution integrates directly with your existing ERP, CRM, catalog, or document stack."
      items={[
        {
          code: "01",
          title: "Agentic AI & Workflow Automation",
          description: "Autonomous multi-step agents executing verified tool calls across ERP, CRM, email, and support with human approval gates.",
          href: "/ai-solutions/agentic-ai-workflow-automation",
          metric: "-68% Cycle Time",
          highlights: ["Tool Calling", "HITL Approvals", "Audit Logs", "Eval Suites"],
        },
        {
          code: "02",
          title: "AI Visualizers & Product Discovery",
          description: "Photorealistic room/surface visualizers and multimodal visual search for marble, stone, interiors, and high-SKU retail.",
          href: "/ai-solutions/ai-visualizers-product-discovery",
          metric: "2.4x Conversion",
          highlights: ["Room Visualizer", "Visual Search", "Live SKU Sync", "Showroom Ready"],
        },
        {
          code: "03",
          title: "RAG Knowledge Assistants",
          description: "Private, citation-grounded knowledge copilots with hybrid search and document-level access control.",
          href: "/ai-solutions/rag-knowledge-assistants",
          metric: "98.6% Faithfulness",
          highlights: ["Hybrid RAG", "Inline Citations", "Doc-Level ACLs", "Private VPC"],
        },
      ]}
      principles={[
        { title: "Evaluation-Driven Engineering", detail: "We build automated regression suites against real business edge cases before going live." },
        { title: "Model-Agnostic Architecture", detail: "Swap between frontier models and private open-weights endpoints without rewriting application logic." },
        { title: "Zero Data Leakage", detail: "Strict PII redaction, tenant isolation, and zero-retention API or private VPC hosting." },
      ]}
      faqs={[
        { question: "How do you measure ROI on custom AI solutions?", answer: "Every project starts with a baseline metric—hours saved per workflow, conversion lift, or resolution accuracy—and ships with live telemetry tracking actual performance." },
        { question: "Do we need an internal ML team to maintain what you build?", answer: "No. We deliver standard TypeScript/Python services with automated eval dashboards and clear runbooks that any strong software team can operate—or we provide ongoing SLA support." },
      ]}
    />
  );
}
