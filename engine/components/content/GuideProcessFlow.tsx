import { cn } from "../../utils/cn";

export type GuideProcessFlowProps = {
  steps: readonly string[];
  className?: string;
};

export function GuideProcessFlow({ steps, className }: GuideProcessFlowProps) {
  return (
    <div
      className={cn(
        "my-8 rounded-xl border border-border bg-muted/20 p-6 md:p-8",
        className
      )}
      role="list"
      aria-label="Process steps"
    >
      <ol className="space-y-0">
        {steps.map((label, index) => (
          <li key={label} role="listitem" className="flex flex-col items-stretch">
            <div className="flex items-center gap-4">
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground"
                aria-hidden
              >
                {index + 1}
              </span>
              <span className="font-display text-base font-semibold text-foreground md:text-lg">{label}</span>
            </div>
            {index < steps.length - 1 ? (
              <div className="ml-[1.125rem] flex w-9 justify-center py-2" aria-hidden>
                <span className="block h-6 w-0.5 rounded-full bg-primary/40" />
              </div>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
