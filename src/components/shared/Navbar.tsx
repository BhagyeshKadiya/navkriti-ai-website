import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DesktopNavMenu } from "@/components/shared/DesktopNavMenu";
import { MobileNav } from "@/components/shared/MobileNav";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-surface-white/95 backdrop-blur-xs">
      <div className="container-editorial flex h-16 items-center justify-between gap-4 lg:h-20">
        <Link
          href="/"
          className="flex items-center focus-visible:ring-2 focus-visible:ring-brand-primary"
        >
          <Image
            src="/images/navkriti-logo.png"
            alt="Navkriti AI"
            width={801}
            height={198}
            priority
            sizes="(max-width: 768px) 136px, 160px"
            className="h-8 w-auto lg:h-9"
          />
        </Link>

        <nav aria-label="Primary navigation">
          <DesktopNavMenu />
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden h-10 items-center gap-2 rounded-sm bg-brand-secondary px-4 text-sm font-medium text-white transition-colors hover:bg-brand-secondary-hover focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 sm:inline-flex"
          >
            <span>Book AI Consultation</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
