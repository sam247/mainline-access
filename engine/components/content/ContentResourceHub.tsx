import type { ReactNode } from "react";
import Link from "next/link";
import { SchemaMarkup } from "../../schema/SchemaMarkup";
import type { CompanyInfo } from "../../types";
import { cn } from "../../utils/cn";
import { parseInlineLinks } from "../../utils/inlineLinks";
import { Button } from "../ui/button";
import { GuideCollectionSection, type GuideCollectionSectionProps } from "./GuideCollectionSection";
import { GuideFigure } from "./FlagshipGuidePage";
import { CommercialHubHero } from "./CommercialHubHero";
import { commercialBodySection, commercialBodyStack, commercialPageContainer } from "./commercialPageLayout";

export type ContentResourceHubSection = {
  /** Omit for opening sections — avoids generic SEO headings like Overview or Introduction. */
  heading?: string;
  paragraphs: readonly string[];
};

export type ContentResourceHubPrimaryCta = {
  heading: string;
  body: string;
  buttonHref: string;
  buttonLabel: string;
};

export type ContentResourceHubProps = {
  h1: string;
  metaDescription: string;
  /** Short centred lead in the dark hero (one paragraph). */
  heroIntro: string;
  audienceLine?: string;
  contentSections: readonly ContentResourceHubSection[];
  guideCollections?: readonly GuideCollectionSectionProps[];
  companyInfo: CompanyInfo;
  baseUrl: string;
  path: string;
  breadcrumbTitle?: string;
  breadcrumbParent?: { name: string; href: string };
  heroImage?: { src: string; alt: string; caption?: string };
  /** Insert hero image after this content section index (0-based). Omit to hide the image. */
  heroImageAfterSectionIndex?: number;
  primaryCta?: ContentResourceHubPrimaryCta;
  afterGuides?: ReactNode;
  className?: string;
};

function HubProse({ children, inverse }: { children: string; inverse?: boolean }) {
  return (
    <p className={cn("leading-relaxed", inverse ? "text-primary-foreground/85" : "text-muted-foreground")}>
      {parseInlineLinks(children).map((segment, index) =>
        segment.type === "text" ? (
          <span key={index}>{segment.value}</span>
        ) : (
          <Link
            key={index}
            href={segment.href}
            className={cn(
              "font-medium underline underline-offset-2",
              inverse
                ? "text-primary-foreground hover:text-primary-foreground/90"
                : "text-primary hover:text-primary/90"
            )}
          >
            {segment.text}
          </Link>
        )
      )}
    </p>
  );
}

function HubFigure({
  heroImage,
}: {
  heroImage: { src: string; alt: string; caption?: string };
}) {
  return (
    <div className={commercialPageContainer}>
      <GuideFigure src={heroImage.src} alt={heroImage.alt} caption={heroImage.caption} />
    </div>
  );
}

export function ContentResourceHub({
  h1,
  metaDescription,
  heroIntro,
  audienceLine,
  contentSections,
  guideCollections,
  companyInfo,
  baseUrl,
  path,
  breadcrumbTitle,
  breadcrumbParent = { name: "Guides", href: "/guides" },
  heroImage,
  heroImageAfterSectionIndex,
  primaryCta,
  afterGuides,
  className,
}: ContentResourceHubProps) {
  const crumbs = [
    { name: "Home", url: "/" },
    { name: breadcrumbParent.name, url: breadcrumbParent.href },
    { name: breadcrumbTitle ?? h1, url: path },
  ];

  return (
    <>
      <SchemaMarkup
        type="Article"
        companyInfo={companyInfo}
        baseUrl={baseUrl}
        data={{ title: h1, description: metaDescription, url: path }}
      />
      <SchemaMarkup type="BreadcrumbList" companyInfo={companyInfo} baseUrl={baseUrl} data={{ breadcrumbs: crumbs }} />

      <CommercialHubHero crumbs={crumbs} title={h1} intro={heroIntro} audienceLine={audienceLine} />

      <article className={cn(commercialBodySection, className)}>
        <div className={commercialBodyStack}>
          <div className={cn(commercialPageContainer, "space-y-12 md:space-y-14")}>
            {contentSections.map((section, i) => (
              <div key={section.heading ?? `section-${i}`}>
                <section
                  id={section.heading?.toLowerCase().replace(/\s+/g, "-") ?? `section-${i}`}
                  className="scroll-mt-24"
                >
                  {section.heading ? (
                    <h2 className="mb-4 font-display text-2xl font-bold text-foreground md:text-3xl">{section.heading}</h2>
                  ) : null}
                  <div className="space-y-4">
                    {section.paragraphs.map((p, j) => (
                      <HubProse key={j}>{p}</HubProse>
                    ))}
                  </div>
                </section>
                {heroImage && heroImageAfterSectionIndex === i ? <HubFigure heroImage={heroImage} /> : null}
              </div>
            ))}
          </div>

          {guideCollections && guideCollections.length > 0 ? (
            <div className="space-y-14 md:space-y-16 lg:space-y-20">
              {guideCollections.map((collection) => (
                <div key={collection.title} className={commercialPageContainer}>
                  <GuideCollectionSection {...collection} />
                </div>
              ))}
            </div>
          ) : null}

          {afterGuides ? <div className={commercialPageContainer}>{afterGuides}</div> : null}

          {primaryCta ? (
            <section className={cn(commercialPageContainer, "rounded-xl border border-primary/20 bg-primary/5 p-6 md:p-8")}>
              <h2 className="mb-2 font-display text-xl font-bold text-foreground md:text-2xl">{primaryCta.heading}</h2>
              <p className="mb-5 text-muted-foreground">
                {parseInlineLinks(primaryCta.body).map((segment, index) =>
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
              </p>
              <Button asChild size="lg">
                <Link href={primaryCta.buttonHref}>{primaryCta.buttonLabel}</Link>
              </Button>
            </section>
          ) : null}
        </div>
      </article>
    </>
  );
}
