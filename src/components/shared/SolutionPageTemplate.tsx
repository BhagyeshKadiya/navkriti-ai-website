import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { FaqSection, type FaqItem } from "@/components/shared/FaqSection";
import { JsonLd } from "@/components/shared/JsonLd";
import {
  ProductPreviewFrame,
  type PreviewLogRow,
  type TelemetryMetric,
} from "@/components/shared/ProductPreviewFrame";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { SITE_CONFIG } from "@/lib/navigation";

export interface SolutionPageData {
  slug: string;
  routePath: string;
  category: string;
  categoryHref: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  primaryCtaLabel?: string;
  preview: {
    title: string;
    endpoint: string;
    metrics: TelemetryMetric[];
    rows: PreviewLogRow[];
  };
  kpis: { value: string; label: string; context: string }[];
  capabilities: { code: string; title: string; description: string }[];
  workflowSteps: { step: string; title: string; detail: string }[];
  deliverables: string[];
  faqs: FaqItem[];
  relatedLinks: { label: string; href: string; description: string }[];
}

export function SolutionPageTemplate({ data }: { data: SolutionPageData }) {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: data.title,
    description: data.seoDescription,
    provider: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    url: `${SITE_CONFIG.url}${data.routePath}`,
  };

  return (
    <>
      <JsonLd data={serviceSchema} />

      {/* Hero Band */}
      <section className="swiss-grid-bg border-b border-border bg-surface-white py-16 lg:py-24">
        <div className="container-editorial">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 font-mono text-xs text-ink-muted"
          >
            <Link href="/" className="hover:text-brand-primary">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href={data.categoryHref} className="hover:text-brand-primary">
              {data.category}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-brand-primary">{data.title}</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Badge variant="default">{data.eyebrow}</Badge>
              <h1 className="mt-5 text-display-lg text-ink-primary">
                {data.headline}
              </h1>
              <p className="mt-5 text-base leading-7 text-ink-muted md:text-lg md:leading-8">
                {data.subheadline}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center gap-2 rounded-sm bg-brand-secondary px-6 text-sm font-medium text-white transition-colors hover:bg-brand-secondary-hover"
                >
                  <span>{data.primaryCtaLabel ?? "Book AI Consultation"}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/work"
                  className="inline-flex h-12 items-center rounded-sm border border-border px-6 text-sm font-medium text-ink-primary transition-colors hover:bg-surface-light"
                >
                  View Case Studies
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ProductPreviewFrame
                title={data.preview.title}
                endpoint={data.preview.endpoint}
                metrics={data.preview.metrics}
                rows={data.preview.rows}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Measurable Outcomes Band */}
      <section className="border-b border-border bg-surface-light py-14">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {data.kpis.map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-lg border border-border bg-surface-white p-6"
              >
                <div className="font-display text-3xl font-bold tracking-tight text-brand-primary md:text-4xl">
                  {kpi.value}
                </div>
                <div className="mt-2 text-sm font-semibold text-ink-primary">
                  {kpi.label}
                </div>
                <p className="mt-1 text-xs leading-5 text-ink-muted">
                  {kpi.context}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="bg-surface-white py-20 lg:py-24">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Core Capabilities"
            title={`What we engineer for ${data.title}`}
            description="Modular, observable components designed to integrate cleanly with your existing cloud, data, and identity stack."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {data.capabilities.map((cap) => (
              <Card key={cap.code} interactive>
                <CardHeader>
                  <span className="font-mono text-xs font-medium text-brand-secondary-accessible">
                    {cap.code}
                  </span>
                  <CardTitle className="mt-1">{cap.title}</CardTitle>
                </CardHeader>
                <CardContent className="pt-3">
                  <CardDescription>{cap.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Editorial Architecture Workflow Band */}
      <section className="dark-grid-bg border-y border-border-dark bg-brand-tertiary py-20 text-white lg:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Delivery Architecture"
                title="Disciplined execution from discovery to production"
                description="Every engagement follows verifiable engineering gates, automated evaluation benchmarks, and zero-downtime rollout."
                theme="dark"
              />
              <div className="mt-8 rounded-lg border border-border-dark bg-brand-tertiary-deep p-6">
                <div className="text-label-mono text-orange-400">
                  Production Deliverables
                </div>
                <ul className="mt-4 flex flex-col gap-3">
                  {data.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-orange-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ol className="divide-y divide-border-dark rounded-lg border border-border-dark bg-brand-tertiary-deep">
                {data.workflowSteps.map((ws) => (
                  <li key={ws.step} className="flex gap-5 p-6">
                    <span className="font-mono text-sm font-medium text-orange-400">
                      {ws.step}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {ws.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-6 text-slate-400">
                        {ws.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Related Capabilities */}
      <section className="bg-surface-white py-20">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Adjacent Solutions"
            title="Continue exploring Navkriti AI"
          />
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.relatedLinks.map((rel) => (
              <Link
                key={rel.href}
                href={rel.href}
                className="group rounded-lg border border-border bg-surface-white p-6 transition-colors hover:border-brand-primary"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-ink-primary group-hover:text-brand-primary">
                    {rel.label}
                  </h3>
                  <ArrowRight
                    className="size-4 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-brand-primary"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2 text-sm leading-6 text-ink-muted">
                  {rel.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqSection items={data.faqs} />
      <CtaBanner />
    </>
  );
}
