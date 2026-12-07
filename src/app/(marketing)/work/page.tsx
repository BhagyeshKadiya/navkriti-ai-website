import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { JsonLd } from "@/components/shared/JsonLd";
import {
  WorkCaseStudiesTabs,
  type CaseStudyItem,
} from "@/components/shared/WorkCaseStudiesTabs";
import { SITE_CONFIG } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Our Work & Case Studies — Enterprise AI Delivery",
  description:
    "Inspect measurable enterprise outcomes delivered by Navkriti AI across agentic automation, RAG copilots, AI visualizers, and custom platforms.",
  alternates: { canonical: `${SITE_CONFIG.url}/work` },
};

const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "stone-visualizer",
    category: "commerce",
    sector: "Marble, Stone & Tiles",
    metric: "3.1x Quote-to-Order",
    title: "AI Slab Visualizer & Live Lot Dealer Portal for a Multi-State Stone Exporter",
    summary:
      "Indexed 14,000+ natural marble and quartz slabs into a browser-based room visualizer linked to live yard inventory and instant dealer BOQ quotes.",
    stack: ["Vision AI", "Next.js", "PostgreSQL", "ERP Sync"],
    href: "/industries/marble-stone-tiles",
  },
  {
    id: "ivf-copilot",
    category: "healthcare",
    sector: "IVF & Fertility Centres",
    metric: "-42% Admin Hours",
    title: "Confidential Patient Concierge & Cycle Timeline Platform for Multi-City IVF Group",
    summary:
      "Deployed a doctor-approved RAG inquiry assistant and automated cycle milestone cadence across 6 fertility centres with strict PHI isolation.",
    stack: ["Private RAG", "Clinical Guardrails", "WhatsApp API", "RBAC"],
    href: "/industries/ivf-fertility-centres",
  },
  {
    id: "mfg-po-agent",
    category: "ai",
    sector: "Manufacturing & Distribution",
    metric: "9.4x PO Entry Speed",
    title: "Autonomous PO & RFQ Extraction Agent Integrated with Legacy ERP",
    summary:
      "Replaced manual re-keying of PDF and WhatsApp distributor purchase orders with a schema-validated agent and 1-click exception approval queue.",
    stack: ["Agentic AI", "Zod Schemas", "HITL Queue", "SAP Adapter"],
    href: "/industries/manufacturing-distribution",
  },
  {
    id: "enterprise-rag",
    category: "ai",
    sector: "Enterprise Operations",
    metric: "98.6% Faithfulness",
    title: "Permission-Aware Technical Knowledge Assistant Across 240K+ Engineering Docs",
    summary:
      "Built a hybrid semantic + lexical RAG copilot with inline page citations and SharePoint/Drive ACL inheritance for field engineers.",
    stack: ["Hybrid RAG", "Cross-Encoder", "SSO / ACLs", "RAGAS Evals"],
    href: "/ai-solutions/rag-knowledge-assistants",
  },
  {
    id: "derm-clinic",
    category: "healthcare",
    sector: "Dermatology & Skincare",
    metric: "-41% No-Shows",
    title: "24/7 Clinical Triage & Longitudinal Visual Progress Vault for Skincare Chain",
    summary:
      "Automated pre-visit qualification, standardized consent-logged before/after timelines, and multi-session package adherence reminders.",
    stack: ["Next.js", "Encrypted Vault", "Smart Recall", "AEO Web"],
    href: "/industries/dermatology-skincare-clinics",
  },
  {
    id: "retail-discovery",
    category: "commerce",
    sector: "E-commerce & Retail",
    metric: "+37% Search Conv.",
    title: "Multimodal Visual Search & Inventory-Aware Shopping Copilot",
    summary:
      "Cut zero-result searches by 82% across a 60,000-SKU home-decor catalog using natural-language intent ranking and photo-to-SKU matching.",
    stack: ["Multimodal Search", "Headless Next.js", "Live Inventory", "A/B Evals"],
    href: "/industries/ecommerce-retail",
  },
];

export default function WorkPage() {
  const workSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Navkriti AI Case Studies",
    url: `${SITE_CONFIG.url}/work`,
  };

  return (
    <>
      <JsonLd data={workSchema} />

      <section className="swiss-grid-bg border-b border-border bg-surface-white py-16 lg:py-24">
        <div className="container-editorial max-w-3xl">
          <Badge variant="default">Our Work &amp; Case Studies</Badge>
          <h1 className="mt-5 text-display-lg text-ink-primary">
            Engineering Intelligence That Delivers Measurable Outcomes.
          </h1>
          <p className="mt-5 text-base leading-7 text-ink-muted md:text-lg md:leading-8">
            Every engagement is benchmarked against operational throughput,
            conversion lift, or retrieval precision before and after launch.
          </p>
        </div>
      </section>

      <section className="bg-surface-white py-16 lg:py-20">
        <div className="container-editorial">
          <h2 className="mb-6 text-headline-md text-ink-primary">
            Featured Enterprise Case Studies
          </h2>
          <WorkCaseStudiesTabs studies={CASE_STUDIES} />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
