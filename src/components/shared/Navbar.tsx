import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DesktopNavMenu } from "@/components/shared/DesktopNavMenu";
import { MobileNav } from "@/components/shared/MobileNav";
import { ScrollProgress } from "@/components/motion/ScrollProgress";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-surface-white/90 backdrop-blur-md transition-colors">
      <div className="container-editorial flex h-16 items-center justify-between gap-4 lg:h-20">
        <Link
          href="/"
          className="flex items-center transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-brand-primary"
        >
          <Image
            src="/images/navkriti-logo.png"
            alt="Navkriti AI"
            width={909}
            height={275}
            priority
            sizes="(max-width: 768px) 136px, 168px"
            className="h-9 w-auto lg:h-10"
          />
        </Link>

        <nav aria-label="Primary navigation">
          <DesktopNavMenu />
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="btn-modern hidden h-10 items-center gap-2 rounded-sm bg-brand-secondary px-4 text-sm font-medium text-white shadow-xs hover:bg-brand-secondary-hover focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 sm:inline-flex"
          >
            <span>Book AI Consultation</span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
          <MobileNav />
        </div>
      </div>
      <ScrollProgress />
    </header>
  );
}
