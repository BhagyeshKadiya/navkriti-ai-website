import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "flex h-11 w-full min-w-0 rounded-sm border border-border bg-surface-white px-4 py-3 text-sm text-ink-primary transition-colors outline-none placeholder:text-ink-muted focus-visible:border-brand-primary focus-visible:ring-4 focus-visible:ring-tint-indigo disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-surface-light disabled:opacity-60 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20",
        className
      )}
      {...props}
    />
  );
}

export { Input };
