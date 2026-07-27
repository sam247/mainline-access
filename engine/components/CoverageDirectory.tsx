"use client";

import { useId, useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import {
  getCoverageLinkLocationName,
  groupCoverageDirectoryLinks,
  type CoverageDirectoryLink,
  type CoverageDirectoryRegionGroup,
} from "../data/uk-location-hierarchy";
import { cn } from "../utils/cn";

export type CoverageDirectoryProps = {
  links: readonly CoverageDirectoryLink[];
  /** `default` = service-hub coverage section; `compact` = smaller cards for inline featured areas. */
  variant?: "default" | "compact";
  className?: string;
  /** Master directory (primary near-me hub). When set, replaces expand-all with this link. */
  viewAllAreasHref?: string;
  viewAllAreasLabel?: string;
  expandAllLabel?: string;
  collapseAllLabel?: string;
};

function countRegionLinks(region: CoverageDirectoryRegionGroup): number {
  return region.counties.reduce((total, county) => total + county.links.length, 0);
}

function locationCountLabel(count: number): string {
  return count === 1 ? "1 location" : `${count} locations`;
}

function CoverageLocationList({ links }: { links: readonly CoverageDirectoryLink[] }) {
  return (
    <ul className="m-0 flex list-none flex-wrap gap-x-4 gap-y-1.5 p-0 sm:gap-x-5">
      {links.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="text-sm text-primary hover:underline"
            aria-label={item.label}
          >
            {getCoverageLinkLocationName(item)}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function CoverageRegionLinksPanel({
  region,
  variant,
  expanded,
  panelId,
}: {
  region: CoverageDirectoryRegionGroup;
  variant: "default" | "compact";
  expanded: boolean;
  panelId: string;
}) {
  const showCountyHeadings =
    region.counties.length > 1 || region.counties[0]?.countySlug !== "other";

  return (
    <div
      id={panelId}
      className={cn(
        "border-t border-border/60 transition-[max-height,opacity] duration-300",
        !expanded && "max-h-0 overflow-hidden opacity-0"
      )}
      aria-hidden={expanded ? undefined : true}
    >
      <div className={cn("space-y-5", variant === "compact" ? "px-3 py-3" : "px-3 py-4 md:px-4 md:py-5")}>
        {region.counties.map((county) => (
          <div key={county.countySlug}>
            {showCountyHeadings ? (
              <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                {county.countyName}
              </h4>
            ) : null}
            <CoverageLocationList links={county.links} />
          </div>
        ))}
      </div>
    </div>
  );
}

function CoverageRegionSummaryCard({
  region,
  variant,
  expanded,
  panelId,
  onToggle,
}: {
  region: CoverageDirectoryRegionGroup;
  variant: "default" | "compact";
  expanded: boolean;
  panelId: string;
  onToggle: () => void;
}) {
  const count = countRegionLinks(region);
  const isCompact = variant === "compact";

  return (
    <article className="rounded-xl border border-border/80 bg-background shadow-sm">
      <button
        type="button"
        className={cn(
          "flex w-full cursor-pointer list-none items-center justify-between gap-3 text-left transition-colors hover:bg-muted/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
          isCompact ? "px-3 py-3" : "px-4 py-3 md:py-4"
        )}
        onClick={onToggle}
        aria-expanded={expanded}
        aria-controls={panelId}
      >
        <span className="min-w-0">
          <span
            className={cn(
              "block font-display font-semibold text-foreground",
              isCompact ? "text-base" : "text-lg md:text-xl"
            )}
          >
            {region.regionName}
          </span>
          <span className="mt-0.5 block text-sm text-muted-foreground">
            {locationCountLabel(count)}
          </span>
        </span>
        <ChevronDown
          className={cn(
            "h-5 w-5 shrink-0 text-muted-foreground transition-transform",
            expanded && "rotate-180"
          )}
          aria-hidden
        />
      </button>
      <CoverageRegionLinksPanel
        region={region}
        variant={variant}
        expanded={expanded}
        panelId={panelId}
      />
    </article>
  );
}

export function CoverageDirectory({
  links,
  variant = "default",
  className,
  viewAllAreasHref,
  viewAllAreasLabel = "View all service areas",
  expandAllLabel = "Show all locations",
  collapseAllLabel = "Hide all locations",
}: CoverageDirectoryProps) {
  const baseId = useId();
  const groups = useMemo(() => groupCoverageDirectoryLinks(links), [links]);
  const [expandedRegions, setExpandedRegions] = useState<Set<string>>(() => new Set());
  const [showAll, setShowAll] = useState(false);

  if (groups.length === 0) return null;

  const isRegionExpanded = (regionName: string) => showAll || expandedRegions.has(regionName);

  const toggleRegion = (regionName: string) => {
    if (showAll) {
      setShowAll(false);
      setExpandedRegions(new Set(groups.map((g) => g.regionName).filter((name) => name !== regionName)));
      return;
    }
    setExpandedRegions((prev) => {
      const next = new Set(prev);
      if (next.has(regionName)) next.delete(regionName);
      else next.add(regionName);
      return next;
    });
  };

  const toggleShowAll = () => {
    if (showAll) {
      setShowAll(false);
      setExpandedRegions(new Set());
      return;
    }
    setShowAll(true);
    setExpandedRegions(new Set());
  };

  const totalLocations = groups.reduce((sum, region) => sum + countRegionLinks(region), 0);
  const isCompact = variant === "compact";

  return (
    <div className={className}>
      <p className={cn("text-muted-foreground", isCompact ? "mb-3 text-sm" : "mb-4 text-sm md:text-base")}>
        {groups.length} regions · {totalLocations} locations across the UK
      </p>
      <div
        className={cn(
          "grid gap-3",
          isCompact ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"
        )}
      >
        {groups.map((region) => {
          const panelId = `${baseId}-${region.regionName.replace(/\s+/g, "-")}`;
          const expanded = isRegionExpanded(region.regionName);
          return (
            <CoverageRegionSummaryCard
              key={region.regionName}
              region={region}
              variant={variant}
              expanded={expanded}
              panelId={panelId}
              onToggle={() => toggleRegion(region.regionName)}
            />
          );
        })}
      </div>
      {viewAllAreasHref ? (
        <Link
          href={viewAllAreasHref}
          className={cn(
            "inline-flex font-medium text-primary hover:underline",
            isCompact ? "mt-4 text-sm" : "mt-6 text-sm"
          )}
        >
          {viewAllAreasLabel} →
        </Link>
      ) : groups.length > 1 ? (
        <button
          type="button"
          className={cn(
            "inline-flex items-center rounded-lg border border-border bg-background font-medium text-primary transition-colors hover:border-primary hover:bg-muted/40",
            isCompact ? "mt-4 px-3 py-2 text-sm" : "mt-6 px-4 py-2.5 text-sm"
          )}
          onClick={toggleShowAll}
          aria-expanded={showAll}
        >
          {showAll ? collapseAllLabel : expandAllLabel}
        </button>
      ) : null}
    </div>
  );
}
