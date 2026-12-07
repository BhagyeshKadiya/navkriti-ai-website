"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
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
    <div ref={navRef} className="hidden items-center gap-1 lg:flex">
      {NAV_GROUPS.map((group) => {
        const isOpen = openMenu === group.label;
        const isWide = group.items.length > 5;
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
              className="inline-flex h-10 items-center gap-1 rounded-sm px-3 text-sm font-medium text-ink-primary transition-colors hover:bg-surface-light hover:text-brand-primary focus-visible:ring-2 focus-visible:ring-brand-primary"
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
                className={`absolute top-full left-0 z-50 pt-2 ${
                  isWide ? "w-[620px] -translate-x-24" : "w-[360px]"
                }`}
              >
                <div className="rounded-lg border border-border bg-surface-white p-3 shadow-(--shadow-overlay)">
                  <div
                    className={
                      isWide ? "grid grid-cols-2 gap-1" : "flex flex-col gap-1"
                    }
                  >
                    {group.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpenMenu(null)}
                        className="group rounded-md p-2.5 transition-colors hover:bg-surface-light"
                      >
                        <div className="text-sm font-medium text-ink-primary group-hover:text-brand-primary">
                          {item.label}
                        </div>
                        <p className="mt-0.5 line-clamp-2 text-xs leading-4 text-ink-muted">
                          {item.description}
                        </p>
                      </Link>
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
          className="inline-flex h-10 items-center rounded-sm px-3 text-sm font-medium text-ink-primary transition-colors hover:bg-surface-light hover:text-brand-primary focus-visible:ring-2 focus-visible:ring-brand-primary"
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
}
