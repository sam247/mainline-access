import type { ReactNode } from "react";
import Link from "next/link";
import { BreadcrumbNav, type BreadcrumbItem } from "../BreadcrumbNav";
import { commercialHeroSection, commercialHeroTitle, commercialPageContainer } from "./commercialPageLayout";
import { cn } from "../../utils/cn";
import { parseInlineLinks } from "../../utils/inlineLinks";

export type CommercialHubHeroProps = {
  crumbs: readonly BreadcrumbItem[];
  title: string;
  /** Single lead paragraph (use `intros` when there are several). */
  intro?: string;
  /** Short lead paragraphs below the H1 — centred in the hero. */
  intros?: readonly string[];
  audienceLine?: string;
  /** Centred row above intros (e.g. category + date on blog posts). */
  meta?: ReactNode;
  /** Centred actions below copy (e.g. hero CTAs). */
  actions?: ReactNode;
  className?: string;
};

function resolveIntros(intro?: string, intros?: readonly string[]): readonly string[] {
  if (intros && intros.length > 0) return intros;
  if (intro) return [intro];
  return [];
}

function HeroInverseProse({ children }: { children: string }) {
  return (
    <p className="text-base leading-relaxed text-primary-foreground/85 md:text-lg">
      {parseInlineLinks(children).map((segment, index) =>
        segment.type === "text" ? (
          <span key={index}>{segment.value}</span>
        ) : (
          <Link
            key={index}
            href={segment.href}
            className="font-medium text-primary-foreground underline underline-offset-2 hover:text-primary-foreground/90"
          >
            {segment.text}
          </Link>
        )
      )}
    </p>
  );
}

/** Dark hero: breadcrumbs, centred H1, optional short lead copy and actions. */
export function CommercialHubHero({
  crumbs,
  title,
  intro,
  intros,
  audienceLine,
  meta,
  actions,
  className,
}: CommercialHubHeroProps) {
  const paragraphs = resolveIntros(intro, intros);
  const hasLead = paragraphs.length > 0 || audienceLine || meta || actions;

  return (
    <section className={cn(commercialHeroSection, className)}>
      <div className={commercialPageContainer}>
        <BreadcrumbNav items={crumbs} variant="inverse" className="mb-6 justify-center" />
        <h1 className={cn(commercialHeroTitle, "text-center")}>{title}</h1>
        {hasLead ? (
          <div className="mx-auto mt-6 max-w-4xl space-y-4 text-center">
            {meta}
            {paragraphs.map((paragraph, i) => (
              <HeroInverseProse key={i}>{paragraph}</HeroInverseProse>
            ))}
            {audienceLine ? (
              <p className="text-xs text-primary-foreground/50 md:text-xs">{audienceLine}</p>
            ) : null}
            {actions}
          </div>
        ) : null}
      </div>
    </section>
  );
}
