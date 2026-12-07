import type { MetadataRoute } from "next";
import { ALL_PUBLIC_ROUTES, SITE_CONFIG } from "@/lib/navigation";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ALL_PUBLIC_ROUTES.map((route) => ({
    url: `${SITE_CONFIG.url}${route === "/" ? "" : route}`,
    lastModified,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route.split("/").length === 2 ? 0.85 : 0.75,
  }));
}
