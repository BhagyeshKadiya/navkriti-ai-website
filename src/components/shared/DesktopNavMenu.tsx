"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown } from "lucide-react";
import {
  DIRECT_NAV_LINKS,
  NAV_GROUPS,
  type NavGroup,
  type NavLinkItem,
} from "@/lib/navigation";

function isGroupActive(group: NavGroup, pathname: string): boolean {
  if (pathname === group.href || pathname.startsWith(`${group.href}/`)) {
    return true;
  }
  return group.columns.some((col) =>
    col.items.some(
      (item) => pathname === item.href || pathname.startsWith(`${item.href}/`)
    )
  );
}

function NavDropdownItem({
  item,
  isActive,
  onSelect,
}: {
  item: NavLinkItem;
  isActive: boolean;
  onSelect: () => void;
}) {
  return (
    <Link
      href={item.href}
      onClick={onSelect}
      className={`group rounded-md border px-2.5 py-1.5 transition-colors ${
        isActive
          ? "border-brand-primary/20 bg-tint-indigo/60"
          : "border-transparent hover:border-border/80 hover:bg-surface-light"
      }`}
    >
      <div
        className={`text-[13px] leading-tight font-medium ${
          isActive
            ? "text-brand-primary"
            : "text-ink-primary group-hover:text-brand-primary"
        }`}
      >
        {item.label}
      </div>
      <p className="mt-0.5 line-clamp-1 text-[11px] leading-tight text-ink-muted">
        {item.description}
      </p>
    </Link>
  );
}

export function DesktopNavMenu() {
  const [openMenu, setOpenMenu] = useState<{
    label: string;
    source: "hover" | "click";
  } | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname() || "/";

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
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const topLinkBase =
    "inline-flex h-10 items-center rounded-sm px-2 text-[13px] font-medium whitespace-nowrap transition-colors hover:bg-surface-light hover:text-brand-primary focus-visible:ring-2 focus-visible:ring-brand-primary 2xl:px-2.5 2xl:text-sm";

  return (
    <div ref={navRef} className="hidden h-full items-center gap-0.5 xl:flex 2xl:gap-1">
      <Link
        href="/"
        className={`${topLinkBase} ${
          pathname === "/"
            ? "bg-tint-indigo/60 text-brand-primary"
            : "text-ink-primary"
        }`}
      >
        Home
      </Link>

      {NAV_GROUPS.map((group) => {
        const isOpen = openMenu?.label === group.label;
        const isMega = group.columns.length > 1;
        const totalItems = group.columns.reduce(
          (sum, col) => sum + col.items.length,
          0
        );
        const isWideMega = isMega && totalItems > 8;
        const isRightMega = isMega && !isWideMega;
        const groupActive = isGroupActive(group, pathname);

        const panelPositionClass = isWideMega
          ? "left-0 right-0 mx-auto w-[min(1020px,calc(100vw-2rem))]"
          : isRightMega
            ? "right-4 w-[min(640px,calc(100vw-2rem))]"
            : "left-0 w-[320px]";

        return (
          <div
            key={group.label}
            className={`flex h-full items-center ${isMega ? "" : "relative"}`}
            onMouseEnter={() => {
              setOpenMenu((prev) =>
                prev?.label === group.label && prev.source === "click"
                  ? prev
                  : { label: group.label, source: "hover" }
              );
            }}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => {
                setOpenMenu((prev) =>
                  prev?.label === group.label && prev.source === "click"
                    ? null
                    : { label: group.label, source: "click" }
                );
              }}
              className={`${topLinkBase} gap-1 ${
                isOpen || groupActive
                  ? "bg-tint-indigo/60 text-brand-primary"
                  : "text-ink-primary"
              }`}
            >
              <span>{group.label}</span>
              <ChevronDown
                className={`size-3.5 transition-transform ${
                  isOpen
                    ? "rotate-180 text-brand-primary"
                    : "text-ink-muted"
                }`}
                aria-hidden="true"
              />
            </button>

            {isOpen ? (
              <div className={`absolute top-full z-50 pt-2 ${panelPositionClass}`}>
                <div className="max-h-[calc(100dvh-8.5rem)] overflow-y-auto rounded-lg border border-border bg-surface-white p-3.5 shadow-(--shadow-overlay)">
                  <div className="mb-2.5 flex items-center justify-between gap-4 border-b border-border pb-2.5">
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-brand-primary">
                        {group.overviewLabel}
                      </div>
                      <p className="truncate text-xs text-ink-muted">
                        {group.overviewDescription}
                      </p>
                    </div>
                    <Link
                      href={group.href}
                      onClick={() => setOpenMenu(null)}
                      className="inline-flex shrink-0 items-center gap-1 rounded-sm px-2 py-1 text-xs font-medium text-brand-secondary transition-colors hover:bg-tint-orange hover:underline"
                    >
                      <span>View all</span>
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  <div
                    className={
                      isWideMega
                        ? "space-y-2.5"
                        : isMega
                          ? "grid grid-cols-2 gap-4"
                          : "flex flex-col gap-1"
                    }
                  >
                    {group.columns.map((col) => (
                      <div key={col.heading}>
                        <div className="mb-1 px-2.5 font-mono text-[11px] font-medium tracking-wider uppercase text-ink-muted">
                          {col.heading}
                        </div>
                        <div
                          className={
                            isWideMega
                              ? "grid grid-cols-3 gap-x-3 gap-y-1"
                              : "flex flex-col gap-0.5"
                          }
                        >
                          {col.items.map((item) => (
                            <NavDropdownItem
                              key={item.href}
                              item={item}
                              isActive={pathname === item.href}
                              onSelect={() => setOpenMenu(null)}
                            />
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

      {DIRECT_NAV_LINKS.map((link) => {
        const isActive =
          pathname === link.href || pathname.startsWith(`${link.href}/`);
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`${topLinkBase} ${
              isActive
                ? "bg-tint-indigo/60 text-brand-primary"
                : "text-ink-primary"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </div>
  );
}
