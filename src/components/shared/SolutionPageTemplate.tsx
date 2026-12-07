import Link from "next/link";
import { AlertCircle, ArrowRight, Check, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ConceptWorkflowDiagram,
  type ConceptDiagramData,
} from "@/components/shared/ConceptWorkflowDiagram";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { FaqSection, type FaqItem } from "@/components/shared/FaqSection";
import { JsonLd } from "@/components/shared/JsonLd";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { businessConfig } from "@/lib/business-config";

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
  overviewParagraphs: string[];
  primaryCtaLabel?: string;
  diagram: ConceptDiagramData;
  challenges: string[];
  capabilitiesTitle?: string;
  capabilitiesDescription?: string;
  capabilities: { title: string; description: string }[];
  applicationsTitle?: string;
  applications: { title: string; detail: string }[];
  integrationNotes: string[];
  approachSteps: { title: string; detail: string }[];
  oversightCallout?: {
    heading: string;
    body: string;
  };
  faqs: FaqItem[];
  relatedLinks: { label: string; href: string; description: string }[];
}

export function SolutionPageTemplate({ data }: { data: SolutionPageData }) {
  const pageUrl = `${businessConfig.siteUrl}${data.routePath}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: data.title,
    description: data.seoDescription,
    provider: {
      "@type": "Organization",
      name: businessConfig.name,
      url: businessConfig.siteUrl,
      telephone: businessConfig.contact.phoneE164,
    },
    areaServed: businessConfig.serviceAreas,
    url: pageUrl,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: businessConfig.siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: data.category,
        item: `${businessConfig.siteUrl}${data.categoryHref}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: data.title,
        item: pageUrl,
      },
    ],
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />

      <section className="hero-ambient border-b border-border bg-surface-white py-16 lg:py-24">
        <div className="container-editorial">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 font-mono text-xs text-ink-muted"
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
                  className="btn-modern group inline-flex h-12 items-center gap-2 rounded-sm bg-brand-secondary px-6 text-sm font-medium text-white shadow-xs hover:bg-brand-secondary-hover"
                >
                  <span>{data.primaryCtaLabel ?? "Discuss Your Project"}</span>
                  <ArrowRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <a
                  href={businessConfig.contact.phoneHref}
                  className="btn-modern inline-flex h-12 items-center gap-2 rounded-sm border border-border bg-surface-white px-6 text-sm font-medium text-ink-primary hover:border-brand-primary/40 hover:bg-surface-light"
                >
                  <Phone
                    className="size-4 text-brand-secondary"
                    aria-hidden="true"
                  />
                  <span>Call {businessConfig.contact.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ConceptWorkflowDiagram diagram={data.diagram} />
            </div>
          </div>
        </div>
      </section>

      {/* Understanding & Common Business Challenges */}
      <section className="border-b border-border bg-surface-light py-16 lg:py-20">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="Understanding Your Needs"
                title={`How ${data.title} fits into real business operations`}
              />
              <div className="mt-5 flex flex-col gap-4 text-base leading-7 text-slate-600">
                {data.overviewParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              {data.oversightCallout ? (
                <div className="mt-6 rounded-lg border border-brand-primary/20 bg-tint-indigo p-5">
                  <div className="flex items-start gap-3">
                    <AlertCircle
                      className="mt-0.5 size-5 shrink-0 text-brand-primary"
                      aria-hidden="true"
                    />
                    <div>
                      <h2 className="font-display text-sm font-semibold text-brand-primary">
                        {data.oversightCallout.heading}
                      </h2>
                      <p className="mt-1 text-xs leading-5 text-slate-700">
                        {data.oversightCallout.body}
                      </p>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-lg border border-border bg-surface-white p-6 sm:p-8">
                <h2 className="font-display text-xl font-semibold text-ink-primary">
                  Common Business Challenges Addressed
                </h2>
                <p className="mt-2 text-sm text-ink-muted">
                  Practical operational friction we frequently explore during
                  initial consultations:
                </p>
                <ul className="mt-5 flex flex-col gap-3.5">
                  {data.challenges.map((challenge) => (
                    <li
                      key={challenge}
                      className="flex items-start gap-3 text-sm leading-6 text-slate-700"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-secondary"
                      />
                      <span>{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities & Possible Features */}
      <section className="bg-surface-white py-20 lg:py-24">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Capabilities & Features"
            title={
              data.capabilitiesTitle ??
              `Possible capabilities for ${data.title}`
            }
            description={
              data.capabilitiesDescription ??
              "Every solution is scoped around your actual workflows, team roles and business priorities rather than a rigid template."
            }
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {data.capabilities.map((cap) => (
              <Card key={cap.title} interactive className="card-elevate h-full">
                <CardHeader>
                  <CardTitle>{cap.title}</CardTitle>
                </CardHeader>
                <CardContent className="pt-2">
                  <CardDescription>{cap.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Relevant Applications / Industry Scenarios */}
      <section className="border-t border-border bg-surface-light py-20 lg:py-24">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Practical Applications"
            title={
              data.applicationsTitle ??
              "Where businesses apply these capabilities"
            }
          />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.applications.map((app) => (
              <div
                key={app.title}
                className="rounded-lg border border-border bg-surface-white p-6"
              >
                <h3 className="font-display text-lg font-semibold text-ink-primary">
                  {app.title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-ink-muted">
                  {app.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultancy-Led Approach & Integration Considerations */}
      <section className="dark-grid-bg border-y border-border-dark bg-brand-tertiary py-20 text-white lg:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Consultancy-Led Delivery"
                title="Planned around your existing systems and team"
                description="Scope, integration depth and rollout steps are agreed together after understanding how your business works."
                theme="dark"
              />
              <div className="mt-8 rounded-lg border border-border-dark bg-brand-tertiary-deep p-6">
                <div className="text-label-mono text-orange-400">
                  Customisation &amp; Integration Considerations
                </div>
                <ul className="mt-4 flex flex-col gap-3">
                  {data.integrationNotes.map((item) => (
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
                {data.approachSteps.map((ws, idx) => (
                  <li key={ws.title} className="flex gap-5 p-6">
                    <span className="font-mono text-sm font-medium text-orange-400">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {ws.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-6 text-slate-300">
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
            eyebrow="Related Capabilities"
            title="Explore connected services and solutions"
          />
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.relatedLinks.map((rel) => (
              <Link
                key={rel.href}
                href={rel.href}
                className="card-elevate group rounded-lg border border-border bg-surface-white p-6 hover:border-brand-primary"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-ink-primary group-hover:text-brand-primary">
                    {rel.label}
                  </h3>
                  <ArrowRight
                    className="size-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-brand-primary"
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
