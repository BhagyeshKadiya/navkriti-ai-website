"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { trackConversionEvent, type ConversionEventName } from "@/lib/analytics";

interface TrackedAnchorProps {
  href: string;
  eventName: ConversionEventName;
  location: string;
  className?: string;
  target?: string;
  rel?: string;
  "aria-label"?: string;
  children: ReactNode;
}

export function TrackedAnchor({
  href,
  eventName,
  location,
  className,
  target,
  rel,
  "aria-label": ariaLabel,
  children,
}: TrackedAnchorProps) {
  return (
    <a
      href={href}
      target={target}
      rel={rel}
      aria-label={ariaLabel}
      className={className}
      onClick={() => trackConversionEvent(eventName, { location })}
    >
      {children}
    </a>
  );
}

interface TrackedNavLinkProps {
  href: string;
  eventName: ConversionEventName;
  location: string;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}

export function TrackedNavLink({
  href,
  eventName,
  location,
  className,
  onClick,
  children,
}: TrackedNavLinkProps) {
  return (
    <Link
      href={href}
      className={className}
      onClick={() => {
        trackConversionEvent(eventName, { location });
        onClick?.();
      }}
    >
      {children}
    </Link>
  );
}
