import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { StaggerItem, StaggerList } from "@/components/motion/StaggerList";
import { SectionHeader } from "@/components/shared/SectionHeader";
import {
  PRODUCT_SOLUTION_GROUPS,
  PRODUCT_STATUS_LABELS,
} from "@/lib/data/products";

const HOME_INDUSTRIES = [
  {
    label: "Marble, Stone & Tiles",
    href: "/industries/marble-stone-tiles",
    description:
      "Surface visualizers, visual stone search, bookmatch previews, slab/lot inventory and trade portals.",
  },
  {
    label: "IVF & Fertility Centres",
    href: "/industries/ivf-fertility-centres",
    description:
      "Appointment scheduling, cycle coordination, counsellor handovers and approved patient reminders.",
  },
  {
    label: "Homeopathy, Dental & Skincare Clinics",
    href: "/industries/healthcare-medical-practices",
    description:
      "Case documentation, multi-chair or room scheduling, consent records and follow-up management.",
  },
  {
    label: "Real Estate",
    href: "/industries/real-estate",
    description:
      "Custom property CRM, channel-partner portals, site-visit scheduling and guided property discovery.",
  },
  {
    label: "Salons & Beauty",
    href: "/industries/salons-beauty",
    description:
      "Stylist appointment booking, prepaid memberships, package tracking and client follow-up reminders.",
  },
  {
    label: "Architecture & Interior Design",
    href: "/industries/architecture-interior-design",
    description:
      "Searchable studio material libraries, moodboard visual matching and client selection portals.",
  },
  {
    label: "E-commerce & Retail",
    href: "/industries/ecommerce-retail",
    description:
      "Online storefronts, mobile apps, visual product search, shopping assistants and order workflows.",
  },
  {
    label: "Enterprises & Manufacturing",
    href: "/industries/enterprises",
    description:
      "Internal SOP knowledge assistants, purchase-order extraction, dealer portals and approval workflows.",
  },
];

export function IndustriesMatrix() {
  return (
    <>
      {/* Industries Section */}
      <section className="border-b border-border bg-surface-light py-20 lg:py-24">
        <div className="container-editorial">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Industries We Serve"
              title="Different Industries. Different Challenges. Custom Solutions."
              description="A stone yard, a fertility clinic, a real estate developer and a salon each run on completely different workflows. We tailor software and AI around your industry's day-to-day reality."
            />
            <Link
              href="/industries"
              className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-brand-primary hover:underline"
            >
              <span>View all 13 industries</span>
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <StaggerList
            staggerDelay={0.05}
            className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {HOME_INDUSTRIES.map((industry) => (
              <StaggerItem key={industry.href} className="h-full">
                <Link
                  href={industry.href}
                  className="card-elevate group flex h-full flex-col justify-between rounded-lg border border-border bg-surface-white p-6 hover:border-brand-primary"
                >
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink-primary transition-colors group-hover:text-brand-primary">
                      {industry.label}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-ink-muted">
                      {industry.description}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-brand-primary">
                    <span>Explore industry</span>
                    <ArrowRight
                      className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerList>
        </div>
      </section>

      {/* Products & Solutions Section */}
      <section className="border-b border-border bg-surface-white py-20 lg:py-24">
        <div className="container-editorial">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Products & Solutions"
              title="Explore Solutions for Your Industry"
              description="Adaptable industry solution blueprints and custom software concepts that can be shaped around your operations, branding and team structure."
            />
            <Link
              href="/products-solutions"
              className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-brand-primary hover:underline"
            >
              <span>Explore full solutions catalogue</span>
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRODUCT_SOLUTION_GROUPS.map((group) => (
              <div
                key={group.id}
                className="card-elevate flex flex-col justify-between rounded-lg border border-border bg-surface-light p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-ink-primary">
                      {group.title}
                    </h3>
                    <Badge variant="orange">
                      {PRODUCT_STATUS_LABELS["available-for-custom-implementation"]}
                    </Badge>
                  </div>
                  <p className="mt-2.5 text-sm leading-6 text-slate-600">
                    {group.description}
                  </p>
                  <ul className="mt-4 flex flex-col gap-1.5 border-t border-border pt-4 text-xs text-slate-700">
                    {group.items.slice(0, 4).map((prod) => (
                      <li key={prod.id} className="flex items-center justify-between gap-2">
                        <span>{prod.name}</span>
                        {prod.status === "concept" ? (
                          <span className="font-mono text-[10px] uppercase text-ink-muted">
                            Concept
                          </span>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 pt-2">
                  <Link
                    href={`/products-solutions#${group.id}`}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-brand-primary hover:underline"
                  >
                    <span>Discuss {group.title} solutions</span>
                    <ArrowRight
                      className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                  {group.id === "ecommerce-retail" ? (
                    <Link
                      href="/commerce360"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-brand-secondary hover:underline"
                    >
                      <span>Explore Commerce 360</span>
                    </Link>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
