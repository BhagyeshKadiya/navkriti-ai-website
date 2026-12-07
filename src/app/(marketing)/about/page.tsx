import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { JsonLd } from "@/components/shared/JsonLd";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { SITE_CONFIG } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "About Navkriti AI — Engineering-First AI Consulting Partner",
  description:
    "Learn about Navkriti AI's engineering philosophy, security-first governance standards, and commitment to production-grade enterprise AI.",
  alternates: { canonical: `${SITE_CONFIG.url}/about` },
};

const PRINCIPLES = [
  {
    code: "01",
    title: "Architecture Before Hype",
    detail:
      "We only recommend AI where deterministic software falls short—and we pair every model with strict schemas, evaluation suites, and fallback paths.",
  },
  {
    code: "02",
    title: "Complete Client Sovereignty",
    detail:
      "Your data stays in your cloud boundary, your models never leak proprietary IP, and 100% of source code transfers cleanly to your organization.",
  },
  {
    code: "03",
    title: "Principal-Led Delivery",
    detail:
      "Senior systems architects stay hands-on from the initial readiness audit through production deployment—no bait-and-switch staffing.",
  },
  {
    code: "04",
    title: "Measurable Business Telemetry",
    detail:
      "Every deployment ships with live accuracy, latency, cost, and ROI dashboards so executive sponsors see concrete value every week.",
  },
];

const SECURITY_PILLARS = [
  "Private VPC & Zero-Data-Retention LLM Endpoints",
  "Document-Level RBAC & SSO/SAML Authentication",
  "Automated PII Redaction & Immutable Audit Logs",
  "OWASP Security Headers & Strict Static Analysis",
];

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Navkriti AI",
    url: `${SITE_CONFIG.url}/about`,
  };

  return (
    <>
      <JsonLd data={aboutSchema} />

      <section className="border-b border-border bg-surface-white py-16 lg:py-24">
        <div className="container-editorial">
          <div className="max-w-3xl">
            <Badge variant="default">About Navkriti AI</Badge>
            <h1 className="mt-5 text-display-lg text-ink-primary">
              Bridging deep AI engineering with executive-level clarity.
            </h1>
            <p className="mt-5 text-base leading-7 text-ink-muted md:text-lg md:leading-8">
              Navkriti AI was founded to solve a recurring enterprise gap:
              consulting decks that never ship, and AI prototypes that collapse
              under real production traffic. We unite principal software
              architects and applied AI engineers into one accountable delivery
              partner.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex h-12 items-center gap-2 rounded-sm bg-brand-secondary px-6 text-sm font-medium text-white transition-colors hover:bg-brand-secondary-hover"
              >
                <span>Meet Our Engineering Team</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/work"
                className="inline-flex h-12 items-center rounded-sm border border-border px-6 text-sm font-medium text-ink-primary transition-colors hover:bg-surface-light"
              >
                Explore Case Studies
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-light py-20 lg:py-24">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Operating Principles"
            title="How we build systems enterprises trust"
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PRINCIPLES.map((p) => (
              <div
                key={p.code}
                className="rounded-lg border border-border bg-surface-white p-8"
              >
                <span className="font-mono text-xs font-medium text-brand-secondary-accessible">
                  {p.code}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-ink-primary">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink-muted">
                  {p.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border-dark bg-brand-tertiary py-20 text-white">
        <div className="container-editorial">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="Security & Governance"
                title="Built for regulated healthcare, finance, and enterprise IP"
                description="Security is not a post-launch checklist. We design tenant isolation, audit trails, and zero-retention inference into sprint zero."
                theme="dark"
              />
            </div>
            <div className="lg:col-span-6">
              <ul className="divide-y divide-border-dark rounded-lg border border-border-dark bg-brand-tertiary-deep">
                {SECURITY_PILLARS.map((pillar) => (
                  <li key={pillar} className="flex items-center gap-3 p-5 text-sm text-slate-200">
                    <ShieldCheck
                      className="size-5 shrink-0 text-brand-secondary"
                      aria-hidden="true"
                    />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
