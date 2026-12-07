import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { businessConfig, isPreviewDeployment } from "@/lib/business-config";
import { ALL_PUBLIC_ROUTES } from "@/lib/navigation";

function collectFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      results.push(...collectFiles(full));
    } else if (full.endsWith(".ts") || full.endsWith(".tsx")) {
      results.push(full);
    }
  }
  return results;
}

describe("Site-wide Business Context, No-Claims, No-Pricing & Tech-Stack Policy", () => {
  const originalVercelEnv = process.env.VERCEL_ENV;
  const originalPublicVercelEnv = process.env.NEXT_PUBLIC_VERCEL_ENV;

  afterEach(() => {
    process.env.VERCEL_ENV = originalVercelEnv;
    process.env.NEXT_PUBLIC_VERCEL_ENV = originalPublicVercelEnv;
  });

  it("enforces verified NAP, https://www.navkritiai.com, and null unconfirmed fields in businessConfig", () => {
    expect(businessConfig.name).toBe("Navkriti AI");
    expect(businessConfig.brandMeaning).toBe("New Creation");
    expect(businessConfig.tagline).toBe("Innovate. Automate. Transform.");
    expect(businessConfig.siteUrl).toBe("https://www.navkritiai.com");
    expect(businessConfig.contact.phoneDisplay).toBe("+91 92135 60608");
    expect(businessConfig.contact.phoneE164).toBe("+919213560608");
    expect(businessConfig.contact.phoneHref).toBe("tel:+919213560608");
    expect(businessConfig.contact.whatsappDisplay).toBe("+91 90231 00608");
    expect(businessConfig.contact.whatsappE164).toBe("+919023100608");
    expect(businessConfig.contact.whatsappHref).toBe("https://wa.me/919023100608");
    expect(businessConfig.contact.email).toBeNull();
    expect(businessConfig.contact.whatsappNumber).toBe("+919023100608");
    expect(businessConfig.address.formattedAddress).toBe(
      "Nava Faliya, Naroli, Silvassa, India"
    );
    expect(businessConfig.address.postalCode).toBeNull();
    expect(businessConfig.address.region).toBeNull();
    expect(businessConfig.address.googleMapsUrl).toBeNull();
    expect(businessConfig.primaryMarkets).toEqual([
      "Dadra & Nagar Haveli",
      "Silvassa",
      "Gujarat",
      "Mumbai",
    ]);
  });

  it("detects Vercel preview deployments accurately for noindex protection", () => {
    delete process.env.VERCEL_ENV;
    delete process.env.NEXT_PUBLIC_VERCEL_ENV;
    expect(isPreviewDeployment()).toBe(false);

    process.env.VERCEL_ENV = "preview";
    expect(isPreviewDeployment()).toBe(true);

    process.env.VERCEL_ENV = "production";
    expect(isPreviewDeployment()).toBe(false);
  });

  it("has zero unsupported numerical claims, pricing/budget FAQs, fake emails, old phones, or legacy cities", () => {
    const contentDirs = [
      join(process.cwd(), "src/lib/data"),
      join(process.cwd(), "src/components/home"),
      join(process.cwd(), "src/app/(marketing)"),
    ];
    const files = contentDirs.flatMap((d) => collectFiles(d));

    const forbiddenPatterns: { label: string; regex: RegExp }[] = [
      { label: "percentage claim", regex: /\b\d+(\.\d+)?%/ },
      { label: "multiplier claim", regex: /\b\d+(\.\d+)?x\b/i },
      { label: "latency/SLA figure", regex: /\b(\d+\s*ms|99\.9|SLA)\b/ },
      {
        label: "fixed delivery timeline claim",
        regex:
          /\b(\d+[-\s]*(week|weeks|wks|day|days|month|months)\s+(audit|sprint|pilot|roadmap|ROI))\b/i,
      },
      { label: "Lighthouse score claim", regex: /Lighthouse/i },
      {
        label: "absolute marketing claim",
        regex:
          /\b(zero data leakage|hallucination-free|error-free|India's leading|best AI company|guaranteed)\b/i,
      },
      {
        label: "unapproved pricing/free/ROI claim",
        regex:
          /\b(free consultation|free trial|financial savings|committing budget|software pricing|solution pricing|how is.*pricing|and costs|estimated ROI|hourly rate|starting price)\b/i,
      },
      {
        label: "unapproved company email",
        regex: /\b(hello|info|leads|contact|sales)@navkriti\.ai\b/i,
      },
      { label: "legacy fake phone", regex: /98765\s*43210/ },
      { label: "legacy unconfirmed city", regex: /\b(Jaipur|Bengaluru)\b/i },
      {
        label: "calling number mistakenly used in WhatsApp URL",
        regex: /wa\.me\/919213560608/i,
      },
      {
        label: "WhatsApp number mistakenly used in tel link",
        regex: /tel:\+?919023100608/i,
      },
    ];

    const violations: string[] = [];

    for (const file of files) {
      const content = readFileSync(file, "utf8");
      const proseOnly = content
        .replace(/max-h-\[\d+vh\]/g, "")
        .replace(/w-full|h-full|min-h-\[\d+vh\]/g, "")
        .replace(/width:\s*"100%"|height:\s*"100%"/g, "");

      for (const rule of forbiddenPatterns) {
        const match = proseOnly.match(rule.regex);
        if (match) {
          violations.push(`${file} -> ${rule.label}: "${match[0]}"`);
        }
      }
    }

    expect(violations).toEqual([]);
  });

  it("has zero public technology-stack marketing names across data, home, and marketing pages", () => {
    const contentDirs = [
      join(process.cwd(), "src/lib/data"),
      join(process.cwd(), "src/components/home"),
      join(process.cwd(), "src/app/(marketing)"),
      join(process.cwd(), "src/app/opengraph-image.tsx"),
    ];
    const files = contentDirs.flatMap((d) => {
      try {
        return statSync(d).isDirectory() ? collectFiles(d) : [d];
      } catch {
        return [];
      }
    });

    const forbiddenTechRegex =
      /\b(Next\.js|React Native|PostgreSQL|Neon|SQLite|Prisma|Drizzle|Playwright|Vitest|Tailwind|OpenAI|Anthropic|ChatGPT|Perplexity|AWS|GCP|Azure|Vercel|Shopify|SharePoint|Confluence|Notion|SAP|Tally|Zoho|RAGAS|Fastlane|Sentry)\b/;

    const violations: string[] = [];

    for (const file of files) {
      const lines = readFileSync(file, "utf8")
        .split("\n")
        .filter(
          (line) =>
            !line.trim().startsWith("import ") &&
            !line.trim().startsWith("//") &&
            !line.includes("/* eslint-disable")
        );
      const body = lines.join("\n");
      const match = body.match(forbiddenTechRegex);
      if (match) {
        violations.push(`${file} -> tech stack mention: "${match[0]}"`);
      }
    }

    expect(violations).toEqual([]);
  });

  it("registers all 67 expected public routes cleanly without duplicates", () => {
    const unique = new Set(ALL_PUBLIC_ROUTES);
    expect(unique.size).toBe(ALL_PUBLIC_ROUTES.length);
    expect(ALL_PUBLIC_ROUTES.length).toBe(67);
  });
});
