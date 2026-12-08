import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SolutionPageTemplate } from "@/components/shared/SolutionPageTemplate";
import { INDUSTRIES_PAGES } from "@/lib/data/industries";
import { buildPageMetadata } from "@/lib/seo-metadata";

export function generateStaticParams() {
  return Object.keys(INDUSTRIES_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = INDUSTRIES_PAGES[slug];
  if (!page) return {};
  return buildPageMetadata({
    title: page.seoTitle,
    description: page.seoDescription,
    routePath: page.routePath,
  });
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = INDUSTRIES_PAGES[slug];
  if (!page) notFound();
  return <SolutionPageTemplate data={page} />;
}
