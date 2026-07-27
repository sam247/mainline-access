import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "../../utils/cn";

export type GuideCollectionEntry = {
  title: string;
  href: string;
  description?: string;
  /** When true, card is non-clickable and shows a coming-soon label. */
  comingSoon?: boolean;
};

export type GuideCollectionSectionProps = {
  title: string;
  description: string;
  guides: readonly GuideCollectionEntry[];
  className?: string;
};

export function GuideCollectionSection({
  title,
  description,
  guides,
  className,
}: GuideCollectionSectionProps) {
  if (guides.length === 0) return null;

  return (
    <section className={cn(className)}>
      <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">{title}</h2>
      <p className="mt-3 max-w-3xl text-muted-foreground">{description}</p>
      <ul className="mt-6 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {guides.map((guide) => (
          <li key={guide.title}>
            {guide.comingSoon ? (
              <div className="flex h-full flex-col rounded-lg border border-dashed border-border bg-muted/20 p-5">
                <span className="font-display text-lg font-semibold text-foreground">{guide.title}</span>
                {guide.description ? (
                  <span className="mt-2 text-sm text-muted-foreground">{guide.description}</span>
                ) : null}
                <span className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Coming soon
                </span>
              </div>
            ) : (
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
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
