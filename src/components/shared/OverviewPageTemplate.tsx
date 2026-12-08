import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { FaqSection, type FaqItem } from "@/components/shared/FaqSection";
import { JsonLd } from "@/components/shared/JsonLd";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { businessConfig } from "@/lib/business-config";
import { buildBreadcrumbSchema } from "@/lib/seo-metadata";

export interface OverviewCardItem {
  categoryTag: string;
  title: string;
  description: string;
  challengesSummary?: string;
  href: string;
  highlights: string[];
  ctaLabel?: string;
}

interface OverviewPageTemplateProps {
  routePath: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  primaryCtaLabel?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  sectionEyebrow: string;
  sectionTitle: string;
  sectionDescription: string;
  items: OverviewCardItem[];
  principlesEyebrow?: string;
  principlesTitle?: string;
  principles: { title: string; detail: string }[];
  faqs: FaqItem[];
  ctaTitle?: string;
  ctaDescription?: string;
}

export function OverviewPageTemplate({
  routePath,
  eyebrow,
  headline,
  subheadline,
  primaryCtaLabel = "Discuss Your Project",
  secondaryCtaLabel = `Call ${businessConfig.contact.phoneDisplay}`,
  secondaryCtaHref = businessConfig.contact.phoneHref,
  sectionEyebrow,
  sectionTitle,
  sectionDescription,
  items,
  principlesEyebrow = "Our Approach",
  principlesTitle = "How we plan, build and support solutions",
  principles,
  faqs,
  ctaTitle,
  ctaDescription,
}: OverviewPageTemplateProps) {
  const pageUrl = `${businessConfig.siteUrl}${routePath}`;
  const isPhoneSecondary = secondaryCtaHref.startsWith("tel:");

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: headline,
    description: subheadline,
    url: pageUrl,
    isPartOf: {
      "@id": `${businessConfig.siteUrl}/#website`,
    },
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: sectionTitle,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.title,
      description: item.description,
      url: `${businessConfig.siteUrl}${item.href}`,
    })),
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: eyebrow, path: routePath },
  ]);

  return (
    <>
      <JsonLd data={collectionSchema} />
      <JsonLd data={itemListSchema} />
      <JsonLd data={breadcrumbSchema} />

      <section className="hero-ambient border-b border-border bg-surface-white py-16 lg:py-24">
        <div className="container-editorial">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 font-mono text-xs text-ink-muted"
          >
            <Link href="/" className="hover:text-brand-primary">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-brand-primary">{eyebrow}</span>
          </nav>

          <div className="max-w-3xl">
            <div className="animate-hero-in">
              <Badge variant="default">{eyebrow}</Badge>
            </div>
            <h1 className="animate-hero-in animate-hero-delay-1 mt-5 text-display-lg text-ink-primary">
              {headline}
            </h1>
            <p className="animate-hero-in animate-hero-delay-2 mt-5 text-base leading-7 text-ink-muted md:text-lg md:leading-8">
              {subheadline}
            </p>
            <div className="animate-hero-in animate-hero-delay-3 mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="btn-modern group inline-flex h-12 items-center gap-2 rounded-sm bg-brand-secondary px-6 text-sm font-medium text-white shadow-xs hover:bg-brand-secondary-hover"
              >
                <span>{primaryCtaLabel}</span>
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              {isPhoneSecondary ? (
                <a
                  href={secondaryCtaHref}
                  className="btn-modern inline-flex h-12 items-center gap-2 rounded-sm border border-border bg-surface-white px-6 text-sm font-medium text-ink-primary hover:border-brand-primary/40 hover:bg-surface-light"
                >
                  <Phone
                    className="size-4 text-brand-secondary"
                    aria-hidden="true"
                  />
                  <span>{secondaryCtaLabel}</span>
                </a>
              ) : (
                <Link
                  href={secondaryCtaHref}
                  className="btn-modern inline-flex h-12 items-center rounded-sm border border-border bg-surface-white px-6 text-sm font-medium text-ink-primary hover:border-brand-primary/40 hover:bg-surface-light"
                >
                  {secondaryCtaLabel}
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-light py-20 lg:py-24">
        <div className="container-editorial">
          <SectionHeader
            eyebrow={sectionEyebrow}
            title={sectionTitle}
            description={sectionDescription}
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <Card key={item.href} interactive className="card-elevate h-full">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="orange">{item.categoryTag}</Badge>
                  </div>
                  <CardTitle className="mt-3">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-4 pt-3">
                  <CardDescription>{item.description}</CardDescription>
                  {item.challengesSummary ? (
                    <p className="rounded-md border border-border/80 bg-surface-light p-3 text-xs leading-5 text-slate-600">
                      <span className="font-semibold text-ink-primary">
                        Addresses:{" "}
                      </span>
                      {item.challengesSummary}
                    </p>
                  ) : null}
                  <ul className="flex flex-wrap gap-2">
                    {item.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="rounded-sm border border-border bg-surface-white px-2.5 py-1 text-xs text-ink-muted"
                      >
                        {hl}
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-brand-primary hover:underline"
                  >
                    <span>{item.ctaLabel ?? `Explore ${item.title}`}</span>
                    <ArrowRight
                      className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="dark-grid-bg border-y border-border-dark bg-brand-tertiary py-20 text-white">
        <div className="container-editorial">
          <SectionHeader
            eyebrow={principlesEyebrow}
            title={principlesTitle}
            theme="dark"
          />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {principles.map((p) => (
              <div
                key={p.title}
                className="card-elevate-dark rounded-lg border border-border-dark bg-brand-tertiary-deep p-6 hover:border-brand-secondary-bright/60"
              >
                <h3 className="font-display text-lg font-semibold text-white">
                  {p.title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-slate-300">
                  {p.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection items={faqs} />
      <CtaBanner title={ctaTitle} description={ctaDescription} />
    </>
  );
}
