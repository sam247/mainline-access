/**
 * Retired L2 service slugs → canonical destination path (no trailing slash).
 * Location-bearing redirects append `/{locationSlug}` except Integration → upgrades.
 */

export const RETIRED_SERVICE_SLUGS = [
  "commercial-cctv-installation",
  "ip-camera-systems",
  "perimeter-security-systems",
  "security-system-integration",
] as const;

export type RetiredServiceSlug = (typeof RETIRED_SERVICE_SLUGS)[number];

/** Hub destination for each retired slug (without location). */
export const RETIRED_SERVICE_HUB_DESTINATION: Record<RetiredServiceSlug, string> = {
  "commercial-cctv-installation": "/commercial-cctv",
  "ip-camera-systems": "/commercial-cctv",
  "perimeter-security-systems": "/perimeter-security",
  "security-system-integration": "/security-upgrades",
};

export function isRetiredServiceSlug(slug: string): slug is RetiredServiceSlug {
  return (RETIRED_SERVICE_SLUGS as readonly string[]).includes(slug);
}

/**
 * Resolve a single-hop 301 destination for a retired service hub or L4 URL.
 * Integration never keeps a location segment.
 */
export function resolveRetiredServiceRedirect(
  serviceSlug: string,
  locationSlug?: string
): string | null {
  if (!isRetiredServiceSlug(serviceSlug)) return null;
  const hub = RETIRED_SERVICE_HUB_DESTINATION[serviceSlug];
  if (serviceSlug === "security-system-integration") return hub;
  if (locationSlug) return `${hub}/${locationSlug}`;
  return hub;
}

/** Legacy relatedServices / relatedServiceSlugs → current pillar slug (or drop). */
export const LEGACY_SERVICE_SLUG_MAP: Record<string, string | null> = {
  "commercial-cctv-installation": "commercial-cctv",
  "ip-camera-systems": "commercial-cctv",
  "perimeter-security-systems": "perimeter-security",
  "security-system-integration": null,
  "gate-access-control": "perimeter-security",
};

export function remapRelatedServiceSlugs(
  slugs: string[],
  options?: { primaryFirst?: string }
): string[] {
  const mapped = slugs
    .map((slug) => {
      if (slug in LEGACY_SERVICE_SLUG_MAP) return LEGACY_SERVICE_SLUG_MAP[slug];
      return slug;
    })
    .filter((slug): slug is string => Boolean(slug));

  const deduped: string[] = [];
  for (const slug of mapped) {
    if (!deduped.includes(slug)) deduped.push(slug);
  }

  const primary = options?.primaryFirst;
  if (primary) {
    const without = deduped.filter((s) => s !== primary);
    return [primary, ...without];
  }
  return deduped;
}
