import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { StaggerItem, StaggerList } from "@/components/motion/StaggerList";

const ENGAGEMENT_STEPS = [
  {
    step: "01",
    duration: "Weeks 1–2",
    title: "AI Readiness & Architecture Audit",
    detail:
      "Map workflows, data quality, security boundaries, and ROI benchmarks before writing production code.",
  },
  {
    step: "02",
    duration: "Weeks 3–5",
    title: "Evaluated Prototype & Guardrails",
    detail:
      "Build a working vertical slice against golden test datasets with latency, cost, and accuracy telemetry.",
  },
  {
    step: "03",
    duration: "Weeks 6–10",
    title: "Production Hardening & Integration",
    detail:
      "Integrate SSO, RBAC, ERP/CRM connectors, CI/CD observability, and human-in-the-loop review queues.",
  },
  {
    step: "04",
    duration: "Ongoing",
    title: "Enablement & Model Governance",
    detail:
      "Hand over full source code and runbooks, or retain our engineers for continuous eval tuning and scaling.",
  },
];

const FEATURED_OUTCOMES = [
  {
    sector: "Marble, Stone & Tiles",
    metric: "3.1x faster quote-to-order",
    title: "AI Slab Visualizer & B2B Dealer Portal for a Multi-State Stone Exporter",
    summary:
      "Replaced manual sample photography with instant room visualization and automated batch-matched dealer quoting across 14,000+ SKUs.",
  },
  {
    sector: "Healthcare · IVF & Clinics",
    metric: "42% drop in admin hours",
    title: "Patient Journey Copilot & Smart Recall Engine for Multi-City Fertility Centres",
    summary:
      "Automated empathetic appointment triage, cycle reminders, and clinician documentation summaries under strict privacy controls.",
  },
];

export function ProcessAndProof() {
  return (
    <section className="bg-surface-white py-20 lg:py-24">
      <div className="container-editorial">
        <SectionHeader
          eyebrow="Execution Methodology"
          title="From AI Curiosity to Real Business Impact."
          description="No open-ended R&D black boxes. Every milestone produces verifiable engineering artifacts."
        />

        <StaggerList className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {ENGAGEMENT_STEPS.map((item) => (
            <StaggerItem key={item.step} className="h-full">
              <div className="card-elevate flex h-full flex-col rounded-lg border border-border bg-surface-white p-6 hover:border-brand-primary/40">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-medium text-brand-secondary-accessible">
                    {item.step}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">
                    {item.duration}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink-muted">
                  {item.detail}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerList>

        <div className="mt-20 border-t border-border pt-16">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="Selected Outcomes"
              title="Proven delivery across complex operating environments"
            />
            <Link
              href="/work"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-brand-primary hover:underline"
            >
              <span>All case studies</span>
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <StaggerList className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {FEATURED_OUTCOMES.map((study) => (
              <StaggerItem key={study.title} className="h-full">
                <div className="card-elevate flex h-full flex-col justify-between rounded-lg border border-border bg-surface-light p-8 hover:border-brand-primary/40">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="default">{study.sector}</Badge>
                      <Badge variant="orange">{study.metric}</Badge>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-ink-primary">
                      {study.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-ink-muted">
                      {study.summary}
                    </p>
                  </div>
                  <div className="mt-6 pt-4">
                    <Link
                      href="/work"
                      className="group inline-flex items-center gap-1.5 text-sm font-medium text-brand-primary hover:underline"
                    >
                      <span>Read architecture breakdown</span>
                      <ArrowRight
                        className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerList>
        </div>
      </div>
    </section>
  );
}
