import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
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
import { FaqSection } from "@/components/shared/FaqSection";
import { JsonLd } from "@/components/shared/JsonLd";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { businessConfig } from "@/lib/business-config";
import {
  AI_CONSULTING_OVERVIEW_ITEMS,
  CONSULTING_AREAS,
} from "@/lib/data/ai-consulting";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "AI & Business Technology Consulting | Navkriti AI",
  description:
    "Explore AI opportunities, understand software requirements and plan custom technology solutions around your business challenges.",
  routePath: "/ai-consulting",
  absoluteTitle: true,
});

export default function AiConsultingOverviewPage() {
  const pageUrl = `${businessConfig.siteUrl}/ai-consulting`;

  const consultingSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "AI & Business Technology Consulting | Navkriti AI",
    description:
      "Explore AI opportunities, understand software requirements and plan custom technology solutions around your business challenges.",
    url: pageUrl,
    isPartOf: {
      "@id": `${businessConfig.siteUrl}/#website`,
    },
    about: {
      "@id": `${businessConfig.siteUrl}/#organization`,
    },
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Consulting", path: "/ai-consulting" },
  ]);

  return (
    <>
      <JsonLd data={consultingSchema} />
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
            <span className="text-brand-primary">Consulting</span>
          </nav>

          <div className="max-w-3xl">
            <Badge variant="default">AI &amp; Technology Consulting</Badge>
            <h1 className="mt-5 text-display-lg text-ink-primary">
              Let&apos;s Find the Right Technology for Your Business
            </h1>
            <p className="mt-5 text-base leading-7 text-ink-muted md:text-lg md:leading-8">
              Businesses do not always know beforehand which software,
              automation or AI solution they require—and they should not have
              to. Navkriti AI begins by understanding your business, your daily
              operations, your existing tools and the practical challenges you
              want to address.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="btn-modern group inline-flex h-12 items-center gap-2 rounded-sm bg-brand-secondary px-6 text-sm font-medium text-white shadow-xs hover:bg-brand-secondary-hover"
              >
                <span>Discuss Your Business Requirements</span>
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
        </div>
      </section>

      {/* Ten Consulting Capabilities */}
      <section className="border-b border-border bg-surface-light py-20 lg:py-24">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="What We Help You Explore"
            title="Consultancy-Led Guidance Before Development"
            description="Every engagement is shaped around your individual project—without fixed calendar promises, predetermined slide packages or exaggerated projections."
          />

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
            {CONSULTING_AREAS.map((area) => (
              <div
                key={area.title}
                className="flex items-start gap-3.5 rounded-lg border border-border bg-surface-white p-6"
              >
                <CheckCircle2
                  className="mt-0.5 size-5 shrink-0 text-brand-primary"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="font-display text-lg font-semibold text-ink-primary">
                    {area.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">
                    {area.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Focused Consulting Tracks */}
      <section className="bg-surface-white py-20 lg:py-24">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Focused Consulting Tracks"
            title="Explore Our Dedicated Consulting Guides"
            description="Scope and implementation stages depend on the individual project and existing software landscape."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {AI_CONSULTING_OVERVIEW_ITEMS.map((item) => (
              <Card key={item.href} interactive className="card-elevate h-full">
                <CardHeader>
                  <Badge variant="orange">{item.categoryTag}</Badge>
                  <CardTitle className="mt-3">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-4 pt-2">
                  <CardDescription>{item.description}</CardDescription>
                  <ul className="flex flex-wrap gap-2">
                    {item.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="rounded-sm border border-border bg-surface-light px-2.5 py-1 text-xs text-ink-muted"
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
                    <span>Explore {item.title}</span>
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

      <FaqSection
        items={[
          {
            question: "What does a consultancy-led development approach mean?",
            answer:
              "It means we never jump straight into building software or forcing AI onto a problem. First we listen to how your business operates, identify the real bottleneck, review existing tools and data, and recommend the simplest practical solution.",
          },
          {
            question: "How does Navkriti AI structure a technology consultation?",
            answer:
              "Every business has different workflows, data readiness and team structures, so scope and next steps depend on the individual project. We begin by listening to your requirements and discussing practical options openly before any development begins.",
          },
          {
            question: "Can we speak with Navkriti AI even if we only have an early idea?",
            answer: `Yes. Many conversations begin with a business challenge rather than a finished specification. Call us on ${businessConfig.contact.phoneDisplay} to talk through what you have in mind.`,
          },
        ]}
      />

      <CtaBanner
        primaryLabel="Discuss Your Business Requirements"
        secondaryLabel={`Call ${businessConfig.contact.phoneDisplay}`}
        secondaryHref={businessConfig.contact.phoneHref}
      />
    </>
  );
}
