import type { ReactNode } from "react";
import { GuideProse } from "./FlagshipGuidePage";

export type GuideExampleCalloutProps = {
  title: string;
  children: string | ReactNode;
};

export function GuideExampleCallout({ title, children }: GuideExampleCalloutProps) {
  return (
    <aside className="my-6 rounded-lg border-l-4 border-primary/70 bg-muted/25 px-5 py-4 md:px-6">
      <p className="text-xs font-semibold uppercase tracking-wide text-primary">Example</p>
      <p className="mt-1 font-display text-base font-semibold text-foreground md:text-lg">{title}</p>
      <div className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">
        {typeof children === "string" ? <GuideProse>{children}</GuideProse> : children}
      </div>
    </aside>
  );
}
