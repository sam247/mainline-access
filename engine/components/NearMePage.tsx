import Link from "next/link";
import { Button } from "./ui/button";
import { Phone } from "lucide-react";
import { SchemaMarkup } from "../schema/SchemaMarkup";
import { BreadcrumbNav } from "./BreadcrumbNav";
import { InspectionCTA } from "./InspectionCTA";
import { NearMeLocationList } from "./NearMeLocationList";
import { TrackablePhoneLink } from "./TrackablePhoneLink";
import { QuoteFormPrimaryCta } from "./QuoteFormPrimaryCta";
import type { Service, Location, CompanyInfo } from "../types";
import { getServiceUrl } from "../utils/serviceUrls";
import { getCtaVariant } from "../utils/ctaVariants";

export interface NearMePageProps {
  service: Service;
  locations: Location[];
  companyInfo: CompanyInfo;
  serviceImage: string;
  otherServices: Service[];
  baseUrl: string;
  pagePath: string;
  contactPath?: string;
  /** Override H1 / breadcrumb label (default "{service.title} Near Me"). */
  h1?: string;
  /** Hero lead under the H1. */
  heroLead?: string;
  /** Intro for location section (e.g. "We provide drainage services across the UK. Select an area below..."). */
  introParagraph?: string;
  /** Section title above locations (e.g. "{service.title} by Location"). */
  sectionTitle?: string;
  /** Search field label for the location list. */
  searchLabel?: string;
  /** Search field placeholder for the location list. */
  searchPlaceholder?: string;
  /** Trust block heading (e.g. "Why choose MainLine Drains"). */
  trustBlockTitle?: string;
  /** Trust block bullet points. */
  trustBlockPoints?: string[];
  /** Conversion block heading above location list (e.g. "Need urgent drain repair?"). */
  conversionHeading?: string;
  /** About section heading. */
  aboutHeading?: string;
  /** Other services section heading. */
  otherServicesHeading?: string;
  /** Bottom primary CTA band heading. */
  bottomCtaHeading?: string;
  /** Bottom primary CTA band body. */
  bottomCtaBody?: string;
  /** Deterministic A/B copy for all quote CTAs on this page (shared seed per vertical near-me URL). */
  ctaVariants: readonly string[];
  callTrackVertical: string;
  /** The site layout already emits the single canonical business entity. */
  showLocalBusinessSchema?: boolean;
}

export function NearMePage({
  service,
  locations,
  companyInfo,
  serviceImage,
  otherServices,
  baseUrl,
  pagePath,
  contactPath = "/contact",
  h1,
  heroLead,
  introParagraph,
  sectionTitle,
  searchLabel,
  searchPlaceholder,
  trustBlockTitle,
  trustBlockPoints,
  conversionHeading,
  aboutHeading,
  otherServicesHeading,
  bottomCtaHeading,
  bottomCtaBody,
  ctaVariants,
  callTrackVertical,
  showLocalBusinessSchema = true,
}: NearMePageProps) {
  const pageTitle = h1 ?? `${service.title} Near Me`;
  const heroLeadText =
    heroLead ??
    `Professional ${service.title.toLowerCase()} services. Fast response, free quotes, and guaranteed workmanship.`;
  const aboutHeadingText = aboutHeading ?? `About Our ${service.title} Service`;
  const otherServicesHeadingText = otherServicesHeading ?? "Other Services Near You";
  const bottomCtaHeadingText = bottomCtaHeading ?? `Need ${service.title} Near You?`;
  const bottomCtaBodyText =
    bottomCtaBody ?? "Contact us for fast, reliable services in your area.";
  const nearMeQuoteSeed = `${callTrackVertical}-near-me`;
  const quoteCtaLabel = getCtaVariant(nearMeQuoteSeed, ctaVariants, { serviceSlug: service.slug });

  return (
    <>
      {showLocalBusinessSchema && (
        <SchemaMarkup
          type="LocalBusiness"
          companyInfo={companyInfo}
          baseUrl={baseUrl}
          data={{ areaServed: "London and surrounding areas" }}
        />
      )}
      <SchemaMarkup
        type="BreadcrumbList"
        companyInfo={companyInfo}
        baseUrl={baseUrl}
        data={{
          breadcrumbs: [
            { name: "Home", url: "/" },
            { name: pageTitle, url: pagePath },
          ],
        }}
      />
      <section className="relative bg-primary py-16 md:py-24">
        <div className="absolute inset-0">
          <img
            src={serviceImage}
            alt={`Professional ${service.title.toLowerCase()} services near your location`}
            className="h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-primary/60" />
        </div>
        <div className="container relative">
          <div className="mx-auto max-w-3xl text-center">
            <BreadcrumbNav
              items={[
                { name: "Home", url: "/" },
                { name: pageTitle, url: pagePath },
              ]}
              variant="inverse"
            />
            <h1 className="mb-4 font-display text-4xl font-bold text-primary-foreground md:text-5xl">
              {pageTitle}
            </h1>
            <p className="mb-6 text-lg text-primary-foreground/80">{heroLeadText}</p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <QuoteFormPrimaryCta
                contactPath={contactPath}
                size="lg"
                variant="highlight"
                ctaText={quoteCtaLabel}
                ctaSeed={nearMeQuoteSeed}
              >
                {quoteCtaLabel}
              </QuoteFormPrimaryCta>
              <TrackablePhoneLink
                phone={companyInfo.phone}
                vertical={callTrackVertical}
                serviceSlug={service.slug}
                locationSlug={null}
                pagePath={pagePath}
                className="flex items-center gap-2 text-primary-foreground"
              >
                <Phone className="h-5 w-5" /> Call Now
              </TrackablePhoneLink>
            </div>
          </div>
        </div>
      </section>

      {/* Trust block – compact, mobile friendly */}
      {trustBlockTitle && trustBlockPoints && trustBlockPoints.length > 0 && (
        <section className="border-t border-border bg-secondary/30 py-8 md:py-10" aria-labelledby="near-me-trust-heading">
          <div className="container">
            <h2 id="near-me-trust-heading" className="mb-4 font-display text-xl font-bold md:text-2xl">
              {trustBlockTitle}
            </h2>
            <ul className="space-y-2 text-sm text-muted-foreground md:text-base">
              {trustBlockPoints.map((point, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Conversion block – above location list */}
      {conversionHeading && (
        <section className="section-padding border-t border-border pt-8" aria-labelledby="near-me-conversion-heading">
          <div className="container">
            <h2 id="near-me-conversion-heading" className="mb-4 font-display text-xl font-bold md:text-2xl">
              {conversionHeading}
            </h2>
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
              <QuoteFormPrimaryCta
                contactPath={contactPath}
                size="lg"
                variant="outline"
                className="min-h-12 flex-1 border-2 sm:flex-initial"
                ctaText={quoteCtaLabel}
                ctaSeed={nearMeQuoteSeed}
              >
                <span className="inline-flex items-center">
                  {quoteCtaLabel}
                  <span className="ml-2" aria-hidden>
                    →
                  </span>
                </span>
              </QuoteFormPrimaryCta>
              <TrackablePhoneLink
                phone={companyInfo.phone}
                vertical={callTrackVertical}
                serviceSlug={service.slug}
                locationSlug={null}
                pagePath={pagePath}
                className="inline-flex min-h-12 items-center gap-2 text-sm font-medium text-primary hover:underline"
              >
                <Phone className="h-5 w-5" />
                Call Now
              </TrackablePhoneLink>
            </div>
          </div>
        </section>
      )}

      <NearMeLocationList
        service={service}
        locations={locations}
        sectionTitle={sectionTitle}
        introParagraph={introParagraph}
        searchLabel={searchLabel ?? `Find ${service.title.toLowerCase()} near you`}
        searchPlaceholder={searchPlaceholder ?? "Enter postcode or town"}
      />
      <section className="bg-secondary py-12">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-4 font-display text-2xl font-bold">{aboutHeadingText}</h2>
            <p className="mb-6 text-muted-foreground">{service.description}</p>
            <h3 className="mb-3 font-display text-lg font-bold">Why Choose Us?</h3>
            <ul className="mb-6 space-y-2">
              {service.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm">
                  <span className="mt-0.5 h-4 w-4 shrink-0 text-primary">→</span>
                  {b}
                </li>
              ))}
            </ul>
            <Button asChild>
              <Link href={getServiceUrl(service.slug)}>
                Learn More About {service.title}
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="section-padding">
        <div className="container">
          <h2 className="mb-8 text-center font-display text-2xl font-bold">
            {otherServicesHeadingText}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {otherServices.slice(0, 6).map((s) => (
              <Link
                key={s.slug}
                href={getServiceUrl(s.slug)}
                className="rounded-lg border border-border p-4 transition-all hover:border-primary hover:shadow-md"
              >
                <h3 className="mb-1 font-display text-sm font-semibold">{s.title}</h3>
                <p className="text-xs text-muted-foreground">{s.shortDescription}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <div className="container pb-12">
        <InspectionCTA
          companyInfo={companyInfo}
          contactPath={contactPath}
          ctaText={quoteCtaLabel}
          ctaSeed={nearMeQuoteSeed}
          callTrackVertical={callTrackVertical}
          callTrackServiceSlug={service.slug}
          callTrackLocationSlug={null}
          callTrackPagePath={pagePath}
        />
      </div>
      <section className="bg-primary py-16">
        <div className="container text-center">
          <h2 className="mb-4 font-display text-3xl font-bold text-primary-foreground">
            {bottomCtaHeadingText}
          </h2>
          <p className="mb-6 text-primary-foreground/80">{bottomCtaBodyText}</p>
          <QuoteFormPrimaryCta
            contactPath={contactPath}
            size="lg"
            variant="highlight"
            ctaText={quoteCtaLabel}
            ctaSeed={nearMeQuoteSeed}
          >
            {quoteCtaLabel}
          </QuoteFormPrimaryCta>
        </div>
      </section>
    </>
  );
}
