import type { Metadata } from "next";
import { OverviewPageTemplate } from "@/components/shared/OverviewPageTemplate";
import { SITE_CONFIG } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Services Overview — Custom Software & Web/Mobile Engineering",
  description:
    "Explore Navkriti AI's enterprise web application development, mobile apps, SEO/AEO/GEO websites, and custom business software engineering.",
  alternates: { canonical: `${SITE_CONFIG.url}/services` },
};

export default function ServicesOverviewPage() {
  return (
    <OverviewPageTemplate
      routePath="/services"
      eyebrow="Services Overview"
      headline="Engineering Intelligent Systems Built for Real Business Operations."
      subheadline="Whether modernizing core internal operations, launching a customer-facing SaaS platform, or engineering a search-dominant web presence, our senior teams deliver clean, observable code you fully own."
      sectionEyebrow="Core Engineering Services"
      sectionTitle="Core Engineering Services"
      sectionDescription="Every engagement adheres to strict TypeScript contracts, automated testing, and measurable performance budgets."
      items={[
        {
          code: "01",
          title: "Web Application Development",
          description: "High-throughput React, Next.js, and distributed API platforms engineered for speed, RBAC security, and scale.",
          href: "/services/web-application-development",
          metric: "< 1.5s LCP",
          highlights: ["Next.js 16", "TypeScript Strict", "PostgreSQL", "SSO / RBAC"],
        },
        {
          code: "02",
          title: "Mobile Application Development",
          description: "Offline-first iOS and Android apps for field teams, clinics, and B2B dealer networks.",
          href: "/services/mobile-application-development",
          metric: "99.9% Crash-Free",
          highlights: ["React Native", "Offline Sync", "Biometric Auth", "CI/CD Store"],
        },
        {
          code: "03",
          title: "SEO, AEO & GEO Website Development",
          description: "Search- and AI-answer-engine-optimized architectures with validated JSON-LD and 95+ Lighthouse scores.",
          href: "/services/seo-aeo-geo-website-development",
          metric: "95–100 Lighthouse",
          highlights: ["Technical SEO", "AEO FAQs", "GEO Entity Graph", "Core Web Vitals"],
        },
        {
          code: "04",
          title: "Custom Business Solutions",
          description: "Bespoke ERPs, dealer portals, inventory ledgers, and workflow platforms tailored to your exact rules.",
          href: "/services/custom-business-solutions",
          metric: "-70% Manual Ops",
          highlights: ["B2B Portals", "ERP Bridges", "Approval Engines", "Live Dashboards"],
        },
      ]}
      principles={[
        { title: "Full IP & Code Ownership", detail: "Zero proprietary lock-in. Every repository, infrastructure template, and test suite transfers cleanly to your org." },
        { title: "Automated Quality Gates", detail: "Unit tests, Playwright E2E checks, accessibility audits, and strict static analysis run on every change." },
        { title: "AI-Ready Foundations", detail: "Clean event schemas and typed APIs make layering agentic automation or RAG effortless down the road." },
      ]}
      faqs={[
        { question: "Can we engage Navkriti AI for a single scoped project or dedicated pod?", answer: "Both. We offer fixed-scope architectural builds for clearly bounded products as well as dedicated engineering pods for multi-quarter roadmaps." },
        { question: "How do you collaborate with our internal engineering team?", answer: "We work directly in your GitHub/GitLab, Linear/Jira, and Slack channels with weekly sprint demos and shared PR reviews." },
      ]}
    />
  );
}
