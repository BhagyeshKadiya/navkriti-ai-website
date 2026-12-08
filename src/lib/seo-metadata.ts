import type { Metadata } from "next";
import { businessConfig } from "@/lib/business-config";

export interface BuildPageMetadataOptions {
  title: string;
  description: string;
  routePath: string;
  /** Set true when title already includes the brand suffix (uses title.absolute). */
  absoluteTitle?: boolean;
  type?: "website" | "article";
}

/** Builds consistent canonical, OpenGraph, and Twitter metadata for a route. */
export function buildPageMetadata({
  title,
  description,
  routePath,
  absoluteTitle = false,
  type = "website",
}: BuildPageMetadataOptions): Metadata {
  const normalizedPath = routePath === "/" ? "" : routePath;
  const canonicalUrl = `${businessConfig.siteUrl}${normalizedPath}`;
  const fullSocialTitle = title.includes(businessConfig.name)
    ? title
    : `${title} | ${businessConfig.name}`;

  const defaultOgImageUrl = `${businessConfig.siteUrl}/opengraph-image`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type,
      locale: "en_IN",
      url: canonicalUrl,
      siteName: businessConfig.name,
      title: fullSocialTitle,
      description,
      images: [
        {
          url: defaultOgImageUrl,
          width: 1200,
          height: 630,
          alt: `${businessConfig.name} — ${businessConfig.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullSocialTitle,
      description,
      images: [defaultOgImageUrl],
    },
  };
}

export interface BreadcrumbEntry {
  name: string;
  path: string;
}

/** Builds a Schema.org BreadcrumbList JSON-LD object from route-relative paths. */
export function buildBreadcrumbSchema(items: BreadcrumbEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item:
        entry.path === "/"
          ? businessConfig.siteUrl
          : `${businessConfig.siteUrl}${entry.path}`,
    })),
  };
}
