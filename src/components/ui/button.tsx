import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-sm border border-transparent text-sm font-medium whitespace-nowrap transition-colors outline-none select-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-brand-primary text-white hover:bg-brand-tertiary",
        accent: "bg-brand-secondary text-white hover:bg-brand-secondary-hover",
        outline:
          "border-border bg-transparent text-ink-primary hover:bg-surface-light hover:border-brand-primary/40",
        "outline-dark":
          "border-border-dark bg-transparent text-white hover:bg-white/10",
        secondary:
          "bg-tint-indigo text-brand-primary hover:bg-surface-container",
        ghost: "text-ink-primary hover:bg-surface-light",
        destructive: "bg-destructive text-white hover:bg-destructive/90",
        link: "text-brand-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-5 py-3",
        sm: "h-9 px-3.5 py-2 text-xs",
        lg: "h-12 px-6 py-3.5 text-sm",
        icon: "size-10",
        "icon-sm": "size-8",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
