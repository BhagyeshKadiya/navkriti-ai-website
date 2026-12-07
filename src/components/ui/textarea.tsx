import * as React from "react";
import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-28 w-full rounded-sm border border-border bg-surface-white px-4 py-3 text-sm leading-6 text-ink-primary transition-colors outline-none placeholder:text-ink-muted focus-visible:border-brand-primary focus-visible:ring-4 focus-visible:ring-tint-indigo disabled:cursor-not-allowed disabled:bg-surface-light disabled:opacity-60 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20",
        className
      )}
      {...props}
    />
  );
}

export { Textarea };
