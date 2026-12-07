import type { Metadata } from "next";
import { OverviewPageTemplate } from "@/components/shared/OverviewPageTemplate";
import { SITE_CONFIG } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Industries Overview — Domain-Specific AI & Software Solutions",
  description:
    "Explore Navkriti AI's specialized solutions across healthcare clinics, marble & stone, architecture & interiors, e-commerce, and manufacturing.",
  alternates: { canonical: `${SITE_CONFIG.url}/industries` },
};

export default function IndustriesOverviewPage() {
  return (
    <OverviewPageTemplate
      routePath="/industries"
      eyebrow="Industries Overview"
      headline="Domain-tuned AI systems built for real-world operating constraints."
      subheadline="Generic software breaks on industry edge cases. We bring pre-validated workflows, compliance guardrails, and visual/RAG accelerators across eight core verticals."
      sectionEyebrow="Eight Core Verticals"
      sectionTitle="Healthcare, architectural materials, retail, and industrial operations"
      sectionDescription="Select your industry to inspect reference architectures, benchmarks, and production deliverables."
      items={[
        {
          code: "01",
          title: "Homeopathy Clinics",
          description: "Constitutional case-taking copilots, private repertory RAG retrieval, and chronic-care follow-up automation.",
          href: "/industries/homeopathy-clinics",
          metric: "-52% Case Note Time",
          highlights: ["Digital Intake", "Repertory RAG", "Recall Cadence"],
        },
        {
          code: "02",
          title: "Dermatology & Skincare Clinics",
          description: "24/7 patient concierge, consent-logged visual progress vaults, and multi-session adherence reminders.",
          href: "/industries/dermatology-skincare-clinics",
          metric: "-41% No-Shows",
          highlights: ["Visual Timelines", "Post-Care Guides", "Smart Booking"],
        },
        {
          code: "03",
          title: "IVF & Fertility Centres",
          description: "Doctor-approved confidential patient concierge, cycle milestone companions, and counselor handoff briefs.",
          href: "/industries/ivf-fertility-centres",
          metric: "+44% Consult Lift",
          highlights: ["Clinical Guardrails", "Cycle Timeline", "Multi-Centre CRM"],
        },
        {
          code: "04",
          title: "Dental Clinics",
          description: "Interactive treatment plan explainers, 6-month hygiene recall automation, and waitlist backfill.",
          href: "/industries/dental-clinics",
          metric: "+31% Case Acceptance",
          highlights: ["24/7 Triage", "Plan Recaps", "DSO Analytics"],
        },
        {
          code: "05",
          title: "Marble, Stone & Tiles",
          description: "Real-time AI room & bookmatch visualizers connected to live yard lot inventory and B2B dealer quotes.",
          href: "/industries/marble-stone-tiles",
          metric: "3.1x Quote Speed",
          highlights: ["Slab Visualizer", "Lot Inventory", "Dealer Portal"],
        },
        {
          code: "06",
          title: "Architecture & Interior Design",
          description: "Rapid spatial finish exploration, searchable material/vendor RAG libraries, and BOQ client approval portals.",
          href: "/industries/architecture-interior-design",
          metric: "3.5x Faster Sign-Off",
          highlights: ["Finish Swaps", "Material RAG", "BOQ Approvals"],
        },
        {
          code: "07",
          title: "E-commerce & Retail",
          description: "Multimodal semantic & visual product discovery, live-stock shopping copilots, and post-purchase support agents.",
          href: "/industries/ecommerce-retail",
          metric: "+37% Search Conv.",
          highlights: ["Visual Search", "Shopping Copilot", "Headless Next.js"],
        },
        {
          code: "08",
          title: "Manufacturing & Distribution",
          description: "Automated PO/RFQ extraction into ERP, technician manual RAG copilots, and B2B distributor portals.",
          href: "/industries/manufacturing-distribution",
          metric: "9x Faster PO Entry",
          highlights: ["PO Agents", "Manuals RAG", "Distributor Portal"],
        },
      ]}
      principles={[
        { title: "Compliance-Aware by Default", detail: "Clinical privacy boundaries for healthcare and strict IP isolation for architectural & industrial clients." },
        { title: "Seamless Legacy Integration", detail: "Connect to Tally, SAP, clinic management software, Shopify, and WhatsApp without disruptive rip-and-replace." },
        { title: "Measurable Commercial KPIs", detail: "Every vertical solution targets concrete conversion, retention, or operational throughput benchmarks." },
      ]}
      faqs={[
        { question: "What if our organization operates outside these eight verticals?", answer: "Our underlying engineering patterns—Agentic AI, private RAG, visualizers, and custom web/mobile platforms—adapt cleanly to any data-rich B2B or B2C enterprise." },
        { question: "Are these turnkey SaaS products or custom-engineered systems?", answer: "We combine proven architectural accelerators with bespoke engineering so you deploy fast while retaining 100% ownership and custom process fit." },
      ]}
    />
  );
}
