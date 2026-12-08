import type { MetadataRoute } from "next";
import { businessConfig, isPreviewDeployment } from "@/lib/business-config";

const PUBLIC_CRAWLER_USER_AGENTS = [
  "*",
  "Googlebot",
  "Google-Extended",
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "PerplexityBot",
  "Perplexity-User",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "Applebot",
  "Applebot-Extended",
] as const;

const PROTECTED_PATHS = ["/admin/", "/api/"];

export default function robots(): MetadataRoute.Robots {
  if (isPreviewDeployment()) {
    // Allow crawlers to inspect preview HTML so they honour meta noindex.
    return {
      rules: [
        {
          userAgent: "*",
          allow: "/",
          disallow: PROTECTED_PATHS,
        },
      ],
    };
  }

  return {
    rules: PUBLIC_CRAWLER_USER_AGENTS.map((userAgent) => ({
      userAgent,
      allow: "/",
      disallow: PROTECTED_PATHS,
    })),
    sitemap: `${businessConfig.siteUrl}/sitemap.xml`,
  };
}
