import type { ReactNode } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { ArrowRight } from "lucide-react";
import { SchemaMarkup } from "../schema/SchemaMarkup";
import { BreadcrumbNav } from "./BreadcrumbNav";
import { CTABanner } from "./CTABanner";
import { SectionIntro } from "./SectionIntro";
import { ActionPanel } from "./ActionPanel";
import type { HubData, InfoPageData, Service, CompanyInfo, Location } from "../types";
import { getServiceUrl } from "../utils/serviceUrls";
import { buildFeaturedServiceLocationLinks } from "../utils/internalLinkTargets";
import { getCtaVariant } from "../utils/ctaVariants";

export interface CrossSection {
  label: string;
  pages: { slug: string; title: string; intro: string; basePath: string }[];
}

export interface PillarGuideLink {
  title: string;
  href: string;
}

export interface HubPageProps {
  hub: HubData;
  pages: InfoPageData[];
  heroImage: string;
  heroAlt: string;
  crossSections: CrossSection[];
  keyServices: Service[];
  companyInfo: CompanyInfo;
  baseUrl: string;
  contactPath?: string;
  /** Optional links to major pillar guides (e.g. Collapsed Drains Complete Guide). */
  pillarGuides?: PillarGuideLink[];
  featuredLocations?: Location[];
  /** When set, used instead of building early location links from featuredLocations. */
  earlyLocationLinks?: { href: string; label: string }[];
  /** Optional heading/body override for service CTA block above topic cards. */
  serviceCtaHeading?: string;
  serviceCtaBody?: string;
  serviceCtaText?: string;
  callTrackVertical: string;
  /** When set with ctaBannerSeed, hub bottom banner CTA label uses deterministic A/B. */
  ctaVariants?: readonly string[];
  ctaBannerSeed?: string;
  /** Optional promo strip rendered immediately below the hero. */
  afterHero?: ReactNode;
  /** When true, hides the intro paragraph block above the topic cards. */
  hideIntro?: boolean;
  /** When true, hides the service CTA / ActionPanel block above the topic cards. */
  hideServiceCta?: boolean;
}

export function HubPage({
  hub,
  pages,
  heroImage,
  heroAlt,
  crossSections,
  keyServices,
  companyInfo,
  baseUrl,
  contactPath = "/contact",
  pillarGuides,
  featuredLocations = [],
  earlyLocationLinks,
  serviceCtaHeading,
  serviceCtaBody,
  serviceCtaText,
  callTrackVertical,
  ctaVariants,
  ctaBannerSeed,
  afterHero,
  hideIntro = false,
  hideServiceCta = false,
}: HubPageProps) {
  const hubBiasSlug = keyServices[0]?.slug;
  const hubQuoteCtaLabel =
    ctaVariants && ctaBannerSeed
      ? getCtaVariant(ctaBannerSeed, ctaVariants, { serviceSlug: hubBiasSlug })
      : null;
  const bannerCtaLabel = hubQuoteCtaLabel ?? "Request a site visit";
  const actionPanelCtaText = hubQuoteCtaLabel ?? (serviceCtaText ?? "Speak to an Expert");

  const featuredPages = pages.slice(0, 3);
  const remainingPages = pages.slice(3);
  const resolvedEarlyLocationLinks =
    earlyLocationLinks ??
    keyServices
      .flatMap((service, index) =>
        buildFeaturedServiceLocationLinks({
          service,
          locations: featuredLocations,
          seed: `hub:${hub.category}:${service.slug}:${index}`,
          maxLinks: 1,
        })
      )
      .slice(0, 3);

  return (
    <>
      <SchemaMarkup
        type="BreadcrumbList"
        companyInfo={companyInfo}
        baseUrl={baseUrl}
        data={{
          breadcrumbs: [
            { name: "Home", url: "/" },
            { name: hub.title, url: hub.basePath },
          ],
        }}
      />
      <section className="relative bg-primary py-16 md:py-24">
        <div className="absolute inset-0">
          <img src={heroImage} alt={heroAlt} className="h-full w-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-primary/60" />
        </div>
        <div className="container relative">
          <div className="mx-auto max-w-3xl text-center">
            <BreadcrumbNav
              items={[
                { name: "Home", url: "/" },
                { name: hub.title, url: hub.basePath },
              ]}
              variant="inverse"
            />
            <h1 className="mb-4 font-display text-4xl font-bold text-primary-foreground md:text-5xl">
              {hub.title}
            </h1>
            <p className="text-lg text-primary-foreground/80">{hub.subtitle}</p>
          </div>
        </div>
      </section>
      {afterHero}
      <section className="section-padding">
        <div className="container">
          {!hideIntro && (
            <div className="mb-8 max-w-3xl space-y-4 text-muted-foreground">
              <p>
                This hub helps you evaluate {hub.title.toLowerCase()} decisions with practical guidance before moving
                into live project delivery.
              </p>
              <p>
                Start with the featured guides below to understand when each route is appropriate, what affects scope and
                cost, and which service path is likely to fit your site or project stage.
              </p>
              {keyServices[0] && (
                <p>
                  When you need delivery rather than reading alone, start from the{" "}
                  <Link href={getServiceUrl(keyServices[0].slug)} className="text-primary hover:underline">
                    {keyServices[0].title} service overview
                  </Link>{" "}
                  and then return here for planning detail.
                </p>
              )}
              {resolvedEarlyLocationLinks.length > 0 && (
                <p>
                  For local examples, review{" "}
                  {resolvedEarlyLocationLinks.map((link, index) => (
                    <span key={link.href}>
                      {index > 0 && (index === resolvedEarlyLocationLinks.length - 1 ? " and " : ", ")}
                      <Link href={link.href} className="text-primary hover:underline">
                        {link.label}
                      </Link>
                    </span>
                  ))}
                  .
                </p>
              )}
            </div>
          )}
          {!hideServiceCta && keyServices.length > 0 && (
            <ActionPanel
              companyInfo={companyInfo}
              contactPath={contactPath}
              heading={serviceCtaHeading ?? `Need help with ${hub.title.toLowerCase()}?`}
              body={
                serviceCtaBody ??
                "If you need direct advice on your situation, speak to our team and we will help you choose the right service."
              }
              ctaText={actionPanelCtaText}
              ctaSeed={hubQuoteCtaLabel && ctaBannerSeed ? ctaBannerSeed : undefined}
              callTrackVertical={callTrackVertical}
              callTrackServiceSlug={keyServices[0]?.slug ?? null}
              callTrackLocationSlug={null}
            />
          )}
          <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredPages.map((page) => (
              <Card
                key={page.slug}
                className="group border-border transition-all hover:border-primary hover:shadow-lg"
              >
                <CardHeader>
                  <CardTitle className="font-display text-lg">{page.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 line-clamp-3 text-sm text-muted-foreground">
                    {page.intro}
                  </p>
                  <Link
                    href={`${hub.basePath}/${page.slug}`}
                    className="inline-flex items-center text-sm font-medium text-primary hover:underline"
                  >
                    Read More <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
          {remainingPages.length > 0 && (
            <>
              <SectionIntro
                title="More related topics"
                description="Use these supporting guides to compare options, reduce project risk, and refine your next step."
              />
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {remainingPages.map((page) => (
                  <Card
                    key={page.slug}
                    className="group border-border transition-all hover:border-primary hover:shadow-lg"
                  >
                    <CardHeader>
                      <CardTitle className="font-display text-lg">{page.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="mb-4 line-clamp-3 text-sm text-muted-foreground">
                        {page.intro}
                      </p>
                      <Link
                        href={`${hub.basePath}/${page.slug}`}
                        className="inline-flex items-center text-sm font-medium text-primary hover:underline"
                      >
                        Read More <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
      {crossSections.map((section) => (
        <section key={section.label} className="bg-secondary/50 py-12">
          <div className="container">
            <h2 className="mb-6 font-display text-2xl font-bold">{section.label}</h2>
            <p className="mb-4 text-muted-foreground">
              Explore these related guides to compare scenarios and pick the most relevant path.
            </p>
            <div className="grid gap-4 md:grid-cols-3">
              {section.pages.map((page) => (
                <Link
                  key={page.slug}
                  href={`${page.basePath}/${page.slug}`}
                  className="group rounded-lg border border-border bg-background p-4 transition-all hover:shadow-md"
                >
                  <h3 className="mb-1 text-sm font-semibold group-hover:text-primary">
                    {page.title}
                  </h3>
                  <p className="line-clamp-2 text-xs text-muted-foreground">{page.intro}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}
      {pillarGuides && pillarGuides.length > 0 && (
        <section className="bg-secondary/50 py-12">
          <div className="container">
            <h2 className="mb-6 text-center font-display text-2xl font-bold">Featured guides</h2>
            <p className="mx-auto mb-6 max-w-2xl text-center text-muted-foreground">
              These pillar guides give broader context and are useful if you are still deciding the right route.
            </p>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {pillarGuides.map((guide) => (
                <Link
                  key={guide.href}
                  href={guide.href}
                  className="group rounded-lg border border-border bg-background p-6 transition-all hover:border-primary hover:shadow-lg"
                >
                  <h3 className="font-display text-lg font-semibold group-hover:text-primary">
                    {guide.title}
                  </h3>
                  <span className="mt-2 inline-flex items-center text-sm text-primary">
                    Read guide <ArrowRight className="ml-1 h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <section className="bg-secondary py-12">
        <div className="container">
          <h2 className="mb-8 text-center font-display text-2xl font-bold">Related Services</h2>
          <p className="mx-auto mb-6 max-w-2xl text-center text-muted-foreground">
            If you need practical help rather than guidance alone, these services are the most relevant next step.
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            {keyServices.map((service) => (
              <Link
                key={service.id}
                href={getServiceUrl(service.slug)}
                className="group rounded-lg border border-border bg-background p-6 transition-all hover:shadow-lg"
              >
                <h3 className="mb-2 font-display text-lg font-semibold group-hover:text-primary">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {service.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CTABanner
        companyInfo={companyInfo}
        contactPath={contactPath}
        ctaText={bannerCtaLabel}
        ctaSeed={hubQuoteCtaLabel && ctaBannerSeed ? ctaBannerSeed : undefined}
      />
    </>
  );
}
