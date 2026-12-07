import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ProductPreviewFrame } from "@/components/shared/ProductPreviewFrame";

const HERO_METRICS = [
  { label: "Retrieval Precision", value: "98.4%", status: "+14.2% vs baseline" },
  { label: "Median Latency", value: "420ms", status: "P95 < 850ms" },
  { label: "Tasks Automated", value: "1.4M+", status: "Zero data leakage" },
];

const HERO_ROWS = [
  {
    code: "01",
    label: "Agentic ERP Order Triage",
    detail: "Multi-step verification with deterministic policy guardrails",
    badge: "AGENTIC AI",
  },
  {
    code: "02",
    label: "Private RAG Knowledge Copilot",
    detail: "Citation-backed answers across 240K+ SOPs & clinical records",
    badge: "RAG · SOC2",
  },
  {
    code: "03",
    label: "Real-Time Surface & Room Visualizer",
    detail: "Sub-second material rendering for stone, tiles & interiors",
    badge: "VISION AI",
  },
];

const TRUST_SIGNALS = [
  "Private VPC & On-Premise Deployments",
  "Deterministic Guardrails & Eval Suites",
  "Full IP & Source Code Ownership",
];

export function HeroSection() {
  return (
    <section className="swiss-grid-bg border-b border-border bg-surface-white py-16 lg:py-24">
      <div className="container-editorial">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Badge variant="orange">Enterprise AI &amp; Software Engineering</Badge>
            <h1 className="mt-5 text-display-lg text-ink-primary">
              Transform Your Business with AI &amp; Intelligent Technology.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-ink-muted md:text-lg md:leading-8">
              Navkriti AI partners with CTOs, founders, and operating leaders to
              design, build, and govern custom AI agents, RAG knowledge
              assistants, visualizers, and mission-critical web &amp; mobile
              platforms.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex h-12 items-center gap-2 rounded-sm bg-brand-secondary px-6 text-sm font-medium text-white transition-colors hover:bg-brand-secondary-hover focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2"
              >
                <span>Book AI Consultation</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/work"
                className="inline-flex h-12 items-center rounded-sm border border-border px-6 text-sm font-medium text-ink-primary transition-colors hover:bg-surface-light focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2"
              >
                Explore Case Studies
              </Link>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-border pt-6 text-xs font-medium text-ink-muted">
              {TRUST_SIGNALS.map((signal) => (
                <li key={signal} className="flex items-center gap-2">
                  <CheckCircle2
                    className="size-4 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span>{signal}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <ProductPreviewFrame
              title="Navkriti Production AI Control Plane"
              endpoint="vpc://enterprise-prod.navkriti.ai"
              metrics={HERO_METRICS}
              rows={HERO_ROWS}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
