import Link from "next/link";
import { ArrowRight } from "lucide-react";

export type FlagshipGuideRelatedCard = {
  title: string;
  href: string;
  description?: string;
};

export function FlagshipGuideRelatedCards({
  title = "Related infrastructure guides",
  guides,
}: {
  title?: string;
  guides: readonly FlagshipGuideRelatedCard[];
}) {
  if (guides.length === 0) return null;

  return (
    <section className="mt-14 border-t border-border pt-10">
      <h2 className="mb-6 font-display text-2xl font-bold text-foreground md:text-3xl">{title}</h2>
      <ul className="grid list-none gap-4 p-0 sm:grid-cols-2">
        {guides.map((guide) => (
          <li key={guide.href}>
            <Link
              href={guide.href}
              className="group flex h-full flex-col rounded-lg border border-border bg-card p-5 transition-all hover:border-primary hover:shadow-md"
            >
              <span className="font-display text-lg font-semibold text-foreground group-hover:text-primary">
                {guide.title}
              </span>
              {guide.description ? (
                <span className="mt-2 text-sm text-muted-foreground">{guide.description}</span>
              ) : null}
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                Read guide
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
