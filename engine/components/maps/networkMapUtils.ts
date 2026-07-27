import type { NetworkMapGeoJson, NetworkMapPin } from "./networkMapTypes";

export function pinsToGeoJson(pins: NetworkMapPin[]): NetworkMapGeoJson {
  return {
    type: "FeatureCollection",
    features: pins.map((pin) => ({
      type: "Feature",
      id: pin.id,
      geometry: {
        type: "Point",
        coordinates: [pin.lng, pin.lat],
      },
      properties: {
        id: pin.id,
        title: pin.title,
        subtitle: pin.subtitle ?? "",
        description: pin.description ?? "",
        href: pin.href,
        region: pin.region ?? "",
        status: pin.status ?? "",
        ...pin.properties,
      },
    })),
  };
}

export function uniqueRegionsFromPins(pins: NetworkMapPin[]): string[] {
  return Array.from(
    new Set(pins.map((pin) => pin.region).filter(Boolean) as string[]),
  ).sort((a, b) => a.localeCompare(b));
}

export function filterPinsByRegion(
  pins: NetworkMapPin[],
  region: string | null | undefined,
): NetworkMapPin[] {
  if (!region || region === "all") return pins;
  return pins.filter((pin) => pin.region === region);
}

/** Deterministic micro-jitter so co-located pins are still clusterable but not identical. */
export function jitterCoordinate(
  value: number,
  seed: string,
  axis: "lat" | "lng",
  magnitude = 0.08,
): number {
  let hash = 0;
  const key = `${seed}:${axis}`;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) | 0;
  }
  const unit = ((hash % 1000) / 1000) * 2 - 1;
  return value + unit * magnitude;
}
