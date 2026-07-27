import type { ReactNode } from "react";
import { AlertOctagon, CheckCircle2, ClipboardList, PoundSterling, ShieldAlert } from "lucide-react";
import { cn } from "../../utils/cn";
import { GuideProse } from "./FlagshipGuidePage";
import { parseInlineLinks } from "../../utils/inlineLinks";
import Link from "next/link";

export type GuideContentPanelVariant =
  | "summary"
  | "commercial"
  | "checklist"
  | "procurement"
  | "mistakes"
  | "commercial-risk";

const variantConfig: Record<
  GuideContentPanelVariant,
  { label: string; icon: typeof ShieldAlert; className: string }
> = {
  summary: {
    label: "Ground risk summary",
    icon: ShieldAlert,
    className: "border-primary/25 bg-primary/5",
  },
  commercial: {
    label: "Commercial implications",
    icon: PoundSterling,
    className: "border-amber-500/30 bg-amber-50/60 dark:bg-amber-950/15",
  },
  checklist: {
    label: "Developer checklist",
    icon: ClipboardList,
    className: "border-border bg-muted/30",
  },
  procurement: {
    label: "Procurement considerations",
    icon: CheckCircle2,
    className: "border-primary/20 bg-muted/25",
  },
  mistakes: {
    label: "Common mistakes",
    icon: AlertOctagon,
    className: "border-amber-500/35 bg-amber-50/70 dark:bg-amber-950/20",
  },
  "commercial-risk": {
    label: "Commercial risk",
    icon: ShieldAlert,
    className: "border-primary/25 bg-primary/5",
  },
};

export function GuideContentPanel({
  variant,
  title,
  items,
  paragraphs,
}: {
  variant: GuideContentPanelVariant;
  /** Override default variant label as H2 companion. */
  title?: string;
  items?: readonly string[];
  paragraphs?: readonly (string | ReactNode)[];
}) {
  const config = variantConfig[variant];
  const Icon = config.icon;
  const heading = title ?? config.label;

  return (
    <aside className={cn("my-8 rounded-xl border px-5 py-5 md:px-6 md:py-6", config.className)}>
      <div className="flex gap-3">
        <Icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">{config.label}</p>
          <h3 className="mt-1 font-display text-lg font-semibold text-foreground md:text-xl">{heading}</h3>
          {paragraphs && paragraphs.length > 0 ? (
            <div className="mt-3 space-y-3 text-sm text-muted-foreground md:text-base">
              {paragraphs.map((p, i) =>
                typeof p === "string" ? <GuideProse key={i}>{p}</GuideProse> : <div key={i}>{p}</div>
              )}
            </div>
          ) : null}
          {items && items.length > 0 ? (
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground md:text-base">
              {items.map((item) => (
                <li key={item} className="leading-relaxed">
                  {parseInlineLinks(item).map((segment, index) =>
                    segment.type === "text" ? (
                      <span key={index}>{segment.value}</span>
                    ) : (
                      <Link
                        key={index}
                        href={segment.href}
                        className="font-medium text-primary underline underline-offset-2"
                      >
                        {segment.text}
                      </Link>
                    )
                  )}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </aside>
  );
}
