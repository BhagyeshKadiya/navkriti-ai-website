import type { Metadata } from "next";
import { OverviewPageTemplate } from "@/components/shared/OverviewPageTemplate";
import { businessConfig } from "@/lib/business-config";
import { AI_SOLUTIONS_OVERVIEW_ITEMS } from "@/lib/data/ai-solutions";

export const metadata: Metadata = {
  title: {
    absolute: "AI Development & Business AI Solutions | Navkriti AI",
  },
  description:
    "Explore agentic AI, RAG knowledge assistants, visual intelligence, conversational AI and custom automation solutions for business workflows.",
  alternates: { canonical: `${businessConfig.siteUrl}/ai-solutions` },
};

export default function AiSolutionsOverviewPage() {
  return (
    <OverviewPageTemplate
      routePath="/ai-solutions"
      eyebrow="AI Solutions"
      headline="Artificial Intelligence Solutions for Real Business Needs"
      subheadline="AI can support many different parts of a business, from answering customer questions to working with documents and automating everyday processes. Navkriti AI helps businesses explore and develop AI applications based on their goals, workflows and requirements."
      sectionEyebrow="AI Capabilities Catalogue"
      sectionTitle="Practical AI Capabilities Explained in Business Terms"
      sectionDescription="We focus on clear operational use cases, permissions and human oversight—introducing AI only where it adds genuine usefulness."
      items={AI_SOLUTIONS_OVERVIEW_ITEMS}
      principlesEyebrow="Responsible AI Principles"
      principlesTitle="Grounded in business data, permissions and human oversight"
      principles={[
        {
          title: "Problem Before Hype",
          detail:
            "We evaluate whether AI genuinely improves a workflow—or whether clean custom software and rule-based automation solve it more simply.",
        },
        {
          title: "Approved Data & Role Permissions",
          detail:
            "Knowledge assistants and AI agents access only the documents, catalogues and API actions authorised for each user role.",
        },
        {
          title: "Human Review Where It Matters",
          detail:
            "Financial updates, external commitments, sensitive documents and all clinical settings retain clear human supervision.",
        },
      ]}
      faqs={[
        {
          question: "Do we need clean documents or catalogues before adopting AI?",
          answer:
            "Helpful AI relies on clear underlying information. During consultation, we inspect your current product catalogues, documents or records and help organise practical cleanup steps where needed.",
        },
        {
          question: "Can AI solutions connect to software our business already uses?",
          answer:
            "Often, yes. Where your current CRM, portal or management tool supports APIs or structured data exchange, we can integrate AI capabilities cleanly alongside your existing workflow.",
        },
        {
          question: "Does Navkriti AI promise that AI assistants never make mistakes?",
          answer:
            "No—no responsible provider can promise that AI will never make a mistake. Instead, we design source citations, side-by-side verification screens, refusal boundaries and human approval checkpoints so your team stays in control.",
        },
      ]}
    />
  );
}
