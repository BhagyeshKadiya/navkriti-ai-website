import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { JsonLd } from "@/components/shared/JsonLd";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { businessConfig } from "@/lib/business-config";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "About Navkriti AI | AI & Software Company in Silvassa",
  description:
    "Learn about Navkriti AI, a software development and AI solutions company based in Naroli, Silvassa, serving businesses in India and internationally.",
  routePath: "/about",
  absoluteTitle: true,
});

const PRINCIPLES = [
  {
    title: "Understand the Business First",
    detail:
      "We listen to how your team handles enquiries, stock, appointments or documents before recommending any software design.",
  },
  {
    title: "Use AI Only Where It Genuinely Helps",
    detail:
      "Where straightforward forms, clear databases and rule-based workflows solve the problem cleanly, we keep things simple—introducing AI where language, images or unstructured documents call for it.",
  },
  {
    title: "Clear Communication Without Jargon",
    detail:
      "Clinic owners, showroom directors, architects and enterprise managers deserve plain-English explanations of what a system does and where human review is needed.",
  },
  {
    title: "Honest Scope & Responsible Boundaries",
    detail:
      "We distinguish live capabilities from planned concepts, build role-based permissions and human oversight into workflows, and never make exaggerated promises.",
  },
];

const WHAT_WE_DO = [
  "Custom software, web applications and mobile applications",
  "Custom CRM systems, ERP modules and business management platforms",
  "Agentic AI solutions, RAG knowledge assistants and AI workflow automation",
  "AI surface visualizers and AI visual similarity search for catalogues",
  "Conversational assistants, voice enquiry routing and document processing",
  "Consultancy-led technology planning, system integration and ongoing support",
];

const INDUSTRIES_SERVED = [
  { label: "Marble, Stone & Tiles", href: "/industries/marble-stone-tiles" },
  { label: "IVF & Fertility Centres", href: "/industries/ivf-fertility-centres" },
  { label: "Homeopathy Clinics", href: "/industries/homeopathy-clinics" },
  { label: "Dental Clinics", href: "/industries/dental-clinics" },
  { label: "Dermatology & Skincare", href: "/industries/dermatology-skincare-clinics" },
  { label: "Healthcare Practices", href: "/industries/healthcare-medical-practices" },
  { label: "Architecture & Interiors", href: "/industries/architecture-interior-design" },
  { label: "Real Estate", href: "/industries/real-estate" },
  { label: "Salons & Beauty", href: "/industries/salons-beauty" },
  { label: "E-commerce & Retail", href: "/industries/ecommerce-retail" },
  { label: "Manufacturing & Distribution", href: "/industries/manufacturing-distribution" },
  { label: "Enterprises", href: "/industries/enterprises" },
];

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Navkriti AI",
    description:
      "Learn about Navkriti AI, a software development and AI solutions company based in Naroli, Silvassa, serving businesses in India and internationally.",
    url: `${businessConfig.siteUrl}/about`,
    isPartOf: {
      "@id": `${businessConfig.siteUrl}/#website`,
    },
    about: {
      "@id": `${businessConfig.siteUrl}/#organization`,
    },
    mainEntity: {
      "@id": `${businessConfig.siteUrl}/#organization`,
    },
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ]);

  return (
    <>
      <JsonLd data={aboutSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* Hero */}
      <section className="hero-ambient border-b border-border bg-surface-white py-16 lg:py-24">
        <div className="container-editorial">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 font-mono text-xs text-ink-muted"
          >
            <Link href="/" className="hover:text-brand-primary">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-brand-primary">About Us</span>
          </nav>

          <div className="max-w-3xl">
            <Badge variant="default">
              About {businessConfig.name} &middot; {businessConfig.tagline}
            </Badge>
            <h1 className="mt-5 text-display-lg text-ink-primary">
              Building Technology Around Real Business Needs
            </h1>
            <p className="mt-5 text-base leading-7 text-ink-muted md:text-lg md:leading-8">
              <em>Navkriti</em> means <strong>{businessConfig.brandMeaning}</strong>
              . At Navkriti AI, we bring together custom software engineering,
              practical artificial intelligence, workflow automation and
              business consulting to create technology shaped around how
              individual businesses actually operate.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="btn-modern group inline-flex h-12 items-center gap-2 rounded-sm bg-brand-secondary px-6 text-sm font-medium text-white shadow-xs hover:bg-brand-secondary-hover"
              >
                <span>Discuss Your Requirements</span>
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <a
                href={businessConfig.contact.phoneHref}
                className="btn-modern inline-flex h-12 items-center gap-2 rounded-sm border border-border bg-surface-white px-6 text-sm font-medium text-ink-primary hover:border-brand-primary/40 hover:bg-surface-light"
              >
                <Phone
                  className="size-4 text-brand-secondary"
                  aria-hidden="true"
                />
                <span>Call {businessConfig.contact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are & What We Do */}
      <section className="border-b border-border bg-surface-light py-20 lg:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="Who We Are"
                title="A Consultancy-Led Software & AI Partner"
              />
              <div className="mt-5 flex flex-col gap-4 text-base leading-7 text-slate-600">
                <p>
                  Navkriti AI is an AI solutions, custom software development,
                  business automation and technology consulting company. Rather
                  than selling a single rigid subscription product, we work in
                  two complementary ways: adapting reusable industry-specific
                  solution blueprints for individual clients, and developing
                  fully custom applications from the ground up.
                </p>
                <p>
                  <strong>Why Business Understanding Matters:</strong> Software
                  succeeds only when the people at the reception desk, showroom
                  floor, warehouse or office find it natural to use every day.
                  That is why every conversation begins with your workflows,
                  terminology and real operational bottlenecks—before deciding
                  what to build.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-lg border border-border bg-surface-white p-6 sm:p-8">
                <h2 className="font-display text-xl font-semibold text-ink-primary">
                  What We Do
                </h2>
                <p className="mt-2 text-sm text-ink-muted">
                  Core software, AI and consulting capabilities we develop with
                  clients:
                </p>
                <ul className="mt-5 flex flex-col gap-3.5">
                  {WHAT_WE_DO.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-6 text-slate-700"
                    >
                      <CheckCircle2
                        className="mt-0.5 size-4 shrink-0 text-brand-primary"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Principles */}
      <section className="bg-surface-white py-20 lg:py-24">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Our Principles"
            title="How We Approach Every Business Conversation"
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PRINCIPLES.map((p) => (
              <div
                key={p.title}
                className="card-elevate rounded-lg border border-border bg-surface-light p-8"
              >
                <h3 className="font-display text-xl font-semibold text-ink-primary">
                  {p.title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-slate-600">
                  {p.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries & Where We Are Based */}
      <section className="dark-grid-bg border-y border-border-dark bg-brand-tertiary py-20 text-white">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="Industries We Work With"
                title="Tailored solutions across healthcare, commerce, property and enterprise"
                theme="dark"
              />
              <div className="mt-8 flex flex-wrap gap-2.5">
                {INDUSTRIES_SERVED.map((ind) => (
                  <Link
                    key={ind.href}
                    href={ind.href}
                    className="rounded-sm border border-border-dark bg-brand-tertiary-deep px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-brand-secondary-bright hover:text-white"
                  >
                    {ind.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-lg border border-border-dark bg-brand-tertiary-deep p-6 sm:p-8">
                <div className="text-label-mono text-orange-400">
                  Where We Are Based
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold text-white">
                  Silvassa, India &middot; Serving India &amp; International
                  Markets
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  Navkriti AI is based in{" "}
                  {businessConfig.address.formattedAddress}. We work with
                  businesses across India and international markets to explore
                  custom software, AI and automation solutions.
                </p>
                <div className="mt-6 flex flex-col gap-3 border-t border-border-dark pt-5 text-sm text-slate-200">
                  <div className="flex items-start gap-2.5">
                    <MapPin
                      className="mt-0.5 size-4 shrink-0 text-orange-400"
                      aria-hidden="true"
                    />
                    <span>{businessConfig.address.formattedAddress}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone
                      className="size-4 shrink-0 text-orange-400"
                      aria-hidden="true"
                    />
                    <a
                      href={businessConfig.contact.phoneHref}
                      className="font-medium text-white hover:text-orange-300"
                    >
                      {businessConfig.contact.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
