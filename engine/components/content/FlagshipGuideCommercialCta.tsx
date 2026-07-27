import Link from "next/link";
import { parseInlineLinks } from "../../utils/inlineLinks";

export type FlagshipGuideCommercialCtaProps = {
  heading?: string;
  body: string;
};

export function FlagshipGuideCommercialCta({
  heading = "Planning a development infrastructure package?",
  body,
}: FlagshipGuideCommercialCtaProps) {
  return (
    <aside className="my-8 rounded-xl border border-border/80 bg-muted/30 p-6 md:p-7">
      <h3 className="font-display text-lg font-semibold text-foreground md:text-xl">{heading}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
        {parseInlineLinks(body).map((segment, index) =>
          segment.type === "text" ? (
            <span key={index}>{segment.value}</span>
          ) : (
            <Link
              key={index}
              href={segment.href}
              className="font-medium text-primary underline underline-offset-2 hover:text-primary/90"
            >
              {segment.text}
            </Link>
          )
        )}
      </p>
    </aside>
  );
}
