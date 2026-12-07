import { cn } from "@/lib/utils";

export interface TelemetryMetric {
  label: string;
  value: string;
  status?: string;
}

export interface PreviewLogRow {
  code: string;
  label: string;
  detail: string;
  badge?: string;
}

interface ProductPreviewFrameProps {
  title: string;
  endpoint: string;
  statusLabel?: string;
  theme?: "light" | "dark";
  metrics: TelemetryMetric[];
  rows: PreviewLogRow[];
  className?: string;
}

export function ProductPreviewFrame({
  title,
  endpoint,
  statusLabel = "PRODUCTION · 99.98% SLA",
  theme = "dark",
  metrics,
  rows,
  className,
}: ProductPreviewFrameProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border shadow-(--shadow-overlay)",
        isDark
          ? "border-border-dark bg-brand-tertiary text-white"
          : "border-border bg-surface-white text-ink-primary",
        className
      )}
    >
      <div
        className={cn(
          "flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3",
          isDark
            ? "border-border-dark bg-brand-tertiary-deep"
            : "border-border bg-surface-light"
        )}
      >
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="animate-telemetry-pulse size-2 rounded-full bg-brand-secondary-bright"
          />
          <span className="font-mono text-xs font-medium tracking-wider uppercase">
            {title}
          </span>
        </div>
        <span
          className={cn(
            "font-mono text-[11px] tracking-wider",
            isDark ? "text-slate-400" : "text-ink-muted"
          )}
        >
          {endpoint}
        </span>
      </div>

      <div className="p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className={cn(
                "rounded-lg border p-3.5 transition-colors duration-200",
                isDark
                  ? "border-border-dark bg-white/[0.03] hover:border-slate-600 hover:bg-white/[0.06]"
                  : "border-border bg-surface-light hover:border-brand-primary/30"
              )}
            >
              <div
                className={cn(
                  "font-mono text-[11px] tracking-wider uppercase",
                  isDark ? "text-slate-400" : "text-ink-muted"
                )}
              >
                {metric.label}
              </div>
              <div className="mt-1.5 font-display text-2xl font-bold tracking-tight">
                {metric.value}
              </div>
              {metric.status ? (
                <div className="mt-1 font-mono text-[11px] text-orange-400">
                  {metric.status}
                </div>
              ) : null}
            </div>
          ))}
        </div>

        <div
          className={cn(
            "mt-5 divide-y rounded-lg border",
            isDark
              ? "divide-border-dark border-border-dark bg-brand-tertiary-deep/70"
              : "divide-border border-border bg-surface-white"
          )}
        >
          {rows.map((row) => (
            <div
              key={`${row.code}-${row.label}`}
              className="flex flex-col justify-between gap-2 px-4 py-3 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 font-mono text-xs font-medium text-orange-400">
                  {row.code}
                </span>
                <div>
                  <div className="text-sm font-medium">{row.label}</div>
                  <div
                    className={cn(
                      "text-xs",
                      isDark ? "text-slate-400" : "text-ink-muted"
                    )}
                  >
                    {row.detail}
                  </div>
                </div>
              </div>
              {row.badge ? (
                <span
                  className={cn(
                    "w-fit rounded-sm px-2 py-0.5 font-mono text-[11px] font-medium",
                    isDark
                      ? "bg-brand-primary text-indigo-200"
                      : "bg-tint-indigo text-brand-primary"
                  )}
                >
                  {row.badge}
                </span>
              ) : null}
            </div>
          ))}
        </div>

        <div
          className={cn(
            "mt-4 flex items-center justify-between font-mono text-[11px]",
            isDark ? "text-slate-400" : "text-ink-muted"
          )}
        >
          <span>{statusLabel}</span>
          <span>ZERO-TRUST · AUDIT LOGGED</span>
        </div>
      </div>
    </div>
  );
}
