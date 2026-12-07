import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Info, MapPin, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { FaqSection } from "@/components/shared/FaqSection";
import { JsonLd } from "@/components/shared/JsonLd";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { businessConfig } from "@/lib/business-config";
import { LOCATION_PAGES } from "@/lib/data/locations";

export function generateStaticParams() {
  return Object.keys(LOCATION_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const loc = LOCATION_PAGES[slug];
  if (!loc) return {};
  return {
    title: {
      absolute: `${loc.seoTitle} | Navkriti AI`,
    },
    description: loc.seoDescription,
    alternates: { canonical: `${businessConfig.siteUrl}${loc.routePath}` },
  };
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const loc = LOCATION_PAGES[slug];
  if (!loc) notFound();

  const pageUrl = `${businessConfig.siteUrl}${loc.routePath}`;

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: loc.seoTitle,
    description: loc.seoDescription,
    url: pageUrl,
    about: {
      "@id": `${businessConfig.siteUrl}/#organization`,
    },
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: loc.seoTitle,
    description: loc.seoDescription,
    provider: {
      "@id": `${businessConfig.siteUrl}/#organization`,
    },
    areaServed: loc.title,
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
        name: "Locations We Serve",
        item: `${businessConfig.siteUrl}/locations`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: loc.title,
        item: pageUrl,
      },
    ],
  };

  return (
    <>
      <JsonLd data={pageSchema} />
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
            <Link href="/locations" className="hover:text-brand-primary">
              Locations
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-brand-primary">{loc.title}</span>
          </nav>

          <div className="max-w-3xl">
            <Badge variant="orange">{loc.regionLabel}</Badge>
            <h1 className="mt-5 text-display-lg text-ink-primary">
              {loc.headline}
            </h1>
            <p className="mt-5 text-base leading-7 text-ink-muted md:text-lg md:leading-8">
              {loc.subheadline}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="btn-modern group inline-flex h-12 items-center gap-2 rounded-sm bg-brand-secondary px-6 text-sm font-medium text-white shadow-xs hover:bg-brand-secondary-hover"
              >
                <span>Discuss Your Project</span>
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

          <div className="mt-10 flex items-start gap-3 rounded-lg border border-brand-primary/20 bg-tint-indigo p-4 text-xs leading-5 text-slate-700">
            <Info
              className="mt-0.5 size-4 shrink-0 text-brand-primary"
              aria-hidden="true"
            />
            <p>{loc.relationshipNote}</p>
          </div>
        </div>
      </section>

      {/* Regional Context */}
      <section className="border-b border-border bg-surface-light py-16 lg:py-20">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="Regional Perspective"
                title={`Working with businesses in ${loc.title}`}
              />
              <div className="mt-5 flex flex-col gap-4 text-base leading-7 text-slate-600">
                {loc.introParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-lg border border-border bg-surface-white p-6 sm:p-8">
                <div className="flex items-center gap-2 text-brand-primary">
                  <MapPin className="size-4" aria-hidden="true" />
                  <h2 className="font-display text-lg font-semibold text-ink-primary">
                    {loc.supportingAreasTitle}
                  </h2>
                </div>
                <p className="mt-2 text-xs leading-5 text-ink-muted">
                  {loc.supportingAreasDescription}
                </p>
                <ul className="mt-5 flex flex-col divide-y divide-border">
                  {loc.supportingAreas.map((area) => (
                    <li key={area.name} className="py-3 first:pt-0 last:pb-0">
                      <div className="text-sm font-semibold text-ink-primary">
                        {area.name}
                      </div>
                      <p className="mt-0.5 text-xs leading-5 text-slate-600">
                        {area.focus}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services in Region */}
      <section className="bg-surface-white py-20 lg:py-24">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Services Available"
            title={`Websites, Mobile Apps, Custom Software & AI for ${loc.title}`}
            description="Every project starts with understanding your business requirements before deciding between custom software, conventional web/mobile apps or AI-enabled solutions."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {loc.serviceHighlights.map((srv) => (
              <Link
                key={srv.title}
                href={srv.href}
                className="card-elevate group flex flex-col justify-between rounded-lg border border-border bg-surface-white p-6 hover:border-brand-primary"
              >
                <div>
                  <h3 className="font-display text-lg font-semibold text-ink-primary group-hover:text-brand-primary">
                    {srv.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-slate-600">
                    {srv.description}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-brand-primary">
                  <span>Explore capability</span>
                  <ArrowRight
                    className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Key Industry Sectors in Region */}
      <section className="dark-grid-bg border-y border-border-dark bg-brand-tertiary py-20 text-white">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Key Sectors"
            title={`Industry Solutions Frequently Explored in ${loc.title}`}
            theme="dark"
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {loc.industryFocus.map((ind) => (
              <Link
                key={ind.title}
                href={ind.href}
                className="card-elevate-dark group flex flex-col justify-between rounded-lg border border-border-dark bg-brand-tertiary-deep p-6 hover:border-brand-secondary-bright/70"
              >
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {ind.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-slate-300">
                    {ind.description}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-orange-400">
                  <span>View industry details</span>
                  <ArrowRight
                    className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqSection items={loc.faqs} />
      <CtaBanner />
    </>
  );
}
