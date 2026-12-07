import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { StaggerItem, StaggerList } from "@/components/motion/StaggerList";

const SYSTEMS = [
  {
    tag: "AGENTIC AUTOMATION",
    title: "Autonomous Multi-Step Workflows",
    metric: "68% faster cycle time",
    summary:
      "Tool-calling agents that orchestrate CRM, ERP, email, and ticketing systems with deterministic approval gates and complete audit trails.",
    href: "/ai-solutions/agentic-ai-workflow-automation",
  },
  {
    tag: "ENTERPRISE RAG",
    title: "Citation-Grounded Knowledge Copilots",
    metric: "< 1.5% hallucination rate",
    summary:
      "Hybrid dense + sparse retrieval with document-level ACLs, semantic chunking, and verifiable inline citations across proprietary repositories.",
    href: "/ai-solutions/rag-knowledge-assistants",
  },
  {
    tag: "VISUAL INTELLIGENCE",
    title: "AI Visualizers & Guided Discovery",
    metric: "2.4x higher conversion",
    summary:
      "Instant room/surface visualization and multimodal search for marble, stone, tiles, interiors, and high-SKU retail catalogs.",
    href: "/ai-solutions/ai-visualizers-product-discovery",
  },
];

export function AiSystemsShowcase() {
  return (
    <section className="dark-grid-bg border-y border-border-dark bg-brand-tertiary py-20 text-white lg:py-24">
      <div className="container-editorial">
        <SectionHeader
          eyebrow="Production AI Architecture"
          title="AI Is Powerful. Knowing Where to Apply It Is What Matters."
          description="Every AI system we ship includes evaluation harnesses, latency budgets, fallback routing, and strict role-based access control."
          theme="dark"
        />

        <StaggerList className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SYSTEMS.map((sys) => (
            <StaggerItem key={sys.href} className="h-full">
              <Link
                href={sys.href}
                className="card-elevate-dark group flex h-full flex-col justify-between rounded-lg border border-border-dark bg-brand-tertiary-deep p-6 hover:border-brand-secondary-bright/70"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium tracking-wider text-orange-400">
                      {sys.tag}
                    </span>
                    <ArrowUpRight
                      className="size-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-white">
                    {sys.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    {sys.summary}
                  </p>
                </div>
                <div className="mt-6 border-t border-border-dark pt-4 font-mono text-xs text-indigo-200">
                  BENCHMARK &middot; {sys.metric}
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerList>
      </div>
    </section>
  );
}
