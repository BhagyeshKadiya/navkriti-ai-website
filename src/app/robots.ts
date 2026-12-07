import type { MetadataRoute } from "next";
import { businessConfig, isPreviewDeployment } from "@/lib/business-config";

export default function robots(): MetadataRoute.Robots {
  if (isPreviewDeployment()) {
    // Allow crawlers to inspect preview HTML so they honour meta noindex,
    // while still excluding private admin and API prefixes.
    return {
      rules: [
        {
          userAgent: "*",
          allow: "/",
          disallow: ["/admin/", "/api/"],
        },
      ],
    };
  }

  // Owner-approved permissive public production policy covering search engines
  // (Googlebot, Bingbot, Applebot, DuckDuckBot, etc.), AI search bots
  // (OAI-SearchBot, PerplexityBot, Claude-SearchBot), and AI training tokens
  // (GPTBot, Google-Extended, ClaudeBot, Applebot-Extended, CCBot) via wildcard
  // rules with private paths excluded.
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/api/"],
      },
    ],
    sitemap: `${businessConfig.siteUrl}/sitemap.xml`,
  };
}
