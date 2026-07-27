"use client";

import Link from "next/link";
import { useMemo } from "react";
import { cn } from "../../utils/cn";
import type { NavGroup, NavServiceLink, NavigationConfig } from "./types";

function sortLinksCommercialFirst(links: NavServiceLink[]): NavServiceLink[] {
  return [...links].sort((a, b) => {
    const ap = a.commercialTier === "primary" ? 0 : 1;
    const bp = b.commercialTier === "primary" ? 0 : 1;
    return ap - bp;
  });
}

export interface MegaMenuContentProps {
  config: NavigationConfig;
  className?: string;
  linkClassName?: string;
}

export function MegaMenuContent({ config, className, linkClassName }: MegaMenuContentProps) {
  const viewAllLabel = config.viewAllServicesLabel ?? "View All Services";
  const isTight = config.megaMenuVariant === "tight";
  const shouldSortCommercialFirst = config.sortCommercialFirst !== false;
  const credibilityPanel = config.servicesCredibilityPanel;
  const sectionTitleCn = cn(
    "text-xs font-semibold uppercase",
    isTight ? "tracking-[0.14em] text-foreground/70" : "tracking-wider text-muted-foreground",
    isTight ? "mb-2.5" : "mb-2"
  );
  const planningTitleCn = cn(
    "text-xs font-semibold uppercase",
    isTight ? "tracking-[0.14em] text-foreground/60" : "tracking-wider text-muted-foreground/90",
    isTight ? "mb-2.5" : "mb-2"
  );

  const sortedGroups = useMemo(() => {
    if (!shouldSortCommercialFirst) return config.serviceGroups;
    return config.serviceGroups.map(
      (g): NavGroup => ({
        ...g,
        links: sortLinksCommercialFirst(g.links),
      })
    );
  }, [config.serviceGroups, shouldSortCommercialFirst]);

  const linkBase = cn(
    cn(
      "block rounded-md border-l-2 border-transparent px-2 text-sm transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      isTight ? "py-1" : "py-1.5"
    ),
    linkClassName
  );

  return (
    <div
      className={cn(
        "w-[min(100vw-2rem,56rem)] p-4",
        isTight ? "md:p-4" : "md:p-5",
        className
      )}
    >
      {config.featuredLinks && config.featuredLinks.length > 0 && (
        <div className="mb-4 border-b border-border pb-4">
          <p className={sectionTitleCn}>Featured</p>
          <ul className="grid gap-1 sm:grid-cols-2">
            {config.featuredLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={cn(linkBase, "font-medium")}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div
        className={cn(
          "grid gap-6",
          credibilityPanel ? "sm:grid-cols-2 md:grid-cols-4" : undefined
        )}
        style={
          credibilityPanel
            ? undefined
            : {
                gridTemplateColumns: "repeat(auto-fill, minmax(11rem, 1fr))",
              }
        }
      >
        {sortedGroups.map((group) => (
          <div key={group.title}>
            <p className={sectionTitleCn}>{group.title}</p>
            <ul className={cn(isTight ? "space-y-1" : "space-y-0.5")}>
              {group.links.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      linkBase,
                      item.commercialTier === "primary"
                        ? "border-highlight/70 font-semibold text-foreground hover:bg-highlight/10"
                        : "font-medium text-foreground/90"
                    )}
                  >
                    <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span>{item.label}</span>
                      {item.microLabel ? (
                        <span className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                          {item.microLabel}
                        </span>
                      ) : null}
                    </span>
                    {item.description ? (
                      <span className="mt-0.5 block text-xs font-normal text-muted-foreground">{item.description}</span>
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {credibilityPanel ? (
        <div className={cn("mt-6 border-t border-border bg-muted/20", isTight ? "pt-4" : "pt-5")}>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-foreground/60">
            {credibilityPanel.eyebrow}
          </p>
          <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2 md:grid-cols-4">
            {credibilityPanel.items.map((item) => (
              <div key={item.title} className="min-w-0">
                <p className="text-xs font-semibold leading-snug text-foreground">{item.title}</p>
                <p className="mt-1 text-xs leading-snug text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex md:justify-end">
            <Link
              href={credibilityPanel.ctaHref}
              className={cn("text-sm font-medium text-muted-foreground hover:text-foreground hover:underline", linkClassName)}
            >
              {credibilityPanel.ctaLabel} →
            </Link>
          </div>
        </div>
      ) : null}

      {config.planningSection && config.planningSection.links.length > 0 ? (
        <div className="mt-5 border-t border-border bg-muted/20 pt-4">
          <p className={planningTitleCn}>{config.planningSection.title}</p>
          <ul className="columns-1 gap-x-8 sm:columns-2">
            {config.planningSection.links.map((item) => (
              <li key={item.href} className="mb-1 break-inside-avoid">
                <Link href={item.href} className={cn(linkBase, "py-1 text-sm font-normal text-muted-foreground hover:text-foreground")}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div
        className={cn(
          "mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-border",
          isTight ? "pt-3" : "pt-4"
        )}
      >
        {config.footerCtas?.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn("text-sm font-medium text-muted-foreground hover:text-foreground hover:underline", linkClassName)}
          >
            {item.label} →
          </Link>
        ))}
        <Link
          href={config.viewAllServicesHref}
          className={cn("text-sm font-semibold text-primary hover:underline", linkClassName)}
        >
          {viewAllLabel} →
        </Link>
      </div>
    </div>
  );
}
