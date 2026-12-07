import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Code2,
  Compass,
  Database,
  Smartphone,
  Workflow,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { StaggerItem, StaggerList } from "@/components/motion/StaggerList";
import { SectionHeader } from "@/components/shared/SectionHeader";

const OFFERINGS = [
  {
    icon: Code2,
    title: "Custom Software Development",
    description:
      "Applications designed specifically around your business processes, user roles, approvals and operational workflows rather than rigid templates.",
    href: "/services/custom-software-development",
    cta: "Explore Custom Software",
  },
  {
    icon: Bot,
    title: "AI Solutions & Applications",
    description:
      "Practical AI agents, RAG knowledge assistants, surface visualizers, visual similarity search and document tools built with clear oversight.",
    href: "/ai-solutions",
    cta: "Explore AI Solutions",
  },
  {
    icon: Smartphone,
    title: "Web & Mobile App Development",
    description:
      "Clean, responsive browser portals, booking applications, showroom tablet experiences and mobile apps for customers and field teams.",
    href: "/services/web-application-development",
    cta: "Explore Web & Mobile Apps",
  },
  {
    icon: Database,
    title: "CRM & Business Management Systems",
    description:
      "Tailored CRM pipelines, slab/batch inventory trackers, dealer portals and multi-branch management modules shaped around daily work.",
    href: "/services/custom-crm-development",
    cta: "Explore CRM & ERP Systems",
  },
  {
    icon: Workflow,
    title: "Business Process Automation",
    description:
      "Streamline repetitive enquiry routing, reminders, internal approvals, document handovers and recurring operational summaries.",
    href: "/services/business-process-automation",
    cta: "Explore Process Automation",
  },
  {
    icon: Compass,
    title: "AI & Technology Consulting",
    description:
      "Not sure what software or AI your business actually needs? We start by understanding your workflows and exploring sensible options together.",
    href: "/ai-consulting",
    cta: "Explore Consulting",
  },
];

export function CapabilitiesGrid() {
  return (
    <>
      {/* Company Introduction */}
      <section className="border-b border-border bg-surface-light py-16 lg:py-20">
        <div className="container-editorial">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-label-mono text-brand-secondary-accessible">
                About Navkriti AI &middot; New Creation
              </span>
              <h2 className="mt-3 text-headline-lg text-ink-primary">
                Technology That Fits the Way You Work
              </h2>
            </div>
            <div className="flex flex-col gap-4 text-base leading-7 text-slate-600 lg:col-span-7">
              <p>
                Many businesses struggle because generic software forces their
                staff into awkward workarounds, while standalone AI tools sit
                disconnected from everyday records. At Navkriti AI, we take a
                consultancy-led approach: first listening to how your business
                operates, what slows your team down, and what your customers
                need.
              </p>
              <p>
                Whether you want to adapt an industry-specific solution for your
                clinic, showroom or real estate desk—or develop custom software,
                CRM systems and AI capabilities from the ground up—we recommend
                practical technology built around your real requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Offerings */}
      <section className="bg-surface-white py-20 lg:py-24">
        <div className="container-editorial">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Core Offerings"
              title="How We Can Help Your Business"
              description="From custom operational applications and CRM systems to practical AI assistants and workflow automation."
            />
            <Link
              href="/services"
              className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-brand-primary hover:underline"
            >
              <span>View all services</span>
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <StaggerList className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {OFFERINGS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title} className="h-full">
                  <Card interactive className="card-elevate group/card h-full">
                    <CardHeader>
                      <span className="flex size-10 items-center justify-center rounded-sm bg-tint-indigo text-brand-primary transition-transform duration-300 group-hover/card:scale-105">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <CardTitle className="mt-4">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-2">
                      <CardDescription>{item.description}</CardDescription>
                    </CardContent>
                    <CardFooter>
                      <Link
                        href={item.href}
                        className="group/cta inline-flex items-center gap-1.5 text-sm font-medium text-brand-primary hover:underline"
                      >
                        <span>{item.cta}</span>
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
    </>
  );
}
