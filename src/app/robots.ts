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

export default function robots(): MetadataRoute.Robots {
  if (isPreviewDeployment()) {
    // Allow crawlers to inspect preview HTML so they honour meta noindex.
    return {
      rules: [
        {
          userAgent: "*",
          allow: "/",
        },
      ],
    };
  }

  return {
    rules: PUBLIC_CRAWLER_USER_AGENTS.map((userAgent) => ({
      userAgent,
      allow: "/",
    })),
    sitemap: `${businessConfig.siteUrl}/sitemap.xml`,
  };
}
