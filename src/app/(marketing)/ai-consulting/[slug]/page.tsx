import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SolutionPageTemplate } from "@/components/shared/SolutionPageTemplate";
import { AI_CONSULTING_PAGES } from "@/lib/data/ai-consulting";
import { SITE_CONFIG } from "@/lib/navigation";

export function generateStaticParams() {
  return Object.keys(AI_CONSULTING_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = AI_CONSULTING_PAGES[slug];
  if (!page) return {};
  return {
    title: page.seoTitle,
    description: page.seoDescription,
    alternates: { canonical: `${SITE_CONFIG.url}${page.routePath}` },
  };
}

export default async function AiConsultingDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = AI_CONSULTING_PAGES[slug];
  if (!page) notFound();
  return <SolutionPageTemplate data={page} />;
}
