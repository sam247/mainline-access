import type { Location, Service } from "engine";
import { clampMetaTitle, getVariantIndex, maybeAddNearMeMetaTitle } from "engine";
import { services } from "@/lib/data";
import { getL4StrikingDistanceTarget } from "@/data/l4StrikingDistance";

const VERTICAL_LABEL = "Access Control Specialists";

type AccessServiceSlug = (typeof services)[number]["slug"];

const ACCESS_L4_TITLE_TEMPLATES: Record<AccessServiceSlug, [string, string]> = {
  "access-control-systems": [
    `Access Control Systems {location} - Secure Entry & Clear Quotes`,
    `Access Control Systems {location} - Reliable Security & Fast Surveys`,
  ],
  "commercial-cctv": [
    `Commercial CCTV Systems {location} - Reliable Coverage & Fast Surveys`,
    `Commercial CCTV Systems {location} - Clear Imaging & Trusted Installers`,
  ],
  "data-cabling": [
    `Data Cabling {location} - Structured Networks & Clear Quotes`,
    `Data Cabling {location} - Certified Installs & Fast Surveys`,
  ],
  "perimeter-security": [
    `Perimeter Security {location} - Stronger Protection & Clear Quotes`,
    `Perimeter Security {location} - Reliable Detection & Fast Surveys`,
  ],
  "door-entry-intercoms": [
    `Door Entry & Intercom Systems {location} - Clear Quotes & Fast Surveys`,
    `Door Entry Systems {location} - Visitor Panels & Trusted Installers`,
  ],
};

function applyLocation(template: string, locationName: string): string {
  return template.replace(/\{location\}/g, locationName);
}

export function pickAccessL4MetaTitle(service: Service, location: Location): string {
  const strikingDistanceTarget = getL4StrikingDistanceTarget(service.slug, location.id);
  if (strikingDistanceTarget?.metaTitleOverride) {
    return clampMetaTitle(maybeAddNearMeMetaTitle(strikingDistanceTarget.metaTitleOverride));
  }
  const locName = location.name;
  const pair = ACCESS_L4_TITLE_TEMPLATES[service.slug as AccessServiceSlug];
  if (!pair) {
    const base = `${service.titleSingular ?? service.title} ${locName} - Reliable Security & ${VERTICAL_LABEL}`;
    return clampMetaTitle(maybeAddNearMeMetaTitle(base));
  }
  const idx = getVariantIndex(`l4-meta-title:${service.slug}:${location.id}`, 2);
  const raw = applyLocation(pair[idx], locName);
  return clampMetaTitle(maybeAddNearMeMetaTitle(raw));
}
