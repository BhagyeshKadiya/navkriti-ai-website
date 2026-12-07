import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { JsonLd } from "@/components/shared/JsonLd";
import { businessConfig } from "@/lib/business-config";
import { INSIGHT_ARTICLES, INSIGHTS_BY_SLUG } from "@/lib/data/insights";

export function generateStaticParams() {
  return INSIGHT_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = INSIGHTS_BY_SLUG[slug];
  if (!article) return {};
  return {
    title: article.seoTitle,
    description: article.seoDescription,
    alternates: { canonical: `${businessConfig.siteUrl}/insights/${article.slug}` },
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = INSIGHTS_BY_SLUG[slug];
  if (!article) notFound();

  const articleUrl = `${businessConfig.siteUrl}/insights/${article.slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.seoDescription,
    author: {
      "@type": "Organization",
      name: businessConfig.name,
      url: businessConfig.siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: businessConfig.name,
      url: businessConfig.siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${businessConfig.siteUrl}/images/navkriti-logo.png`,
      },
    },
    mainEntityOfPage: articleUrl,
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
        name: "Insights",
        item: `${businessConfig.siteUrl}/insights`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: articleUrl,
      },
    ],
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />

      <article className="bg-surface-white">
        <header className="hero-ambient border-b border-border py-16 lg:py-20">
          <div className="container-editorial max-w-3xl">
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex flex-wrap items-center gap-2 font-mono text-xs text-ink-muted"
            >
              <Link href="/" className="hover:text-brand-primary">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/insights" className="hover:text-brand-primary">
                Insights
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-brand-primary">{article.category}</span>
            </nav>

            <Badge variant="orange">{article.category}</Badge>
            <h1 className="mt-4 text-display-lg text-ink-primary">
              {article.title}
            </h1>
            <p className="mt-5 text-base leading-7 text-ink-muted md:text-lg md:leading-8">
              {article.excerpt}
            </p>
          </div>
        </header>

        <div className="container-editorial max-w-3xl py-14 lg:py-20">
          <div className="rounded-lg border border-brand-primary/20 bg-tint-indigo p-6">
            <h2 className="font-display text-base font-semibold text-brand-primary">
              Key Takeaways
            </h2>
            <ul className="mt-3 flex flex-col gap-2.5">
              {article.keyTakeaways.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-6 text-slate-700"
                >
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 flex flex-col gap-10">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-headline-md text-ink-primary">
                  {section.heading}
                </h2>
                <div className="mt-4 flex flex-col gap-4 text-base leading-7 text-slate-700">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {section.bullets ? (
                  <ul className="mt-4 flex flex-col gap-3 rounded-lg border border-border bg-surface-light p-6 text-sm leading-6 text-slate-700">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-secondary"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          <div className="mt-14 border-t border-border pt-10">
            <h2 className="font-display text-lg font-semibold text-ink-primary">
              Explore Related Solutions
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {article.relatedLinks.map((rel) => (
                <Link
                  key={rel.href}
                  href={rel.href}
                  className="card-elevate group flex items-center justify-between gap-2 rounded-lg border border-border bg-surface-light p-4 text-sm font-medium text-ink-primary hover:border-brand-primary hover:text-brand-primary"
                >
                  <span>{rel.label}</span>
                  <ArrowRight
                    className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <CtaBanner />
    </>
  );
}
