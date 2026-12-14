import Link from "next/link";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  ConceptWorkflowDiagram,
  type ConceptDiagramData,
} from "@/components/shared/ConceptWorkflowDiagram";
import { businessConfig } from "@/lib/business-config";

const HERO_CONCEPT_DIAGRAM: ConceptDiagramData = {
  title: "Consultancy-Led Solution Architecture",
  subtitle:
    "How Navkriti AI connects business understanding, tailored software, practical AI capabilities and everyday workflows.",
  highlights: [
    {
      label: "Business Applications",
      detail: "Custom portals, CRM systems, web/mobile apps and management tools.",
    },
    {
      label: "Practical AI Layer",
      detail: "Knowledge assistants, AI agents, visualizers and document helpers.",
    },
    {
      label: "Connected Workflows",
      detail: "Permissions, approvals and integrations built around your team.",
    },
  ],
  stages: [
    {
      label: "Understand Operations & Challenges",
      summary: "Map how enquiries, customers, inventory or documents move through your business.",
      tag: "CONSULTANCY",
    },
    {
      label: "Shape Custom Software & AI Capabilities",
      summary: "Combine reliable business software with AI features where they genuinely help.",
      tag: "TAILORED DESIGN",
    },
    {
      label: "Integrate with Daily Team Workflows",
      summary: "Support staff adoption, human review checkpoints and ongoing improvements.",
      tag: "OPERATIONS",
    },
  ],
  oversightNote:
    "AI is introduced thoughtfully where it adds real operational usefulness—never forced where simple software works better.",
};

const CORE_PILLARS = [
  "Consultancy-first discovery before development",
  "Custom software & customisable industry solutions",
  "Serving businesses across India & internationally",
];

export function HeroSection() {
  return (
    <section className="hero-ambient border-b border-border bg-surface-white py-12 lg:py-16 xl:py-20">
      <div className="container-editorial">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 xl:gap-12">
          <div className="lg:col-span-6">
            <div className="animate-hero-in">
              <Badge variant="orange">
                AI Solutions &middot; Websites &middot; Mobile Apps &middot;
                Custom Software &middot; Consulting
              </Badge>
            </div>
            <h1 className="animate-hero-in animate-hero-delay-1 mt-5 text-display-lg text-ink-primary">
              AI, Software &amp; Digital Solutions Built Around Your Business
            </h1>
            <p className="animate-hero-in animate-hero-delay-2 mt-5 max-w-xl text-base leading-7 text-ink-muted md:text-lg md:leading-8">
              Based in Silvassa, we partner with businesses across Dadra &amp;
              Nagar Haveli, Gujarat, Mumbai and India—developing custom websites,
              mobile apps and software, with or without AI, around the way you
              work.
            </p>

            <div className="animate-hero-in animate-hero-delay-3 mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="btn-modern group inline-flex h-12 items-center gap-2 rounded-sm bg-brand-secondary px-6 text-sm font-medium text-white shadow-xs hover:bg-brand-secondary-hover focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2"
              >
                <span>Discuss Your Project</span>
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/services"
                className="btn-modern inline-flex h-12 items-center rounded-sm border border-border bg-surface-white px-6 text-sm font-medium text-ink-primary hover:border-brand-primary/40 hover:bg-surface-light focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2"
              >
                Explore Our Services
              </Link>
              <a
                href={businessConfig.contact.phoneHref}
                className="inline-flex h-12 items-center gap-2 px-2 text-sm font-medium text-brand-primary hover:underline"
              >
                <Phone
                  className="size-4 text-brand-secondary"
                  aria-hidden="true"
                />
                <span>{businessConfig.contact.phoneDisplay}</span>
              </a>
            </div>

            <ul className="animate-hero-in animate-hero-delay-4 mt-8 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-border pt-6 text-xs font-medium text-slate-600">
              {CORE_PILLARS.map((signal) => (
                <li key={signal} className="flex items-center gap-2">
                  <CheckCircle2
                    className="size-4 shrink-0 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span>{signal}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="animate-hero-in animate-hero-delay-2 lg:col-span-6">
            <ConceptWorkflowDiagram diagram={HERO_CONCEPT_DIAGRAM} />
          </div>
        </div>
      </div>
    </section>
  );
}
