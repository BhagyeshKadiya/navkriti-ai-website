import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
import { SITE_CONFIG } from "@/lib/navigation";

export interface OverviewCardItem {
  code: string;
  title: string;
  description: string;
  href: string;
  metric: string;
  highlights: string[];
}

interface OverviewPageTemplateProps {
  routePath: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  sectionEyebrow: string;
  sectionTitle: string;
  sectionDescription: string;
  items: OverviewCardItem[];
  principles: { title: string; detail: string }[];
  faqs: FaqItem[];
}

export function OverviewPageTemplate({
  routePath,
  eyebrow,
  headline,
  subheadline,
  sectionEyebrow,
  sectionTitle,
  sectionDescription,
  items,
  principles,
  faqs,
}: OverviewPageTemplateProps) {
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: headline,
    description: subheadline,
    url: `${SITE_CONFIG.url}${routePath}`,
  };

  return (
    <>
      <JsonLd data={collectionSchema} />

      <section className="hero-ambient border-b border-border bg-surface-white py-16 lg:py-24">
        <div className="container-editorial">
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
                <span>Book AI Consultation</span>
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/work"
                className="btn-modern inline-flex h-12 items-center rounded-sm border border-border bg-surface-white px-6 text-sm font-medium text-ink-primary hover:border-brand-primary/40 hover:bg-surface-light"
              >
                View Case Studies
              </Link>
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

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {items.map((item) => (
              <Card key={item.href} interactive className="card-elevate h-full">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-brand-secondary-accessible">
                      {item.code}
                    </span>
                    <Badge variant="orange">{item.metric}</Badge>
                  </div>
                  <CardTitle className="mt-3">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-4 pt-3">
                  <CardDescription>{item.description}</CardDescription>
                  <ul className="flex flex-wrap gap-2">
                    {item.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="rounded-sm border border-border bg-surface-light px-2.5 py-1 font-mono text-[11px] text-ink-muted"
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

      <section className="dark-grid-bg border-y border-border-dark bg-brand-tertiary py-20 text-white">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Engineering Standards"
            title="Built with disciplined production guarantees"
            theme="dark"
          />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {principles.map((p, idx) => (
              <div
                key={p.title}
                className="card-elevate-dark rounded-lg border border-border-dark bg-brand-tertiary-deep p-6 hover:border-brand-secondary-bright/60"
              >
                <span className="font-mono text-xs text-orange-400">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {p.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection items={faqs} />
      <CtaBanner />
    </>
  );
}
