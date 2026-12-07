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
import { SITE_CONFIG } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Insights & Thought Leadership — Production AI Architecture",
  description:
    "Engineering briefings from Navkriti AI on hybrid RAG architecture, agentic guardrails, AEO/GEO search strategy, and enterprise AI governance.",
  alternates: { canonical: `${SITE_CONFIG.url}/insights` },
};

const ARTICLES = [
  {
    category: "RAG Architecture",
    readTime: "7 min read",
    date: "2026-11",
    title: "Why 80% of Enterprise RAG Prototypes Fail in Production—and How Hybrid Retrieval Fixes Them",
    excerpt:
      "Fixed-size chunking breaks pricing tables, SKU codes, and document permissions. Here is the layout-aware hybrid pipeline we deploy instead.",
    href: "/ai-solutions/rag-knowledge-assistants",
  },
  {
    category: "Agentic Systems",
    readTime: "6 min read",
    date: "2026-11",
    title: "Deterministic Guardrails for Autonomous Agents: Designing Safe ERP & CRM Tool Calls",
    excerpt:
      "How strict Zod tool schemas, idempotency keys, and human-in-the-loop approval queues eliminate runaway agent risk.",
    href: "/ai-solutions/agentic-ai-workflow-automation",
  },
  {
    category: "Search & Growth",
    readTime: "5 min read",
    date: "2026-10",
    title: "Beyond SEO: Architecting Enterprise Websites for AEO and Generative Engine Citations",
    excerpt:
      "Why semantic HTML, validated JSON-LD entity graphs, and question-led technical pages determine visibility in ChatGPT, Perplexity, and AI Overviews.",
    href: "/services/seo-aeo-geo-website-development",
  },
  {
    category: "Executive Strategy",
    readTime: "8 min read",
    date: "2026-10",
    title: "The 90-Day AI ROI Framework: Selecting First Pilots That Pay for Your Platform",
    excerpt:
      "A practical rubric for CTOs and COOs evaluating build-vs-buy economics, inference budgets, and data readiness before signing multi-quarter budgets.",
    href: "/ai-consulting/ai-readiness-assessment",
  },
];

export default function InsightsPage() {
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Navkriti AI Insights & Thought Leadership",
    url: `${SITE_CONFIG.url}/insights`,
  };

  return (
    <>
      <JsonLd data={blogSchema} />

      <section className="border-b border-border bg-surface-white py-16 lg:py-24">
        <div className="container-editorial max-w-3xl">
          <Badge variant="default">Insights &amp; Thought Leadership</Badge>
          <h1 className="mt-5 text-display-lg text-ink-primary">
            Technical briefings from the front lines of production AI.
          </h1>
          <p className="mt-5 text-base leading-7 text-ink-muted md:text-lg md:leading-8">
            Zero-fluff architecture notes, evaluation benchmarks, and executive
            playbooks authored by our principal engineers.
          </p>
        </div>
      </section>

      <section className="bg-surface-light py-16 lg:py-20">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {ARTICLES.map((article) => (
              <Card key={article.title} interactive className="h-full">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="default">{article.category}</Badge>
                    <span className="font-mono text-xs text-ink-muted">
                      {article.date} &middot; {article.readTime}
                    </span>
                  </div>
                  <CardTitle className="mt-4">{article.title}</CardTitle>
                </CardHeader>
                <CardContent className="pt-3">
                  <CardDescription>{article.excerpt}</CardDescription>
                </CardContent>
                <CardFooter>
                  <Link
                    href={article.href}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-primary hover:underline"
                  >
                    <span>Explore related capability</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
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
