/**
 * Canonical URLs for Mainline Group operating divisions (cross-vertical entity layer).
 * Exception to the usual “no vertical URLs in engine” rule — see AGENTS.md (engine/data).
 *
 * Promotional UI (footers, About cards) must use getMainlineGroupFooterLinks / getMainlineGroupAboutPromotion.
 * Entity schema (sameAs) uses mainlineGroupLinksForSite (all divisions).
 */

export type MainlineDivisionTier = "active" | "maintenance";

export type MainlineDivisionId = "surveys" | "access" | "groundworks";

export type MainlineVerticalId = MainlineDivisionId;

export type MainlineGroupDivision = {
  id: MainlineDivisionId;
  name: string;
  baseUrl: string;
  tier: MainlineDivisionTier;
};

export const MAINLINE_GROUP_DIVISIONS: readonly MainlineGroupDivision[] = [
  {
    id: "surveys",
    name: "Mainline Surveys",
    baseUrl: "https://mainlinesurveys.co.uk",
    tier: "active",
  },
  {
    id: "access",
    name: "Mainline Access",
    baseUrl: "https://mainlineaccess.co.uk",
    tier: "maintenance",
  },
  {
    id: "groundworks",
    name: "Mainline Groundworks",
    baseUrl: "https://mainlinegroundworks.co.uk",
    tier: "active",
  },
] as const;

export type MainlineGroupLinkItem = {
  name: string;
  href: string;
  isCurrent: boolean;
};

const FOOTER_ORDER_BY_VERTICAL: Record<MainlineVerticalId, MainlineDivisionId[]> = {
  groundworks: ["groundworks", "surveys"],
  surveys: ["surveys", "groundworks"],
  access: ["access", "groundworks", "surveys"],
};

const ACTIVE_OPERATING_COPY =
  "Mainline Groundworks and Mainline Surveys operate as the group's primary delivery businesses — combining site delivery with surveying and site investigation for developers, principal contractors and commercial projects.";

const ABOUT_CARD_DESCRIPTION: Partial<Record<string, string>> = {
  "Mainline Groundworks":
    "Commercial groundworks, piling, excavation, foundations and enabling works for developers and principal contractors.",
  "Mainline Surveys":
    "Topographical, measured building, utility and drone surveys for planning, design and construction.",
};

function normalizeSiteBaseUrl(url: string): string {
  return url.replace(/\/$/, "").toLowerCase();
}

function divisionById(id: MainlineDivisionId): MainlineGroupDivision | undefined {
  return MAINLINE_GROUP_DIVISIONS.find((d) => d.id === id);
}

/** All division homepages — for JSON-LD sameAs and entity graph only. */
export function mainlineGroupLinksForSite(siteBaseUrl: string): MainlineGroupLinkItem[] {
  const norm = normalizeSiteBaseUrl(siteBaseUrl);
  return MAINLINE_GROUP_DIVISIONS.map((d) => ({
    name: d.name,
    href: d.baseUrl,
    isCurrent: normalizeSiteBaseUrl(d.baseUrl) === norm,
  }));
}

/** Resolve a division homepage URL (no trailing slash). */
export function getMainlineDivisionBaseUrl(divisionId: MainlineDivisionId): string {
  const d = divisionById(divisionId);
  return (d?.baseUrl ?? "").replace(/\/$/, "");
}

function linkItem(
  divisionId: MainlineDivisionId,
  currentVerticalId: MainlineVerticalId
): MainlineGroupLinkItem | null {
  const d = divisionById(divisionId);
  if (!d) return null;
  return {
    name: d.name,
    href: d.baseUrl,
    isCurrent: divisionId === currentVerticalId,
  };
}

/**
 * Footer division links per brand refocus rules.
 * Active sites: Groundworks + Surveys only. Maintenance: current + GW + Surveys.
 */
export function getMainlineGroupFooterLinks(verticalId: MainlineVerticalId): MainlineGroupLinkItem[] {
  const order = FOOTER_ORDER_BY_VERTICAL[verticalId];
  return order
    .map((id) => linkItem(id, verticalId))
    .filter((item): item is MainlineGroupLinkItem => item != null);
}

export function getMainlineGroupFooterSectionLabel(verticalId: MainlineVerticalId): string {
  const tier = divisionById(verticalId)?.tier;
  if (tier === "active") return "Mainline delivery businesses";
  return "Related businesses";
}

export type MainlineGroupAboutPromotion = {
  sectionTitle: string;
  sectionIntro: string;
  links: MainlineGroupLinkItem[];
  cardDescriptions: Record<string, string>;
};

/**
 * About-page group promotion. Null for maintenance verticals (Access).
 */
export function getMainlineGroupAboutPromotion(
  verticalId: MainlineVerticalId
): MainlineGroupAboutPromotion | null {
  const tier = divisionById(verticalId)?.tier;
  if (tier === "maintenance") return null;

  const links = getMainlineGroupFooterLinks(verticalId).filter((item) => !item.isCurrent);

  if (tier === "active") {
    return {
      sectionTitle: "Mainline delivery businesses",
      sectionIntro: ACTIVE_OPERATING_COPY,
      links,
      cardDescriptions: {
        "Mainline Groundworks": ABOUT_CARD_DESCRIPTION["Mainline Groundworks"]!,
        "Mainline Surveys": ABOUT_CARD_DESCRIPTION["Mainline Surveys"]!,
      },
    };
  }

  return {
    sectionTitle: "Related Mainline businesses",
    sectionIntro:
      "For groundworks delivery or surveying and site investigation on your project, our primary delivery businesses are Mainline Groundworks and Mainline Surveys.",
    links,
    cardDescriptions: {
      "Mainline Groundworks": ABOUT_CARD_DESCRIPTION["Mainline Groundworks"]!,
      "Mainline Surveys": ABOUT_CARD_DESCRIPTION["Mainline Surveys"]!,
    },
  };
}
