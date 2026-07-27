import type { Location } from "../types";
import type { ServiceAreasHubRegion } from "./uk-location-hierarchy";
import { regionSlugFromName } from "./uk-location-hierarchy";

export type ServiceAreasDirectoryRegion = {
  slug: string;
  regionName: string;
  locationCount: number;
  counties: {
    countyName: string;
    countySlug: string;
    locations: Location[];
  }[];
};

function buildDirectoryRegions(
  sections: readonly ServiceAreasHubRegion[],
  byId: Map<string, Location>
): ServiceAreasDirectoryRegion[] {
  return sections
    .map((region) => {
      const counties = region.counties
        .map((county) => {
          const locations = county.locationIds
            .map((id) => byId.get(id))
            .filter((l): l is Location => l != null)
            .sort((a, b) => a.name.localeCompare(b.name));
          if (locations.length === 0) return null;
          return {
            countyName: county.countyName,
            countySlug: county.countySlug,
            locations,
          };
        })
        .filter((c): c is NonNullable<typeof c> => c != null);

      if (counties.length === 0) return null;

      const locationCount = counties.reduce((sum, c) => sum + c.locations.length, 0);

      return {
        slug: regionSlugFromName(region.regionName),
        regionName: region.regionName,
        locationCount,
        counties,
      };
    })
    .filter((r): r is ServiceAreasDirectoryRegion => r != null);
}

export function buildServiceAreasDirectoryRegions(
  sections: readonly ServiceAreasHubRegion[],
  locations: readonly Location[]
): ServiceAreasDirectoryRegion[] {
  const byId = new Map(locations.map((l) => [l.id, l]));
  return buildDirectoryRegions(sections, byId);
}
