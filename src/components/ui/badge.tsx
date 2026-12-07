import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "group/badge inline-flex max-w-full w-fit items-center justify-center gap-1.5 rounded-sm border border-transparent px-2.5 py-1 text-left font-mono text-xs leading-4 font-medium tracking-[0.04em] whitespace-normal transition-colors [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        default: "bg-tint-indigo text-brand-primary",
        orange: "bg-tint-orange text-brand-secondary-accessible",
        dark: "border-border-dark bg-brand-tertiary text-white",
        outline: "border-border bg-surface-white text-ink-muted",
        solid: "bg-brand-primary text-white",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  });
}

export { Badge, badgeVariants };
