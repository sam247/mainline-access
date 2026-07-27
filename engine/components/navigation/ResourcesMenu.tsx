"use client";

import { cn } from "../../utils/cn";
import { NavDropdownLink } from "./NavDropdownLink";
import type { ResourcesMenuLabels } from "./resources-menu-utils";

export {
  getDefaultResourcesMenuLabels,
  getResourcesMenuFlatLinks,
  insertResourcesLinksAfterHref,
} from "./resources-menu-utils";
export type { ResourcesMenuLabels, ResourcesMenuFlatLink } from "./resources-menu-utils";


const DEFAULT_LABELS: ResourcesMenuLabels = {
  guides: "Guides",
  faq: "FAQ",
  costGuide: "Cost Guide",
  allServices: "All Services",
  insurance: "Insurance",
  legal: "Legal",
  homeowners: "Homeowners",
};

export interface ResourcesMenuProps {
  labels?: Partial<ResourcesMenuLabels>;
  className?: string;
  /** Use with vertical NavigationMenuLink asChild */
  linkClassName?: string;
  /** Optional section (e.g. Access industries) inserted between Services and Information */
  industriesLinks?: { href: string; label: string }[];
  /** When false, hides the FAQ row (e.g. Groundworks redirects /faq to /guides). Default true. */
  showFaq?: boolean;
  /** When false, hides the Insurance row. Default true. */
  showInsurance?: boolean;
  /**
   * Override the cost guide href (default `/cost`).
   * Groundworks should pass the canonical calculator URL so redirects are not crawled as destinations.
   */
  costHref?: string;
}

const LINK_HREFS = {
  guides: "/guides",
  faq: "/faq",
  cost: "/cost",
  services: "/services",
  insurance: "/insurance",
  legal: "/legal",
  homeowners: "/homeowners",
} as const;

/**
 * Fixed Resources dropdown body: GUIDES (3) + SERVICES (1) + optional INDUSTRIES + INFORMATION (3).
 * Same structure for every vertical; only labels vary.
 */
export function ResourcesMenu({
  labels: labelsPartial,
  className,
  linkClassName,
  industriesLinks,
  showFaq = true,
  showInsurance = true,
  costHref = LINK_HREFS.cost,
}: ResourcesMenuProps) {
  const labels = { ...DEFAULT_LABELS, ...labelsPartial };
  const linkCn = cn("px-2 py-2", linkClassName);
  const sectionTitleCn = "mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground";

  return (
    <div className={cn("w-[400px] p-4", className)}>
      <div className="mb-3">
        <p className={sectionTitleCn}>Guides</p>
        <ul className="space-y-1">
          <li>
            <NavDropdownLink href={LINK_HREFS.guides} className={linkCn}>
              {labels.guides}
            </NavDropdownLink>
          </li>
          {showFaq ? (
            <li>
              <NavDropdownLink href={LINK_HREFS.faq} className={linkCn}>
                {labels.faq}
              </NavDropdownLink>
            </li>
          ) : null}
          <li>
            <NavDropdownLink href={costHref} className={linkCn}>
              {labels.costGuide}
            </NavDropdownLink>
          </li>
        </ul>
      </div>
      <div className="mb-3 border-t border-border pt-3">
        <p className={sectionTitleCn}>Services</p>
        <ul className="space-y-1">
          <li>
            <NavDropdownLink href={LINK_HREFS.services} className={linkCn}>
              {labels.allServices}
            </NavDropdownLink>
          </li>
        </ul>
      </div>
      {industriesLinks && industriesLinks.length > 0 && (
        <div className="mb-3 border-t border-border pt-3">
          <p className={sectionTitleCn}>Industries</p>
          <ul className="space-y-1">
            {industriesLinks.map((item) => (
              <li key={item.href}>
                <NavDropdownLink href={item.href} className={linkCn}>
                  {item.label}
                </NavDropdownLink>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="border-t border-border pt-3">
        <p className={sectionTitleCn}>Information</p>
        <ul className="space-y-1">
          {showInsurance ? (
            <li>
              <NavDropdownLink href={LINK_HREFS.insurance} className={linkCn}>
                {labels.insurance}
              </NavDropdownLink>
            </li>
          ) : null}
          <li>
            <NavDropdownLink href={LINK_HREFS.homeowners} className={linkCn}>
              {labels.homeowners}
            </NavDropdownLink>
          </li>
          <li>
            <NavDropdownLink href={LINK_HREFS.legal} className={linkCn}>
              {labels.legal}
            </NavDropdownLink>
          </li>
        </ul>
      </div>
    </div>
  );
}
