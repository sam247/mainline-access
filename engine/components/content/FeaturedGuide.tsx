import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "../../utils/cn";

export type FeaturedGuideProps = {
  title: string;
  description: string;
  href: string;
  ctaLabel?: string;
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
};

export function FeaturedGuide({
  title,
  description,
  href,
  ctaLabel = "Read guide",
  imageSrc,
  imageAlt = "",
  className,
}: FeaturedGuideProps) {
  const body = (
    <>
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Featured guide</p>
      <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">{title}</h2>
      <p className="mt-4 text-base text-muted-foreground md:text-lg">{description}</p>
      <Link
        href={href}
        className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline md:text-base"
      >
        {ctaLabel}
        <ArrowRight className="h-4 w-4" aria-hidden />
      </Link>
    </>
  );

  if (!imageSrc) {
    return (
      <article
        className={cn(
          "rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md md:p-8 lg:p-10",
          className
        )}
      >
        {body}
      </article>
    );
  }

  return (
    <article
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md",
        className
      )}
    >
      <div className="flex flex-col md:flex-row md:items-stretch">
        <div className="relative h-52 w-full shrink-0 self-stretch bg-muted sm:h-60 md:h-auto md:w-[38%] lg:w-[34%]">
          <img
            src={imageSrc}
            alt={imageAlt}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="flex min-w-0 flex-1 flex-col p-6 text-left md:p-8 lg:p-10">{body}</div>
      </div>
    </article>
  );
}
