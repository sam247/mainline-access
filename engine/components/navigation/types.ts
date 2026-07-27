/** Optional emphasis for high-intent commercial rows (subtle weight + ordering). */
export type NavLinkCommercialTier = "primary" | "default";

export interface NavServiceLink {
  href: string;
  label: string;
  description?: string;
  commercialTier?: NavLinkCommercialTier;
  /** Small muted tag (e.g. Commercial, Infrastructure) — keep short. */
  microLabel?: string;
}

export interface NavGroup {
  title: string;
  links: NavServiceLink[];
}

/** Informational / planning links shown below commercial columns (optional). */
export interface NavigationPlanningSection {
  title: string;
  links: NavServiceLink[];
}

export interface ServicesCredibilityPanelItem {
  title: string;
  description: string;
}

export interface ServicesCredibilityPanelConfig {
  eyebrow: string;
  items: ServicesCredibilityPanelItem[];
  ctaLabel: string;
  ctaHref: string;
}

export interface NavigationConfig {
  serviceGroups: NavGroup[];
  /** Guides, costs and diagnosis content — rendered below commercial service columns when set. */
  planningSection?: NavigationPlanningSection;
  /** Optional mega menu density tuning. Default: "default". */
  megaMenuVariant?: "default" | "tight";
  /** Optional ordering: move `commercialTier: "primary"` links to the top of each group. Default: true. */
  sortCommercialFirst?: boolean;
  /** Optional lightweight footer CTA links rendered under the service columns. */
  footerCtas?: NavServiceLink[];
  servicesCredibilityPanel?: ServicesCredibilityPanelConfig;
  viewAllServicesHref: string;
  /** Default: "View All Services" */
  viewAllServicesLabel?: string;
  featuredLinks?: NavServiceLink[];
}
