import {
  getDefaultResourcesMenuLabels,
  getResourcesMenuFlatLinks,
  type ResourcesMenuLabels,
} from "engine";

const COMPANIES_COST_PATH = "/companies-cost";

export function getAccessResourcesMenuLabels(siteName: string): ResourcesMenuLabels {
  const base = getDefaultResourcesMenuLabels(siteName);
  return {
    ...base,
    costGuide: "Security costs",
    legal: "Legal & compliance",
    homeowners: "Homeowners & landlords",
  };
}

export function getAccessResourcesMenuFlatLinks(siteName: string) {
  const labels = getAccessResourcesMenuLabels(siteName);
  return getResourcesMenuFlatLinks(siteName)
    .map((link) =>
      link.href === "/cost"
        ? { ...link, href: COMPANIES_COST_PATH, label: labels.costGuide }
        : link
    )
    .map((link) => (link.href === "/legal" ? { ...link, label: labels.legal } : link))
    .map((link) =>
      link.href === "/homeowners" ? { ...link, label: labels.homeowners } : link
    );
}
