import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  badgeVariant?: "default" | "orange" | "dark";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  badgeVariant,
  className,
}: SectionHeaderProps) {
  const resolvedBadgeVariant =
    badgeVariant ?? (theme === "dark" ? "dark" : "default");

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "mx-auto max-w-3xl items-center text-center" : "max-w-3xl",
        className
      )}
    >
      <Badge variant={resolvedBadgeVariant}>{eyebrow}</Badge>
      <h2
        className={cn(
          "text-headline-lg",
          theme === "dark" ? "text-white" : "text-ink-primary"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "text-base leading-7 md:text-lg",
            theme === "dark" ? "text-slate-300" : "text-ink-muted"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
