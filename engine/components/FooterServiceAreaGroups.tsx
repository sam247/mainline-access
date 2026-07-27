"use client";

import Link from "next/link";
import { useId, useMemo, useState, type KeyboardEvent } from "react";
import {
  FOOTER_LOCATION_LINK_PRIORITY,
  getUkGroupingForLocationId,
} from "../data/uk-location-hierarchy";
import type { Location } from "../types";
import { cn } from "../utils/cn";

const FOOTER_INLINE_MAX = 8;

type FooterRegionKey = "south" | "midlands" | "north" | "scotland";

type FooterRegionDefinition = {
  key: FooterRegionKey;
  label: string;
  regionNames: readonly string[];
  preferredIds: readonly string[];
};

const FOOTER_REGION_DEFINITIONS: readonly FooterRegionDefinition[] = [
  {
    key: "south",
    label: "South",
    regionNames: ["London", "South East", "East of England", "South West"],
    preferredIds: [
      "richmond",
      "kingston",
      "croydon",
      "bromley",
      "wandsworth",
      "ealing",
      "hammersmith",
      "reading",
    ],
  },
  {
    key: "midlands",
    label: "Midlands",
    regionNames: ["Midlands"],
    preferredIds: [
      "birmingham",
      "coventry",
      "leicester",
      "nottingham",
      "derby",
      "northampton",
      "milton-keynes",
      "high-wycombe",
    ],
  },
  {
    key: "north",
    label: "North",
    regionNames: ["North West", "Yorkshire and the Humber", "North East"],
    preferredIds: ["manchester", "leeds", "liverpool", "sheffield", "newcastle", "preston"],
  },
  {
    key: "scotland",
    label: "Scotland",
    regionNames: ["Scotland"],
    preferredIds: ["glasgow", "edinburgh", "aberdeen"],
  },
] as const;

export type FooterServiceAreaGroupsProps = {
  primaryServiceSlug: string;
  locations: readonly Location[];
  /** When true, use light text for primary (footer on brand) background */
  variant?: "onPrimary" | "default";
  /** Primary near-me hub (matches header "view all areas"), not `/service-areas` */
  viewAllAreasHref: string;
};

export function FooterServiceAreaGroups({
  primaryServiceSlug,
  locations,
  variant = "onPrimary",
  viewAllAreasHref,
}: FooterServiceAreaGroupsProps) {
  const tabsId = useId();
  const [activeRegion, setActiveRegion] = useState<FooterRegionKey>("south");
  const regionGroups = useMemo(() => {
    const idToName = Object.fromEntries(locations.map((l) => [l.id, l.name]));

    return FOOTER_REGION_DEFINITIONS.map((definition) => {
      const allowedRegions = new Set(definition.regionNames);
      const picked: { id: string; name: string }[] = [];
      const seen = new Set<string>();

      const maybeAdd = (id: string) => {
        if (seen.has(id) || picked.length >= FOOTER_INLINE_MAX) return;
        const name = idToName[id];
        const grouping = getUkGroupingForLocationId(id);
        if (!name || !grouping || !allowedRegions.has(grouping.regionName)) return;
        seen.add(id);
        picked.push({ id, name });
      };

      for (const id of definition.preferredIds) {
        maybeAdd(id);
      }

      for (const id of FOOTER_LOCATION_LINK_PRIORITY) {
        maybeAdd(id);
        if (picked.length >= FOOTER_INLINE_MAX) break;
      }

      return {
        key: definition.key,
        label: definition.label,
        links: picked,
      };
    }).filter((group) => group.links.length > 0);
  }, [locations]);

  const visibleLinks =
    regionGroups.find((group) => group.key === activeRegion)?.links ?? regionGroups[0]?.links ?? [];
  const onPrimary = variant === "onPrimary";
  const regionKeys = regionGroups.map((group) => group.key);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const currentIndex = regionKeys.indexOf(activeRegion);
    if (currentIndex === -1) return;

    let nextIndex = currentIndex;
    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % regionKeys.length;
    if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + regionKeys.length) % regionKeys.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = regionKeys.length - 1;
    if (nextIndex === currentIndex) return;

    event.preventDefault();
    const nextKey = regionKeys[nextIndex];
    setActiveRegion(nextKey);
    requestAnimationFrame(() => {
      const nextTab = document.getElementById(`${tabsId}-${nextKey}-tab`);
      if (nextTab instanceof HTMLButtonElement) nextTab.focus();
    });
  };

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-start gap-x-4 gap-y-2 sm:gap-x-6">
        <h4
          className={cn(
            "text-sm font-semibold",
            onPrimary ? "text-white/60" : "text-muted-foreground"
          )}
        >
          Areas We Cover
        </h4>
        <div
          aria-label="Coverage regions"
          className="flex flex-wrap items-center gap-x-4 gap-y-1 sm:gap-x-5"
        >
          {regionGroups.map((group) => {
            const isActive = group.key === activeRegion;
            const tabId = `${tabsId}-${group.key}-tab`;
            return (
              <button
                key={group.key}
                id={tabId}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveRegion(group.key)}
                onKeyDown={handleTabKeyDown}
                className={cn(
                  "border-b pb-0.5 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30",
                  isActive
                    ? "border-highlight text-highlight"
                    : onPrimary
                      ? "border-transparent text-white/60 hover:text-white/80"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                {group.label}
              </button>
            );
          })}
        </div>
      </div>
      <ul
        id={`${tabsId}-${activeRegion}-panel`}
        aria-labelledby={`${tabsId}-${activeRegion}-tab`}
        className="m-0 flex list-none flex-wrap items-center gap-x-3 gap-y-1 p-0 sm:gap-x-6 sm:gap-y-2"
      >
        {visibleLinks.map((link) => (
          <li key={link.id}>
            <Link
              href={`/${primaryServiceSlug}/${link.id}`}
              className={cn(
                "-mx-1 inline-flex min-h-[44px] items-center px-1 text-sm transition-colors sm:min-h-0 sm:py-0",
                onPrimary
                  ? "text-primary-foreground/80 hover:text-primary-foreground"
                  : "text-muted-foreground hover:text-primary"
              )}
            >
              {link.name}
            </Link>
          </li>
        ))}
        <li>
          <Link
            href={viewAllAreasHref}
            className={cn(
              "-mx-1 inline-flex min-h-[44px] items-center px-1 text-sm font-medium transition-colors sm:min-h-0 sm:py-0",
              onPrimary
                ? "text-white/80 hover:text-white"
                : "text-primary hover:underline"
            )}
          >
            View All →
          </Link>
        </li>
      </ul>
    </div>
  );
}
