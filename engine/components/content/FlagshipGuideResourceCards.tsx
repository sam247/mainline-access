import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { parseInlineLinks } from "../../utils/inlineLinks";

export type FlagshipGuideResourceLink = {
  href: string;
  label: string;
};

export type FlagshipGuideResourceCardsProps = {
  heading: string;
  body: string;
  links: readonly FlagshipGuideResourceLink[];
};

export function FlagshipGuideResourceCards({ heading, body, links }: FlagshipGuideResourceCardsProps) {
  return (
    <aside className="my-10 rounded-xl border border-border/80 bg-muted/30 p-6 md:p-8">
      <h3 className="font-display text-xl font-bold text-foreground md:text-2xl">{heading}</h3>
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
      <ul className="mt-6 grid list-none gap-4 p-0 sm:grid-cols-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group flex h-full flex-col rounded-lg border border-border bg-card p-4 transition-all hover:border-primary hover:shadow-md"
            >
              <span className="font-display font-semibold text-foreground group-hover:text-primary">{link.label}</span>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">
                View resource
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
