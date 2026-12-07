import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface CtaBannerProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CtaBanner({
  eyebrow = "Start With Architecture",
  title = "Ready to move from AI pilots to production systems?",
  description = "Book a 45-minute technical consultation with our principal engineers. You leave with an architectural blueprint, realistic timeline, and clear ROI model.",
  primaryLabel = "Book AI Consultation",
  primaryHref = "/contact",
  secondaryLabel = "Explore Case Studies",
  secondaryHref = "/work",
}: CtaBannerProps) {
  return (
    <section className="dark-grid-bg border-t border-border-dark bg-brand-primary py-20 text-white lg:py-24">
      <div className="container-editorial">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Badge variant="dark">{eyebrow}</Badge>
            <h2 className="mt-4 text-headline-lg text-white">{title}</h2>
            <p className="mt-4 text-base leading-7 text-indigo-100/85">
              {description}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={primaryHref}
              className="btn-modern group inline-flex h-12 items-center gap-2 rounded-sm bg-brand-secondary px-6 text-sm font-medium text-white shadow-xs hover:bg-brand-secondary-hover focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-primary"
            >
              <span>{primaryLabel}</span>
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              href={secondaryHref}
              className="btn-modern inline-flex h-12 items-center rounded-sm border border-white/25 px-6 text-sm font-medium text-white hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-primary"
            >
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
