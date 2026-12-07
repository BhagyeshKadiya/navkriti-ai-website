"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { DIRECT_NAV_LINKS, NAV_GROUPS } from "@/lib/navigation";

export function DesktopNavMenu() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenu(null);
      }
    }
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={navRef} className="hidden items-center gap-1 xl:flex">
      <Link
        href="/"
        className="inline-flex h-10 items-center rounded-sm px-2 text-[13px] font-medium whitespace-nowrap text-ink-primary transition-colors hover:bg-surface-light hover:text-brand-primary focus-visible:ring-2 focus-visible:ring-brand-primary xl:px-2.5 xl:text-sm"
      >
        Home
      </Link>

      {NAV_GROUPS.map((group) => {
        const isOpen = openMenu === group.label;
        const isMega = group.columns.length > 1;
        const alignRight = group.label === "Company" || group.label === "Consulting";

        return (
          <div
            key={group.label}
            className="relative"
            onMouseEnter={() => setOpenMenu(group.label)}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenMenu(isOpen ? null : group.label)}
              className="inline-flex h-10 items-center gap-1 rounded-sm px-2 text-[13px] font-medium whitespace-nowrap text-ink-primary transition-colors hover:bg-surface-light hover:text-brand-primary focus-visible:ring-2 focus-visible:ring-brand-primary xl:px-2.5 xl:text-sm"
            >
              <span>{group.label}</span>
              <ChevronDown
                className={`size-3.5 text-ink-muted transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {isOpen ? (
              <div
                className={`absolute top-full z-50 pt-2 ${
                  isMega
                    ? alignRight
                      ? "right-0 w-[640px] xl:w-[680px]"
                      : "left-1/2 w-[680px] -translate-x-1/2 xl:w-[740px]"
                    : alignRight
                      ? "right-0 w-[340px]"
                      : "left-0 w-[340px]"
                }`}
              >
                <div className="max-h-[78vh] overflow-y-auto rounded-lg border border-border bg-surface-white p-4 shadow-(--shadow-overlay)">
                  <div className="mb-3 flex items-center justify-between border-b border-border pb-3">
                    <div>
                      <div className="text-xs font-semibold text-brand-primary">
                        {group.overviewLabel}
                      </div>
                      <p className="text-xs text-ink-muted">
                        {group.overviewDescription}
                      </p>
                    </div>
                    <Link
                      href={group.href}
                      onClick={() => setOpenMenu(null)}
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-brand-secondary hover:underline"
                    >
                      <span>View all</span>
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  <div
                    className={
                      isMega ? "grid grid-cols-2 gap-4" : "flex flex-col gap-1"
                    }
                  >
                    {group.columns.map((col) => (
                      <div key={col.heading}>
                        <div className="mb-1.5 px-2 font-mono text-[11px] font-medium tracking-wider uppercase text-ink-muted">
                          {col.heading}
                        </div>
                        <div className="flex flex-col gap-0.5">
                          {col.items.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setOpenMenu(null)}
                              className="group rounded-md px-2 py-2 transition-colors hover:bg-surface-light"
                            >
                              <div className="text-sm font-medium text-ink-primary group-hover:text-brand-primary">
                                {item.label}
                              </div>
                              <p className="mt-0.5 line-clamp-1 text-xs text-ink-muted">
                                {item.description}
                              </p>
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        );
      })}

      {DIRECT_NAV_LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="inline-flex h-10 items-center rounded-sm px-2 text-[13px] font-medium whitespace-nowrap text-ink-primary transition-colors hover:bg-surface-light hover:text-brand-primary focus-visible:ring-2 focus-visible:ring-brand-primary xl:px-2.5 xl:text-sm"
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
}
