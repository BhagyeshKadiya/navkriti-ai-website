import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { StaggerItem, StaggerList } from "@/components/motion/StaggerList";
import { SectionHeader } from "@/components/shared/SectionHeader";

const AI_APPLICATIONS = [
  {
    tag: "AI AGENTS & WORKFLOWS",
    title: "Agentic AI & Task Coordination",
    summary:
      "AI agents that read incoming requests, look up relevant context across connected tools and prepare structured actions for staff approval.",
    useCase: "Lead preparation, internal support & workflow triage",
    href: "/ai-solutions/agentic-ai-workflow-automation",
  },
  {
    tag: "BUSINESS KNOWLEDGE",
    title: "RAG & Knowledge Assistants",
    summary:
      "Help employees and sales teams find source-referenced answers across approved company manuals, SOPs, policies and product specifications.",
    useCase: "Internal SOP lookup & technical catalogue Q&A",
    href: "/ai-solutions/rag-knowledge-assistants",
  },
  {
    tag: "PRODUCT EXPLORATION",
    title: "AI Visualizers & Visual Similarity Search",
    summary:
      "Let buyers and architects preview marble, stone and tiles in room spaces or upload reference photos to explore visually similar catalogue items.",
    useCase: "Stone, tile, interior & retail catalogue discovery",
    href: "/ai-solutions/ai-visualizers",
  },
  {
    tag: "CUSTOMER COMMUNICATION",
    title: "Conversational & Voice Assistants",
    summary:
      "Answer everyday service enquiries, guide product exploration and capture structured appointment or callback requests with clear human handover.",
    useCase: "Website chat, booking requests & overflow call routing",
    href: "/ai-solutions/conversational-ai-chatbots",
  },
  {
    tag: "DOCUMENTS & RECORDS",
    title: "Intelligent Document Processing",
    summary:
      "Extract, classify and summarise purchase orders, invoices and forms into a clean side-by-side screen for quick human verification.",
    useCase: "Supplier invoices, dealer POs & operational forms",
    href: "/ai-solutions/intelligent-document-processing",
  },
  {
    tag: "TAILORED INTEGRATION",
    title: "Custom AI & Governance",
    summary:
      "Integrate AI features safely into your existing software with role-based permissions, realistic scenario testing and human oversight.",
    useCase: "Existing CRM/ERP enhancements & responsible AI rules",
    href: "/ai-solutions/custom-ai-development-integration",
  },
];

export function AiSystemsShowcase() {
  return (
    <section className="dark-grid-bg border-y border-border-dark bg-brand-tertiary py-20 text-white lg:py-24">
      <div className="container-editorial">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Applied AI Capabilities"
            title="Bring AI Into the Way Your Business Works"
            description="Practical AI applications for customer communication, company knowledge, visual product discovery, documents and everyday workflows—introduced where they genuinely add value."
            theme="dark"
          />
          <Link
            href="/ai-solutions"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-orange-400 hover:underline"
          >
            <span>Explore all AI solutions</span>
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <StaggerList className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {AI_APPLICATIONS.map((sys) => (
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
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    {sys.summary}
                  </p>
                </div>
                <div className="mt-6 border-t border-border-dark pt-4 text-xs text-indigo-200">
                  {sys.useCase}
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerList>
      </div>
    </section>
  );
}
