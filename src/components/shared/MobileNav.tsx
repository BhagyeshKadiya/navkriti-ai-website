"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { trackConversionEvent } from "@/lib/analytics";
import { businessConfig } from "@/lib/business-config";
import { DIRECT_NAV_LINKS, NAV_GROUPS } from "@/lib/navigation";
import { getContextualWhatsAppUrl } from "@/lib/whatsapp";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);
  const pathname = usePathname() || "/";

  return (
    <div className="xl:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          render={
            <Button
              variant="outline"
              size="icon"
              aria-label="Open navigation menu"
            />
          }
        >
          <Menu className="size-5" aria-hidden="true" />
        </SheetTrigger>
        <SheetContent
          side="right"
          className="data-[side=right]:w-full max-w-sm overflow-x-hidden overflow-y-auto bg-surface-white p-0"
        >
          <SheetHeader className="border-b border-border py-5 pr-12 pl-5 text-left sm:pl-6">
            <SheetTitle className="sr-only">
              {businessConfig.name} Navigation
            </SheetTitle>
            <Image
              src="/images/navkriti-logo.png"
              alt={businessConfig.name}
              width={909}
              height={275}
              sizes="132px"
              className="h-7 w-auto object-contain object-left"
            />
          </SheetHeader>
          <nav aria-label="Mobile navigation" className="flex flex-col p-5 sm:p-6">
            <div className="flex flex-col divide-y divide-border">
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className="py-3 text-sm font-medium text-ink-primary transition-colors hover:text-brand-primary"
              >
                Home
              </Link>

              {NAV_GROUPS.map((group) => {
                const isExpanded = expandedGroup === group.label;
                const flatItems = group.columns.flatMap((c) => c.items);
                return (
                  <div key={group.label} className="py-3">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedGroup(isExpanded ? null : group.label)
                      }
                      aria-expanded={isExpanded}
                      className="flex w-full items-center justify-between py-1 text-left text-sm font-medium text-ink-primary"
                    >
                      <span>{group.label}</span>
                      <ChevronDown
                        className={`size-4 text-ink-muted transition-transform ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isExpanded ? (
                      <ul className="mt-2 flex flex-col gap-1 pl-3">
                        <li>
                          <Link
                            href={group.href}
                            onClick={() => setOpen(false)}
                            className="block rounded-sm px-2.5 py-2 text-sm font-medium text-brand-primary hover:bg-surface-light"
                          >
                            {group.overviewLabel}
                          </Link>
                        </li>
                        {flatItems.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={() => setOpen(false)}
                              className="block rounded-sm px-2.5 py-2 text-sm text-ink-muted transition-colors hover:bg-surface-light hover:text-brand-primary"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                );
              })}

              {DIRECT_NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="py-3.5 text-sm font-medium text-ink-primary transition-colors hover:text-brand-primary"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-3 border-t border-border pt-6">
              <Link
                href="/contact"
                onClick={() => {
                  trackConversionEvent("discuss_project_click", {
                    location: "mobile_nav",
                    pagePath: pathname,
                  });
                  setOpen(false);
                }}
                className="inline-flex h-11 items-center justify-center rounded-sm bg-brand-secondary px-5 text-sm font-medium text-white transition-colors hover:bg-brand-secondary-hover"
              >
                Discuss Your Project
              </Link>
              <a
                href={businessConfig.contact.phoneHref}
                onClick={() =>
                  trackConversionEvent("phone_click", {
                    location: "mobile_nav",
                    pagePath: pathname,
                  })
                }
                className="inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-border bg-surface-light px-3 text-[13px] font-medium whitespace-nowrap text-ink-primary transition-colors hover:border-brand-primary"
              >
                <Phone
                  className="size-4 shrink-0 text-brand-secondary"
                  aria-hidden="true"
                />
                <span>Call Us &middot; {businessConfig.contact.phoneDisplay}</span>
              </a>
              <a
                href={getContextualWhatsAppUrl(pathname)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversionEvent("whatsapp_click", {
                    location: "mobile_nav",
                    pagePath: pathname,
                  })
                }
                className="inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-[#15803d]/30 bg-[#15803d]/5 px-3 text-[13px] font-medium whitespace-nowrap text-[#15803d] transition-colors hover:bg-[#15803d]/10"
              >
                <WhatsAppIcon className="size-4 shrink-0" />
                <span>WhatsApp Us &middot; {businessConfig.contact.whatsappDisplay}</span>
              </a>
              <p className="pt-1 text-center text-xs text-ink-muted">
                {businessConfig.address.formattedAddress}
              </p>
            </div>
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
}
