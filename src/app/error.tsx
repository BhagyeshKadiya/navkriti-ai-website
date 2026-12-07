"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Error boundary hook for future observability integration
    void error;
  }, [error]);

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <span className="font-mono text-xs font-medium tracking-wider uppercase text-brand-secondary-accessible">
        System Exception
      </span>
      <h1 className="mt-3 text-headline-lg text-ink-primary">
        Something went wrong while loading this page.
      </h1>
      <p className="mt-3 max-w-md text-sm leading-6 text-ink-muted">
        An unexpected error occurred. You can retry the request or return to the
        Navkriti AI homepage.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button onClick={reset}>Try again</Button>
        <Link
          href="/"
          className="inline-flex h-11 items-center rounded-sm border border-border px-5 text-sm font-medium text-ink-primary transition-colors hover:bg-surface-light"
        >
          Back to Homepage
        </Link>
      </div>
    </div>
  );
}
