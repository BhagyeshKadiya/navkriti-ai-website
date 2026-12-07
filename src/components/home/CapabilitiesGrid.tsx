import Link from "next/link";
import { ArrowRight, Bot, Code2, Compass } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { StaggerItem, StaggerList } from "@/components/motion/StaggerList";

const PILLARS = [
  {
    code: "01",
    icon: Bot,
    title: "Applied AI Solutions",
    description:
      "Production agentic workflows, private RAG knowledge assistants, and real-time AI visualizers engineered with automated evals and human-in-the-loop governance.",
    href: "/ai-solutions",
    links: [
      {
        label: "Agentic AI & Workflow Automation",
        href: "/ai-solutions/agentic-ai-workflow-automation",
      },
      {
        label: "RAG Knowledge Assistants",
        href: "/ai-solutions/rag-knowledge-assistants",
      },
      {
        label: "AI Visualizers & Product Discovery",
        href: "/ai-solutions/ai-visualizers-product-discovery",
      },
    ],
  },
  {
    code: "02",
    icon: Code2,
    title: "Custom Software Engineering",
    description:
      "High-throughput Next.js web applications, native/cross-platform mobile apps, SEO/AEO/GEO web architectures, and bespoke internal operating systems.",
    href: "/services",
    links: [
      {
        label: "Web Application Development",
        href: "/services/web-application-development",
      },
      {
        label: "Mobile Application Development",
        href: "/services/mobile-application-development",
      },
      {
        label: "SEO, AEO & GEO Website Development",
        href: "/services/seo-aeo-geo-website-development",
      },
      {
        label: "Custom Business Solutions",
        href: "/services/custom-business-solutions",
      },
    ],
  },
  {
    code: "03",
    icon: Compass,
    title: "Enterprise AI Consulting",
    description:
      "Executive-level technical due diligence, data readiness audits, and 90-day phased implementation roadmaps tied directly to P&L and operational KPIs.",
    href: "/ai-consulting",
    links: [
      {
        label: "AI Readiness Assessment",
        href: "/ai-consulting/ai-readiness-assessment",
      },
      {
        label: "AI Strategy & Roadmap",
        href: "/ai-consulting/ai-strategy-roadmap",
      },
    ],
  },
];

export function CapabilitiesGrid() {
  return (
    <section className="bg-surface-white py-20 lg:py-24">
      <div className="container-editorial">
        <SectionHeader
          eyebrow="Core Practice Areas"
          title="Everything Your Business Needs to Become Intelligent."
          description="We combine executive AI strategy with full-stack product engineering so prototypes never stall before reaching production."
        />

        <StaggerList className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <StaggerItem key={pillar.code} className="h-full">
                <Card interactive className="card-elevate group/card h-full">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <span className="flex size-10 items-center justify-center rounded-sm bg-tint-indigo text-brand-primary transition-transform duration-300 group-hover/card:scale-105">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-medium text-ink-muted">
                        {pillar.code}
                      </span>
                    </div>
                    <CardTitle className="mt-4">{pillar.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-5 pt-3">
                    <CardDescription>{pillar.description}</CardDescription>
                    <ul className="flex flex-col divide-y divide-border border-t border-border">
                      {pillar.links.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className="group/link flex items-center justify-between py-2.5 text-sm font-medium text-ink-primary transition-colors hover:text-brand-primary"
                          >
                            <span>{item.label}</span>
                            <ArrowRight
                              className="size-3.5 text-ink-muted transition-transform duration-200 group-hover/link:translate-x-1 group-hover/link:text-brand-primary"
                              aria-hidden="true"
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Link
                      href={pillar.href}
                      className="group/cta inline-flex items-center gap-1.5 text-sm font-medium text-brand-primary hover:underline"
                    >
                      <span>Explore {pillar.title}</span>
                      <ArrowRight
                        className="size-4 transition-transform duration-200 group-hover/cta:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </CardFooter>
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerList>
      </div>
    </section>
  );
}
