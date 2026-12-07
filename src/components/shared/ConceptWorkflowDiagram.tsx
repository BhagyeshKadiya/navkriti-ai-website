import { ArrowRight, Layers, ShieldCheck, Workflow } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ConceptStage {
  label: string;
  summary: string;
  tag?: string;
}

export interface ConceptHighlight {
  label: string;
  detail: string;
}

export interface ConceptDiagramData {
  title: string;
  subtitle: string;
  highlights: ConceptHighlight[];
  stages: ConceptStage[];
  oversightNote?: string;
}

interface ConceptWorkflowDiagramProps {
  diagram: ConceptDiagramData;
  theme?: "light" | "dark";
  className?: string;
}

export function ConceptWorkflowDiagram({
  diagram,
  theme = "dark",
  className,
}: ConceptWorkflowDiagramProps) {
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
          <Workflow
            className="size-4 text-brand-secondary-bright"
            aria-hidden="true"
          />
          <span className="font-mono text-xs font-medium tracking-wider uppercase">
            {diagram.title}
          </span>
        </div>
        <span
          className={cn(
            "rounded-sm px-2 py-0.5 font-mono text-[11px] tracking-wider uppercase",
            isDark
              ? "bg-white/[0.06] text-slate-300"
              : "bg-surface-white text-ink-muted"
          )}
        >
          Conceptual Workflow
        </span>
      </div>

      <div className="p-5 sm:p-6">
        <p
          className={cn(
            "text-xs leading-5",
            isDark ? "text-slate-300" : "text-ink-muted"
          )}
        >
          {diagram.subtitle}
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {diagram.highlights.map((item) => (
            <div
              key={item.label}
              className={cn(
                "rounded-lg border p-3.5 transition-colors duration-200",
                isDark
                  ? "border-border-dark bg-white/[0.03] hover:border-slate-600"
                  : "border-border bg-surface-light hover:border-brand-primary/30"
              )}
            >
              <div className="flex items-center gap-1.5">
                <Layers
                  className="size-3.5 text-orange-400"
                  aria-hidden="true"
                />
                <span
                  className={cn(
                    "font-mono text-[11px] tracking-wider uppercase",
                    isDark ? "text-slate-300" : "text-ink-primary"
                  )}
                >
                  {item.label}
                </span>
              </div>
              <p
                className={cn(
                  "mt-1.5 text-xs leading-5",
                  isDark ? "text-slate-400" : "text-ink-muted"
                )}
              >
                {item.detail}
              </p>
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
          {diagram.stages.map((stage, idx) => (
            <div
              key={stage.label}
              className="flex flex-col justify-between gap-2 px-4 py-3 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex items-center gap-1 font-mono text-xs font-medium text-orange-400">
                  <span>Step {idx + 1}</span>
                  <ArrowRight className="size-3" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-sm font-medium">{stage.label}</div>
                  <div
                    className={cn(
                      "text-xs leading-5",
                      isDark ? "text-slate-400" : "text-ink-muted"
                    )}
                  >
                    {stage.summary}
                  </div>
                </div>
              </div>
              {stage.tag ? (
                <span
                  className={cn(
                    "w-fit shrink-0 rounded-sm px-2 py-0.5 font-mono text-[11px] font-medium",
                    isDark
                      ? "bg-brand-primary text-indigo-200"
                      : "bg-tint-indigo text-brand-primary"
                  )}
                >
                  {stage.tag}
                </span>
              ) : null}
            </div>
          ))}
        </div>

        <div
          className={cn(
            "mt-4 flex items-center gap-2 text-xs",
            isDark ? "text-slate-400" : "text-ink-muted"
          )}
        >
          <ShieldCheck
            className="size-3.5 shrink-0 text-orange-400"
            aria-hidden="true"
          />
          <span>
            {diagram.oversightNote ??
              "Designed around your permissions, existing workflows and human review steps."}
          </span>
        </div>
      </div>
    </div>
  );
}
