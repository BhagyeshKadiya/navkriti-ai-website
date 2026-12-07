import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { businessConfig } from "@/lib/business-config";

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
  eyebrow = "Discuss Your Requirements",
  title = "Let's Build Something That Works for Your Business",
  description = "Tell us about your business, your current challenges or an idea you would like to explore. We can discuss suitable software and AI solutions based on your requirements.",
  primaryLabel = "Start a Conversation",
  primaryHref = "/contact",
  secondaryLabel = `Call ${businessConfig.contact.phoneDisplay}`,
  secondaryHref = businessConfig.contact.phoneHref,
}: CtaBannerProps) {
  const isPhoneLink = secondaryHref.startsWith("tel:");

  return (
    <section className="dark-grid-bg border-t border-border-dark bg-brand-primary py-20 text-white lg:py-24">
      <div className="container-editorial">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Badge variant="dark">{eyebrow}</Badge>
            <h2 className="mt-4 text-headline-lg text-white">{title}</h2>
            <p className="mt-4 text-base leading-7 text-indigo-100/90">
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
            {isPhoneLink ? (
              <a
                href={secondaryHref}
                className="btn-modern inline-flex h-12 items-center gap-2 rounded-sm border border-white/25 px-6 text-sm font-medium text-white hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-primary"
              >
                <Phone className="size-4" aria-hidden="true" />
                <span>{secondaryLabel}</span>
              </a>
            ) : (
              <Link
                href={secondaryHref}
                className="btn-modern inline-flex h-12 items-center rounded-sm border border-white/25 px-6 text-sm font-medium text-white hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-primary"
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
