import type { Metadata } from "next";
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
import { JsonLd } from "@/components/shared/JsonLd";
import { businessConfig } from "@/lib/business-config";
import { INSIGHT_ARTICLES } from "@/lib/data/insights";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Insights & Business Technology Guides | Navkriti AI",
  description:
    "Plain-English educational guides from Navkriti AI answering practical questions on Agentic AI, RAG knowledge assistants, custom software, visual search and search optimisation.",
  routePath: "/insights",
  absoluteTitle: true,
});

export default function InsightsPage() {
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Insights & Business Technology Guides | Navkriti AI",
    description:
      "Educational guides answering practical business questions on custom software, AI applications and digital visibility.",
    url: `${businessConfig.siteUrl}/insights`,
    isPartOf: {
      "@id": `${businessConfig.siteUrl}/#website`,
    },
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Insights", path: "/insights" },
  ]);

  return (
    <>
      <JsonLd data={blogSchema} />
      <JsonLd data={breadcrumbSchema} />

      <section className="hero-ambient border-b border-border bg-surface-white py-16 lg:py-24">
        <div className="container-editorial max-w-3xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 font-mono text-xs text-ink-muted"
          >
            <Link href="/" className="hover:text-brand-primary">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-brand-primary">Insights</span>
          </nav>

          <Badge variant="default">Educational Guides</Badge>
          <h1 className="mt-5 text-display-lg text-ink-primary">
            Clear Answers to Practical Software &amp; AI Questions
          </h1>
          <p className="mt-5 text-base leading-7 text-ink-muted md:text-lg md:leading-8">
            Straightforward guides written for business owners, clinic
            directors, showroom leaders and operations managers exploring custom
            software, AI assistants and automation.
          </p>
        </div>
      </section>

      <section className="bg-surface-light py-16 lg:py-20">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INSIGHT_ARTICLES.map((article) => (
              <Card
                key={article.slug}
                interactive
                className="card-elevate h-full"
              >
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="orange">{article.category}</Badge>
                  </div>
                  <CardTitle className="mt-3">{article.title}</CardTitle>
                </CardHeader>
                <CardContent className="pt-2">
                  <CardDescription>{article.excerpt}</CardDescription>
                </CardContent>
                <CardFooter>
                  <Link
                    href={`/insights/${article.slug}`}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-brand-primary hover:underline"
                  >
                    <span>Read complete guide</span>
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

      <CtaBanner />
    </>
  );
}
