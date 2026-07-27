"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { MapPin } from "lucide-react";
import type { ServiceAreasDirectoryRegion } from "../data/serviceAreasDirectory";
import { cn } from "../utils/cn";
import { UkCoverageMap } from "./UkCoverageMap";

export type { ServiceAreasDirectoryRegion } from "../data/serviceAreasDirectory";

export type ServiceAreasDirectoryProps = {
  primaryServiceSlug: string;
  regions: readonly ServiceAreasDirectoryRegion[];
  heroTitle: string;
  heroSubtitle: string;
  introTitle?: string;
  introBody: string;
  browseMoreHref?: string;
  browseMoreLabel?: string;
  featuredLinks?: Array<{ href: string; label: string }>;
  /** Optional county overview pages (e.g. SEO experiment hubs) — county heading links when slug matches. */
  countyOverviewHrefBySlug?: Record<string, string>;
};

export function ServiceAreasDirectory({
  primaryServiceSlug,
  regions,
  heroTitle,
  heroSubtitle,
  introTitle = "National coverage directory",
  introBody,
  browseMoreHref = "/services",
  browseMoreLabel = "Browse all services",
  featuredLinks = [],
  countyOverviewHrefBySlug = {},
}: ServiceAreasDirectoryProps) {
  const [activeSlug, setActiveSlug] = useState<string | null>(regions[0]?.slug ?? null);
  const [mapFocusSlug, setMapFocusSlug] = useState<string | null>(regions[0]?.slug ?? null);

  const totalLocations = useMemo(
    () => regions.reduce((sum, region) => sum + region.locationCount, 0),
    [regions]
  );

  const scrollToRegion = useCallback((slug: string) => {
    setActiveSlug(slug);
    setMapFocusSlug(slug);
    const el = document.getElementById(`region-${slug}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  useEffect(() => {
    const sectionIds = regions.map((r) => `region-${r.slug}`);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el != null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const top = visible[0];
        if (top?.target.id) {
          setActiveSlug(top.target.id.replace(/^region-/, ""));
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.25, 0.5] }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [regions]);

  return (
    <>
      <section className="bg-primary py-14 md:py-20">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="mb-4 font-display text-4xl font-bold text-primary-foreground md:text-5xl">
              {heroTitle}
            </h1>
            <p className="text-lg text-primary-foreground/85 md:text-xl">{heroSubtitle}</p>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background py-10 md:py-12">
        <div className="container">
          <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">{introTitle}</h2>
          <p className="mt-3 max-w-3xl text-muted-foreground md:text-lg">{introBody}</p>
          <p className="mt-4 text-sm font-medium text-muted-foreground">
            {regions.length} regions · {totalLocations} locations across the UK
          </p>
          {featuredLinks.length > 0 ? (
            <nav aria-label="Priority commercial service areas" className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {featuredLinks.slice(0, 5).map((link) => (
                <Link key={link.href} href={link.href} className="font-medium text-primary hover:underline">
                  {link.label}
                </Link>
              ))}
            </nav>
          ) : null}

          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(240px,300px)_1fr] lg:items-start">
            <nav aria-label="UK regions" className="space-y-2">
              {regions.map((region) => {
                const isActive = activeSlug === region.slug;
                return (
                  <button
                    key={region.slug}
                    type="button"
                    onClick={() => scrollToRegion(region.slug)}
                    className={cn(
                      "flex w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition-colors",
                      isActive
                        ? "border-highlight bg-highlight/10 text-foreground"
                        : "border-border bg-card text-foreground hover:border-highlight/40 hover:bg-muted/40"
                    )}
                    aria-current={isActive ? "true" : undefined}
                  >
                    <span>
                      <span className="block font-display text-base font-semibold">{region.regionName}</span>
                      <span className="mt-0.5 block text-sm text-muted-foreground">
                        {region.locationCount === 1
                          ? "1 location"
                          : `${region.locationCount} locations`}
                      </span>
                    </span>
                    <MapPin
                      className={cn(
                        "h-4 w-4 shrink-0",
                        isActive ? "text-highlight" : "text-muted-foreground"
                      )}
                      aria-hidden
                    />
                  </button>
                );
              })}
            </nav>

            <UkCoverageMap
              activeSlug={activeSlug}
              focusSlug={mapFocusSlug}
              onSelect={scrollToRegion}
              className="lg:sticky lg:top-24"
            />
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container space-y-16 md:space-y-20">
          {regions.map((region) => (
            <article
              key={region.slug}
              id={`region-${region.slug}`}
              className="scroll-mt-28 border-b border-border pb-16 last:border-b-0 last:pb-0 md:scroll-mt-32"
            >
              <header className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Region
                  </p>
                  <h3 className="font-display text-2xl font-bold text-foreground md:text-3xl">
                    {region.regionName}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  {region.locationCount} service {region.locationCount === 1 ? "area" : "areas"}
                </p>
              </header>

              <div className="space-y-10">
                {region.counties.map((county) => (
                  <div key={county.countySlug}>
                    <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                      {countyOverviewHrefBySlug[county.countySlug] ? (
                        <Link
                          href={countyOverviewHrefBySlug[county.countySlug]}
                          className="text-primary hover:underline"
                        >
                          {county.countyName}
                        </Link>
                      ) : (
                        county.countyName
                      )}
                    </h4>
                    <ul className="grid gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                      {county.locations.map((loc) => (
                        <li key={loc.id}>
                          <Link
                            href={`/${primaryServiceSlug}/${loc.id}`}
                            className="block rounded-lg border border-border bg-card px-3 py-2.5 text-sm font-medium text-primary transition-colors hover:border-highlight/40 hover:bg-muted/40 hover:underline"
                          >
                            {loc.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-secondary/30 py-12">
        <div className="container">
          <Link href={browseMoreHref} className="inline-flex font-medium text-primary hover:underline">
            {browseMoreLabel} →
          </Link>
        </div>
      </section>
    </>
  );
}
