import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { StaggerItem, StaggerList } from "@/components/motion/StaggerList";
import { NAV_GROUPS } from "@/lib/navigation";

export function IndustriesMatrix() {
  const industries = NAV_GROUPS[3].items.slice(1);

  return (
    <section className="border-b border-border bg-surface-light py-20 lg:py-24">
      <div className="container-editorial">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Industry Verticals"
            title="Industry Expertise. Intelligent Solutions. Real Business Value."
            description="Pre-validated workflows and compliance patterns across clinical healthcare, architectural materials, retail, and manufacturing."
          />
          <Link
            href="/industries"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-brand-primary hover:underline"
          >
            <span>View all industries</span>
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
          {industries.map((industry, index) => (
            <StaggerItem key={industry.href} className="h-full">
              <Link
                href={industry.href}
                className="card-elevate group flex h-full flex-col justify-between rounded-lg border border-border bg-surface-white p-6 hover:border-brand-primary"
              >
                <div>
                  <span className="font-mono text-xs font-medium text-brand-secondary-accessible">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-ink-primary transition-colors group-hover:text-brand-primary">
                    {industry.label}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-ink-muted">
                    {industry.description}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-brand-primary">
                  <span>Explore solution</span>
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
  );
}
