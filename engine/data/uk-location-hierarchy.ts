/**
 * Access territory region/county grouping (commercial coverage).
 * Groups: Greater London; Herts/Beds/Bucks/Oxon; Kent/Surrey/Berkshire/Essex M25 belts.
 * Used for copy, peer links, footer caps, and service-areas hubs. URLs remain /{serviceSlug}/{locationSlug}.
 */

export type UkLocationGrouping = {
  regionName: string;
  countyName: string;
  countySlug: string;
  isLondonBorough: boolean;
};

type CountyDef = {
  countyName: string;
  countySlug: string;
  locationIds: readonly string[];
};

type RegionDef = {
  regionName: string;
  counties: readonly CountyDef[];
};

const UK_REGIONS: readonly RegionDef[] = [
  {
    regionName: "London",
    counties: [
      {
        countyName: "Greater London",
        countySlug: "greater-london",
        locationIds: [
          "barking",
          "barnes",
          "barnet",
          "beckenham",
          "bexley",
          "bexleyheath",
          "bickley",
          "blackheath",
          "brent",
          "brentford",
          "bromley",
          "camden",
          "chelsea",
          "chislehurst",
          "chiswick",
          "croydon",
          "ealing",
          "enfield",
          "erith",
          "fulham",
          "greenwich",
          "hackney",
          "hammersmith",
          "haringey",
          "harrow",
          "havering",
          "hillingdon",
          "hounslow",
          "ilford",
          "isleworth",
          "islington",
          "kensington",
          "kingston",
          "lambeth",
          "lewisham",
          "london",
          "merton",
          "mottingham",
          "new-eltham",
          "newham",
          "orpington",
          "petts-wood",
          "putney",
          "redbridge",
          "richmond",
          "romford",
          "sidcup",
          "southwark",
          "surbiton",
          "sutton",
          "teddington",
          "tower-hamlets",
          "twickenham",
          "uxbridge",
          "waltham-forest",
          "wandsworth",
          "west-wickham",
          "wimbledon",
        ],
      },
    ],
  },
  {
    regionName: "Home Counties",
    counties: [
      {
        countyName: "Hertfordshire",
        countySlug: "hertfordshire",
        locationIds: [
          "berkhamsted",
          "bishops-stortford",
          "borehamwood",
          "bushey",
          "cheshunt",
          "elstree",
          "harpenden",
          "hatfield",
          "hemel-hempstead",
          "hertford",
          "hertfordshire",
          "hitchin",
          "hoddesdon",
          "kings-langley",
          "letchworth-garden-city",
          "potters-bar",
          "radlett",
          "rickmansworth",
          "royston",
          "st-albans",
          "stevenage",
          "tring",
          "ware",
          "watford",
          "welwyn-garden-city",
        ],
      },
      {
        countyName: "Bedfordshire",
        countySlug: "bedfordshire",
        locationIds: [
          "ampthill",
          "bedford",
          "bedfordshire",
          "biggleswade",
          "dunstable",
          "flitwick",
          "houghton-regis",
          "leighton-buzzard",
          "luton",
          "sandy",
        ],
      },
      {
        countyName: "Buckinghamshire",
        countySlug: "buckinghamshire",
        locationIds: [
          "amersham",
          "aylesbury",
          "beaconsfield",
          "bourne-end",
          "buckingham",
          "buckinghamshire",
          "chesham",
          "denham",
          "gerrards-cross",
          "high-wycombe",
          "marlow",
          "milton-keynes",
          "newport-pagnell",
          "princes-risborough",
          "wendover",
        ],
      },
      {
        countyName: "Oxfordshire",
        countySlug: "oxfordshire",
        locationIds: [
          "abingdon",
          "banbury",
          "bicester",
          "didcot",
          "henley-on-thames",
          "kidlington",
          "oxford",
          "oxfordshire",
          "thame",
          "witney",
        ],
      },
    ],
  },
  {
    regionName: "M25 Belt",
    counties: [
      {
        countyName: "Kent M25 Belt",
        countySlug: "kent-m25-belt",
        locationIds: [
          "dartford",
          "gravesend",
          "greenhithe",
          "sevenoaks",
          "swanley",
          "tonbridge",
        ],
      },
      {
        countyName: "Surrey M25 Belt",
        countySlug: "surrey-m25-belt",
        locationIds: [
          "banstead",
          "caterham",
          "chertsey",
          "cobham",
          "crawley",
          "egham",
          "epsom",
          "esher",
          "guildford",
          "leatherhead",
          "redhill",
          "reigate",
          "staines",
          "weybridge",
          "woking",
        ],
      },
      {
        countyName: "Berkshire M25 Belt",
        countySlug: "berkshire-m25-belt",
        locationIds: ["maidenhead", "slough", "windsor"],
      },
      {
        countyName: "Essex M25 Belt",
        countySlug: "essex-m25-belt",
        locationIds: [
          "basildon",
          "brentwood",
          "epping",
          "grays",
          "harlow",
          "loughton",
          "thurrock",
          "waltham-abbey",
        ],
      },
    ],
  },
] as const;

function buildLocationMeta(): Record<string, UkLocationGrouping> {
  const meta: Record<string, UkLocationGrouping> = {};
  for (const region of UK_REGIONS) {
    const isLondon = region.regionName === "London";
    for (const county of region.counties) {
      for (const id of county.locationIds) {
        meta[id] = {
          regionName: region.regionName,
          countyName: county.countyName,
          countySlug: county.countySlug,
          isLondonBorough: isLondon,
        };
      }
    }
  }
  return meta;
}

function buildCountyToIds(): Record<string, string[]> {
  const map: Record<string, string[]> = {};
  for (const region of UK_REGIONS) {
    for (const county of region.counties) {
      map[county.countySlug] = [...county.locationIds].sort((a, b) => a.localeCompare(b));
    }
  }
  return map;
}

const LOCATION_META = buildLocationMeta();
const COUNTY_TO_IDS = buildCountyToIds();

/** Priority order for footer: London and major commercial centres first; capped to 24 when consumed. */
export const FOOTER_LOCATION_LINK_PRIORITY: readonly string[] = [
  "london",
  "richmond",
  "kingston",
  "croydon",
  "bromley",
  "wandsworth",
  "ealing",
  "hammersmith",
  "watford",
  "st-albans",
  "hemel-hempstead",
  "luton",
  "bedford",
  "milton-keynes",
  "high-wycombe",
  "aylesbury",
  "oxford",
  "guildford",
  "woking",
  "slough",
  "maidenhead",
  "dartford",
  "sevenoaks",
  "basildon",
  "thurrock",
  "grays",
  "epping",
  "crawley",
  "reigate",
  "hounslow",
  "uxbridge",
  "enfield",
  "barnet",
  "romford",
] as const;

export const FOOTER_LOCATION_LINK_MAX = 24;

/** Max location links shown per county on service-areas hub (avoid flat walls). */
export const SERVICE_AREAS_COUNTY_LINK_CAP = 8;

export function getUkGroupingForLocationId(id: string): UkLocationGrouping | null {
  return LOCATION_META[id] ?? null;
}

export function getCountyPeerLocationIds(
  locationId: string,
  max: number,
  validIds: readonly string[]
): string[] {
  const grouping = LOCATION_META[locationId];
  if (!grouping || max <= 0) return [];
  const set = new Set(validIds);
  const peers = (COUNTY_TO_IDS[grouping.countySlug] ?? [])
    .filter((id) => id !== locationId && set.has(id))
    .sort((a, b) => a.localeCompare(b));
  return peers.slice(0, max);
}

export type FooterAreaGroup = {
  regionLabel: string;
  links: { id: string; name: string }[];
};

export function getFooterAreaGroups(
  idToName: Record<string, string>,
  maxLinks: number = FOOTER_LOCATION_LINK_MAX
): FooterAreaGroup[] {
  const picked: { id: string; name: string; region: string }[] = [];
  for (const id of FOOTER_LOCATION_LINK_PRIORITY) {
    if (picked.length >= maxLinks) break;
    const name = idToName[id];
    if (!name) continue;
    const g = LOCATION_META[id];
    if (!g) continue;
    picked.push({ id, name, region: g.regionName });
  }

  const byRegion = new Map<string, { id: string; name: string }[]>();
  for (const row of picked) {
    const list = byRegion.get(row.region) ?? [];
    list.push({ id: row.id, name: row.name });
    byRegion.set(row.region, list);
  }

  const regionOrder = [
    "London",
    "Home Counties",
    "M25 Belt",
  ];

  return regionOrder
    .filter((r) => byRegion.has(r))
    .map((regionLabel) => ({
      regionLabel,
      links: byRegion.get(regionLabel) ?? [],
    }));
}

export type ServiceAreasHubCounty = {
  countyName: string;
  countySlug: string;
  locationIds: string[];
};

export type ServiceAreasHubRegion = {
  regionName: string;
  counties: ServiceAreasHubCounty[];
};

export function getServiceAreasHubSections(): ServiceAreasHubRegion[] {
  return buildServiceAreasSections(SERVICE_AREAS_COUNTY_LINK_CAP);
}

/** Full location lists for national coverage directory (no per-county cap). */
export function getServiceAreasDirectorySections(): ServiceAreasHubRegion[] {
  return buildServiceAreasSections(Number.POSITIVE_INFINITY);
}

function buildServiceAreasSections(countyCap: number): ServiceAreasHubRegion[] {
  return UK_REGIONS.map((region) => ({
    regionName: region.regionName,
    counties: region.counties.map((c) => ({
      countyName: c.countyName,
      countySlug: c.countySlug,
      locationIds:
        Number.isFinite(countyCap) && countyCap > 0
          ? [...c.locationIds].slice(0, countyCap)
          : [...c.locationIds],
    })),
  }));
}

export function regionSlugFromName(regionName: string): string {
  return regionName
    .toLowerCase()
    .replace(/\s+and\s+/g, "-and-")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Link row for CoverageDirectory (service hub “Areas we cover”, guides, etc.). */
export type CoverageDirectoryLink = {
  href: string;
  /** Full phrase for accessibility / schema (e.g. “Section 278 in Croydon”). */
  label: string;
  locationId?: string;
  /** Town or city name shown in expanded panels (e.g. “Croydon”). */
  locationName?: string;
};

/** Display name for expanded coverage lists (location only, not service + location). */
export function getCoverageLinkLocationName(link: CoverageDirectoryLink): string {
  if (link.locationName) return link.locationName;
  const inSuffix = link.label.match(/\s+in\s+(.+)$/i);
  if (inSuffix) return inSuffix[1];
  const dashSuffix = link.label.match(/\s+[—–-]\s+(.+)$/);
  if (dashSuffix) return dashSuffix[1];
  return link.label;
}

export type CoverageDirectoryCountyGroup = {
  countyName: string;
  countySlug: string;
  links: CoverageDirectoryLink[];
};

export type CoverageDirectoryRegionGroup = {
  regionName: string;
  counties: CoverageDirectoryCountyGroup[];
};

function locationIdFromCoverageHref(href: string): string | null {
  const trimmed = href.replace(/\/+$/, "");
  const segment = trimmed.split("/").filter(Boolean).pop();
  return segment ?? null;
}

/** Groups coverage links by UK region and county (curated hierarchy order). */
export function groupCoverageDirectoryLinks(
  links: readonly CoverageDirectoryLink[]
): CoverageDirectoryRegionGroup[] {
  const byRegionCounty = new Map<string, Map<string, CoverageDirectoryLink[]>>();
  const unmapped: CoverageDirectoryLink[] = [];

  for (const link of links) {
    const id = link.locationId ?? locationIdFromCoverageHref(link.href);
    const grouping = id ? getUkGroupingForLocationId(id) : null;
    if (!grouping) {
      unmapped.push(link);
      continue;
    }
    let countyMap = byRegionCounty.get(grouping.regionName);
    if (!countyMap) {
      countyMap = new Map();
      byRegionCounty.set(grouping.regionName, countyMap);
    }
    const list = countyMap.get(grouping.countySlug) ?? [];
    list.push(link);
    countyMap.set(grouping.countySlug, list);
  }

  const result: CoverageDirectoryRegionGroup[] = [];
  for (const region of UK_REGIONS) {
    const countyMap = byRegionCounty.get(region.regionName);
    if (!countyMap) continue;
    const counties: CoverageDirectoryCountyGroup[] = [];
    for (const county of region.counties) {
      const list = countyMap.get(county.countySlug);
      if (!list?.length) continue;
      counties.push({
        countyName: county.countyName,
        countySlug: county.countySlug,
        links: [...list].sort((a, b) => a.label.localeCompare(b.label)),
      });
    }
    if (counties.length > 0) {
      result.push({ regionName: region.regionName, counties });
    }
  }

  if (unmapped.length > 0) {
    result.push({
      regionName: "Other areas",
      counties: [
        {
          countyName: "Coverage",
          countySlug: "other",
          links: [...unmapped].sort((a, b) => a.label.localeCompare(b.label)),
        },
      ],
    });
  }

  return result;
}
