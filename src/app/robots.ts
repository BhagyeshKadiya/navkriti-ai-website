import type { MetadataRoute } from "next";
import { businessConfig, isPreviewDeployment } from "@/lib/business-config";

export default function robots(): MetadataRoute.Robots {
  if (isPreviewDeployment()) {
    // Allow crawling on preview deployments so bots can read the HTML noindex directive.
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
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/_next/", "/api/"],
      },
      {
        userAgent: "Googlebot",
        allow: "/",
      },
      {
        userAgent: "Bingbot",
        allow: "/",
      },
      {
        userAgent: "OAI-SearchBot",
        allow: "/",
      },
    ],
    sitemap: `${businessConfig.siteUrl}/sitemap.xml`,
  };
}
