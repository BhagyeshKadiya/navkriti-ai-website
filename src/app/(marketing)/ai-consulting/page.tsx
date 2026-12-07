import type { Metadata } from "next";
import { OverviewPageTemplate } from "@/components/shared/OverviewPageTemplate";
import { SITE_CONFIG } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "AI Consulting Overview — Readiness Assessments & Enterprise Roadmaps",
  description:
    "Executive AI consulting led by principal engineers: 2-week AI Readiness Assessments and 12-month phased AI Strategy & Roadmaps.",
  alternates: { canonical: `${SITE_CONFIG.url}/ai-consulting` },
};

export default function AiConsultingOverviewPage() {
  return (
    <OverviewPageTemplate
      routePath="/ai-consulting"
      eyebrow="AI Consulting Overview"
      headline="Principal-engineer advisory from opportunity sizing to governance."
      subheadline="Cut through vendor hype with objective technical due diligence. We help CTOs and founders identify bankable AI use cases, audit data readiness, and sequence execution."
      sectionEyebrow="Advisory Engagements"
      sectionTitle="Two structured consulting tracks"
      sectionDescription="Designed to deliver concrete technical artifacts and executive clarity in weeks—not quarters."
      items={[
        {
          code: "01",
          title: "AI Readiness Assessment",
          description: "A fixed-scope 2-week audit of your data pipelines, security posture, and top 12–18 candidate AI workflows ranked by payback.",
          href: "/ai-consulting/ai-readiness-assessment",
          metric: "10-Day Sprint",
          highlights: ["5-Pillar Scorecard", "Data Audit", "Build vs Buy", "Top 3 Pilots"],
        },
        {
          code: "02",
          title: "AI Strategy & Roadmap",
          description: "A 90-day and 12-month transformation blueprint covering target architecture, AI governance, unit economics, and team enablement.",
          href: "/ai-consulting/ai-strategy-roadmap",
          metric: "90-Day First ROI",
          highlights: ["Reference Arch", "Risk Governance", "Budget Model", "Hiring Plan"],
        },
      ]}
      principles={[
        { title: "Builders, Not Slide Makers", detail: "Your advisors are the same principal engineers who ship production RAG and agent systems." },
        { title: "Unit-Economics First", detail: "Every recommendation models real inference cost, latency, and human-review overhead." },
        { title: "Governance Built In", detail: "Practical data-privacy, approval, and evaluation policies ready for enterprise security reviews." },
      ]}
      faqs={[
        { question: "Should we start with an AI Readiness Assessment or jump straight into a build?", answer: "If you already have one well-scoped use case with accessible data, we can start directly with an evaluated pilot. If you have multiple competing ideas or unclear data readiness, the 2-week assessment saves months of misdirected spend." },
        { question: "Can consulting fees be credited toward implementation?", answer: "Yes—when you proceed directly from an AI Readiness Assessment into Phase 1 engineering with Navkriti AI, we structure seamless continuity with zero re-discovery." },
      ]}
    />
  );
}
