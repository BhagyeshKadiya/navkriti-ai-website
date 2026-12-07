import type { MetadataRoute } from "next";
import { businessConfig } from "@/lib/business-config";
import { ALL_PUBLIC_ROUTES } from "@/lib/navigation";

// Stable content-revision date so rebuilds do not artificially reset lastmod
const LAST_MODIFIED_DATE = new Date("2026-12-07T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return ALL_PUBLIC_ROUTES.map((route) => ({
    url: `${businessConfig.siteUrl}${route === "/" ? "" : route}`,
    lastModified: LAST_MODIFIED_DATE,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route.split("/").length === 2 ? 0.85 : 0.75,
  }));
}
