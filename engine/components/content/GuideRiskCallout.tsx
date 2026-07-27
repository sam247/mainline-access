import type { ReactNode } from "react";
import { AlertTriangle, Info } from "lucide-react";
import { cn } from "../../utils/cn";
import { GuideProse } from "./FlagshipGuidePage";

export type GuideRiskCalloutVariant = "warning" | "info";

export type GuideRiskCalloutProps = {
  /** Omit when the parent section already provides an H2. */
  title?: string;
  variant?: GuideRiskCalloutVariant;
  paragraphs: readonly (string | ReactNode)[];
};

export function GuideRiskCallout({ title, variant = "warning", paragraphs }: GuideRiskCalloutProps) {
  const isWarning = variant === "warning";
  const Icon = isWarning ? AlertTriangle : Info;

  return (
    <aside
      className={cn(
        "my-6 rounded-xl border px-5 py-5 md:px-6 md:py-6",
        isWarning
          ? "border-amber-500/40 bg-amber-50/80 dark:border-amber-500/30 dark:bg-amber-950/20"
          : "border-primary/25 bg-primary/5"
      )}
    >
      <div className="flex gap-3">
        <Icon
          className={cn("mt-0.5 h-5 w-5 shrink-0", isWarning ? "text-amber-600 dark:text-amber-400" : "text-primary")}
          aria-hidden
        />
        <div className="min-w-0 flex-1">
          <p
            className={cn(
              "text-xs font-semibold uppercase tracking-wide",
              isWarning ? "text-amber-700 dark:text-amber-400" : "text-primary"
            )}
          >
            {isWarning ? "Commercial risk" : "Key point"}
          </p>
          {title ? (
            <h3 className="mt-1 font-display text-lg font-semibold text-foreground md:text-xl">{title}</h3>
          ) : null}
          <div
            className={cn(
              "space-y-3 text-sm leading-relaxed text-muted-foreground md:text-base",
              title ? "mt-3" : "mt-1"
            )}
          >
            {paragraphs.map((child, index) =>
              typeof child === "string" ? (
                <GuideProse key={index}>{child}</GuideProse>
              ) : (
                <div key={index}>{child}</div>
              )
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}
