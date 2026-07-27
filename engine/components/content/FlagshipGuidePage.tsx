import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { SchemaMarkup } from "../../schema/SchemaMarkup";
import { FAQSchemaJsonLd, type FAQItem } from "../../schema/FAQSchema";
import type { CompanyInfo } from "../../types";
import { cn } from "../../utils/cn";
import { parseInlineLinks } from "../../utils/inlineLinks";
import { Button } from "../ui/button";
import { FlagshipGuideRelatedCards, type FlagshipGuideRelatedCard } from "./FlagshipGuideRelatedCards";
import {
  GuideProjectScenarioCards,
  type GuideProjectScenario,
} from "./GuideProjectScenarioCards";
import { GuideJumpNav, type GuideJumpNavItem } from "./GuideJumpNav";
import { CommercialHubHero } from "./CommercialHubHero";
import { commercialBodySection, commercialBodyStack, commercialPageContainer } from "./commercialPageLayout";

export type FlagshipGuideSection = {
  /** Omit for closing blocks that should not show an H2 (e.g. conclusion). */
  heading?: string;
  paragraphs: readonly (string | ReactNode)[];
  id?: string;
};

export type FlagshipGuidePrimaryCta = {
  heading: string;
  body: string;
  buttonHref: string;
  buttonLabel: string;
  secondaryButtonHref?: string;
  secondaryButtonLabel?: string;
};

export interface FlagshipGuidePageProps {
  title: string;
  metaDescription: string;
  /** Short centred lead in the dark hero (one or two sentences). */
  heroIntro: string;
  keyTakeaways?: readonly string[];
  sectionJumpNav?: readonly GuideJumpNavItem[];
  projectScenarios?: readonly GuideProjectScenario[];
  projectScenariosHeading?: string;
  /** When set, scenario cards render before this section id instead of after key takeaways. */
  projectScenariosBeforeSectionId?: string;
  sections: readonly FlagshipGuideSection[];
  /** Rendered after the FAQ block (e.g. conclusion). */
  sectionsAfterFaqs?: readonly FlagshipGuideSection[];
  faqs: readonly FAQItem[];
  companyInfo: CompanyInfo;
  baseUrl: string;
  path: string;
  /** Shorter label for breadcrumb current page (defaults to title). */
  breadcrumbTitle?: string;
  breadcrumbParent?: { name: string; href: string };
  relatedServices?: readonly { href: string; label: string }[];
  relatedServicesHeading?: string;
  relatedGuides?: readonly FlagshipGuideRelatedCard[];
  relatedGuidesHeading?: string;
  primaryCta?: FlagshipGuidePrimaryCta;
  className?: string;
}

export function GuideProse({ children }: { children: string }) {
  return (
    <p className="leading-relaxed">
      {parseInlineLinks(children).map((segment, index) =>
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
  );
}

export function GuideFigure({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  return (
    <figure className="my-8">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-muted/30">
        <Image src={src} alt={alt} fill className="object-cover" sizes="(max-width: 1280px) 100vw, 1200px" />
      </div>
      {caption ? (
        <figcaption className="mt-2 text-center text-sm text-muted-foreground">{caption}</figcaption>
      ) : null}
    </figure>
  );
}

function renderParagraph(p: string | ReactNode, key: number) {
  if (typeof p === "string") {
    return <GuideProse key={key}>{p}</GuideProse>;
  }
  return (
    <div key={key} className="leading-relaxed text-muted-foreground">
      {p}
    </div>
  );
}

export function FlagshipGuidePage({
  title,
  metaDescription,
  heroIntro,
  keyTakeaways,
  sectionJumpNav,
  projectScenarios,
  projectScenariosHeading,
  projectScenariosBeforeSectionId,
  sections,
  sectionsAfterFaqs,
  faqs,
  companyInfo,
  baseUrl,
  path,
  breadcrumbTitle,
  breadcrumbParent = { name: "Guides", href: "/guides" },
  relatedServices,
  relatedServicesHeading = "Related commercial services",
  relatedGuides,
  relatedGuidesHeading = "Related infrastructure guides",
  primaryCta,
  className,
}: FlagshipGuidePageProps) {
  const crumbs = [
    { name: "Home", url: "/" },
    { name: breadcrumbParent.name, url: breadcrumbParent.href },
    { name: breadcrumbTitle ?? title, url: path },
  ];

  return (
    <>
      <SchemaMarkup
        type="Article"
        companyInfo={companyInfo}
        baseUrl={baseUrl}
        data={{ title, description: metaDescription, url: path }}
      />
      <SchemaMarkup type="BreadcrumbList" companyInfo={companyInfo} baseUrl={baseUrl} data={{ breadcrumbs: crumbs }} />

      <CommercialHubHero crumbs={crumbs} title={title} intro={heroIntro} />

      <article className={cn(commercialBodySection, className)}>
        <div className={commercialBodyStack}>
          <div className={commercialPageContainer}>
          {keyTakeaways && keyTakeaways.length > 0 ? (
            <aside className="mb-12 rounded-xl border border-primary/15 bg-primary/5 p-6 md:mb-14 md:p-8">
              <h2 className="font-display text-xl font-bold text-foreground md:text-2xl">Key takeaways</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
                {keyTakeaways.map((item) => (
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
            </aside>
          ) : null}

          {sectionJumpNav && sectionJumpNav.length > 0 ? <GuideJumpNav items={sectionJumpNav} /> : null}

          {projectScenarios &&
          projectScenarios.length > 0 &&
          !projectScenariosBeforeSectionId ? (
            <GuideProjectScenarioCards heading={projectScenariosHeading} scenarios={projectScenarios} />
          ) : null}

          <div className="space-y-12 md:space-y-14">
            {sections.map((section, i) => {
              const sectionId = section.id ?? `section-${i}`;
              const showScenariosBefore =
                projectScenarios &&
                projectScenarios.length > 0 &&
                projectScenariosBeforeSectionId &&
                section.id === projectScenariosBeforeSectionId;

              return (
                <div key={sectionId}>
                  {showScenariosBefore ? (
                    <GuideProjectScenarioCards
                      heading={projectScenariosHeading}
                      scenarios={projectScenarios}
                      className="mb-12 md:mb-14"
                    />
                  ) : null}
                  <section id={sectionId} className="scroll-mt-24">
                    {section.heading ? (
                      <h2 className="mb-5 font-display text-2xl font-bold text-foreground md:text-3xl">
                        {section.heading}
                      </h2>
                    ) : null}
                    <div className="space-y-4 text-muted-foreground">
                      {section.paragraphs.map(renderParagraph)}
                    </div>
                  </section>
                </div>
              );
            })}
          </div>

          {relatedServices && relatedServices.length > 0 ? (
            <section className="mt-14 border-t border-border pt-10">
              <h2 className="mb-4 font-display text-2xl font-bold text-foreground">{relatedServicesHeading}</h2>
              <ul className="grid gap-2 sm:grid-cols-2">
                {relatedServices.map((s) => (
                  <li key={s.href}>
                    <Link href={s.href} className="text-primary hover:underline">
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {relatedGuides && relatedGuides.length > 0 ? (
            <FlagshipGuideRelatedCards title={relatedGuidesHeading} guides={relatedGuides} />
          ) : null}

          {faqs.length > 0 ? (
            <section className="mt-14 border-t border-border pt-10">
              <FAQSchemaJsonLd items={faqs} />
              <h2 className="mb-6 font-display text-2xl font-bold text-foreground md:text-3xl">
                Frequently asked questions
              </h2>
              <div className="space-y-3">
                {faqs.map((item, index) => (
                  <details
                    key={item.question}
                    open={index === 0}
                    className="group rounded-lg border border-border bg-card"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-4 font-display text-lg font-semibold text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-primary [&::-webkit-details-marker]:hidden">
                      <span>{item.question}</span>
                      <ChevronDown
                        className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                        aria-hidden
                      />
                    </summary>
                    <div className="border-t border-border/60 px-4 pb-4 pt-3 text-muted-foreground">
                      <GuideProse>{item.answer}</GuideProse>
                    </div>
                  </details>
                ))}
              </div>
            </section>
          ) : null}

          {sectionsAfterFaqs && sectionsAfterFaqs.length > 0 ? (
            <div className="mt-14 space-y-12 md:space-y-14">
              {sectionsAfterFaqs.map((section, i) => (
                <section key={section.id ?? `after-faq-${i}`} id={section.id} className="scroll-mt-24">
                  {section.heading ? (
                    <h2 className="mb-5 font-display text-2xl font-bold text-foreground md:text-3xl">{section.heading}</h2>
                  ) : null}
                  <div className="space-y-4 text-muted-foreground">{section.paragraphs.map(renderParagraph)}</div>
                </section>
              ))}
            </div>
          ) : null}

          {primaryCta ? (
            <section className="mt-14 rounded-xl border border-primary/20 bg-primary/5 p-6 md:p-8">
              <h2 className="mb-2 font-display text-xl font-bold text-foreground md:text-2xl">{primaryCta.heading}</h2>
              <p className="mb-5 text-muted-foreground">{primaryCta.body}</p>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button asChild size="lg">
                  <Link href={primaryCta.buttonHref}>{primaryCta.buttonLabel}</Link>
                </Button>
                {primaryCta.secondaryButtonHref && primaryCta.secondaryButtonLabel ? (
                  <Button asChild size="lg" variant="outline">
                    <Link href={primaryCta.secondaryButtonHref}>{primaryCta.secondaryButtonLabel}</Link>
                  </Button>
                ) : null}
              </div>
            </section>
          ) : null}
          </div>
        </div>
      </article>
    </>
  );
}
