import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { DesktopNavMenu } from "@/components/shared/DesktopNavMenu";
import { MobileNav } from "@/components/shared/MobileNav";
import { businessConfig } from "@/lib/business-config";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-surface-white/95 backdrop-blur-md">
      <div className="hidden border-b border-border/70 bg-surface-light xl:block">
        <div className="container-editorial flex h-9 items-center justify-between text-xs text-slate-600">
          <div className="flex items-center gap-3">
            <span className="font-medium text-brand-primary">
              {businessConfig.tagline}
            </span>
            <span aria-hidden="true" className="text-slate-300">
              |
            </span>
            <span>Serving Silvassa, Gujarat, Mumbai, India &amp; International Markets</span>
          </div>
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin
                className="size-3.5 text-brand-primary"
                aria-hidden="true"
              />
              <span>{businessConfig.address.formattedAddress}</span>
            </span>
            <a
              href={businessConfig.contact.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-ink-primary transition-colors hover:text-brand-secondary"
            >
              <Phone
                className="size-3.5 text-brand-secondary"
                aria-hidden="true"
              />
              <span>{businessConfig.contact.phoneDisplay}</span>
            </a>
            {businessConfig.contact.email ? (
              <a
                href={`mailto:${businessConfig.contact.email}`}
                className="font-medium text-ink-primary transition-colors hover:text-brand-primary"
              >
                {businessConfig.contact.email}
              </a>
            ) : null}
          </div>
        </div>
      </div>

      <div className="container-editorial flex h-16 items-center justify-between gap-3 lg:h-20">
        <Link
          href="/"
          className="flex shrink-0 items-center transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-brand-primary"
        >
          <Image
            src="/images/navkriti-logo.png"
            alt={businessConfig.name}
            width={909}
            height={275}
            priority
            sizes="(max-width: 768px) 136px, 164px"
            className="h-8 w-auto xl:h-10"
          />
        </Link>

        <nav aria-label="Primary navigation">
          <DesktopNavMenu />
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <a
            href={businessConfig.contact.phoneHref}
            aria-label={`Call ${businessConfig.name} on ${businessConfig.contact.phoneDisplay}`}
            className="inline-flex size-10 items-center justify-center rounded-sm border border-border text-ink-primary transition-colors hover:bg-surface-light sm:hidden"
          >
            <Phone className="size-4 text-brand-secondary" aria-hidden="true" />
          </a>
          <Link
            href="/contact"
            className="btn-modern group hidden h-10 items-center gap-2 rounded-sm bg-brand-secondary px-4 text-xs font-medium whitespace-nowrap text-white shadow-xs hover:bg-brand-secondary-hover focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 sm:inline-flex xl:text-sm"
          >
            <span>Discuss Your Project</span>
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
          <MobileNav />
        </div>
      </div>
      <ScrollProgress />
    </header>
  );
}
