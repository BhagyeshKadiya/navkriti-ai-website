import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Code2,
  Compass,
  Database,
  Globe,
  LayoutGrid,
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
    icon: Globe,
    title: "Website Design & Development",
    description:
      "Business websites, corporate portals, product catalogues and e-commerce stores—built cleanly for search visibility, whether conventional or AI-enabled.",
    href: "/services/website-development",
    cta: "Explore Website Development",
  },
  {
    icon: Smartphone,
    title: "Android & iOS Mobile App Development",
    description:
      "Custom mobile applications for customers, clinic visitors, salon members, field sales executives, inventory teams and dealer networks.",
    href: "/services/mobile-application-development",
    cta: "Explore Mobile Apps",
  },
  {
    icon: LayoutGrid,
    title: "Web Application Development",
    description:
      "Browser-based portals, customer dashboards, booking platforms and interactive visual tools accessible smoothly on any screen size.",
    href: "/services/web-application-development",
    cta: "Explore Web Applications",
  },
  {
    icon: Code2,
    title: "Custom Software Development",
    description:
      "Tailored software engineered around your exact operational rules, team roles and approval steps rather than rigid templates.",
    href: "/services/custom-software-development",
    cta: "Explore Custom Software",
  },
  {
    icon: Database,
    title: "CRM & Business Management Systems",
    description:
      "Custom CRM pipelines, ERP-related modules, lot/slab inventory tracking and multi-branch management portals built around daily work.",
    href: "/services/custom-crm-development",
    cta: "Explore CRM & ERP Systems",
  },
  {
    icon: Bot,
    title: "AI Solutions & Applications",
    description:
      "Practical AI agents, RAG knowledge assistants, surface visualizers, visual similarity search and document extraction with human oversight.",
    href: "/ai-solutions",
    cta: "Explore AI Solutions",
  },
  {
    icon: Workflow,
    title: "Business Process Automation",
    description:
      "Streamline repetitive enquiry routing, reminders, internal approvals, document handovers and system-to-system integrations.",
    href: "/services/business-process-automation",
    cta: "Explore Process Automation",
  },
  {
    icon: Compass,
    title: "Technology Consulting",
    description:
      "Unsure what your business needs? We understand your workflows and challenges first, recommending AI only where it fits genuinely.",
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
                Navkriti AI &middot; New Creation
              </span>
              <h2 className="mt-3 text-headline-lg text-ink-primary">
                Technology That Fits the Way Your Business Works
              </h2>
            </div>
            <div className="flex flex-col gap-4 text-base leading-7 text-slate-600 lg:col-span-7">
              <p>
                Navkriti AI starts by understanding your business requirements,
                existing tools and operational challenges before proposing a
                solution. We undertake both conventional website, mobile app and
                business software projects without unnecessary AI complexity, as
                well as AI-powered applications where AI genuinely helps.
              </p>
              <p>
                Whether you need a corporate or catalogue website, an Android and
                iOS app, a custom CRM or ERP module, or practical AI agents and
                visualizers, every system is designed around how your team and
                customers actually work.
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
              eyebrow="Core Services & Capabilities"
              title="How We Can Help Your Business"
              description="Websites, mobile applications, custom business software, CRM/ERP systems, automation and practical AI solutions."
            />
            <Link
              href="/services"
              className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-brand-primary hover:underline"
            >
              <span>View all 13 services</span>
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <StaggerList className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
