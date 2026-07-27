/**
 * Validates Access five-pillar service slugs do not collide with L5 topic route slugs,
 * and that relatedServices / relatedServiceSlugs only reference live pillars.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const accessRoot = path.join(root, "verticals/access");

const EXPECTED = [
  "access-control-systems",
  "commercial-cctv",
  "data-cabling",
  "perimeter-security",
  "door-entry-intercoms",
];

function extractServicesFromDataTs() {
  const text = fs.readFileSync(path.join(accessRoot, "lib/data.ts"), "utf8");
  const match = text.match(/export const services = \[([\s\S]*?)\n\];/);
  if (!match) throw new Error("Could not find services array in lib/data.ts");
  return [...match[1].matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
}

function extractTopicLocationSlugs() {
  const text = fs.readFileSync(path.join(accessRoot, "lib/topicLocationConfig.ts"), "utf8");
  const match = text.match(/export const TOPIC_LOCATION_SLUGS = \[([\s\S]*?)\] as const/);
  if (!match) throw new Error("Could not find TOPIC_LOCATION_SLUGS");
  return [...match[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
}

function collectRelatedServiceRefs() {
  const allowFiles = new Set([
    "cctvProblems.ts",
    "cctvGuides.ts",
    "accessControlGuides.ts",
    "perimeterSecurityGuides.ts",
    "dataCablingGuides.ts",
    "securityUpgradesGuides.ts",
    "doorEntryGuides.ts",
    "cctvInstallationTopics.ts",
    "dataCablingTopics.ts",
    "accessControlTopics.ts",
    "constructionSiteSecurityTopics.ts",
    "sectorSecurityTopics.ts",
    "industries.ts",
    "problemPages.ts",
    "problems.ts",
  ]);
  const dataDir = path.join(accessRoot, "data");
  const files = fs.readdirSync(dataDir).filter((f) => allowFiles.has(f));
  const refs = [];
  for (const file of files) {
    const text = fs.readFileSync(path.join(dataDir, file), "utf8");
    for (const m of text.matchAll(/(relatedServices|relatedServiceSlugs):\s*\[([^\]]*)\]/g)) {
      const slugs = [...m[2].matchAll(/"([^"]+)"/g)].map((x) => x[1]);
      refs.push({ file, slugs });
    }
  }
  return refs;
}

const serviceSlugs = extractServicesFromDataTs();
const topicSlugs = extractTopicLocationSlugs();
const errors = [];

if (JSON.stringify([...serviceSlugs].sort()) !== JSON.stringify([...EXPECTED].sort())) {
  errors.push(`services mismatch.\n  got: ${serviceSlugs.join(", ")}\n  expected: ${EXPECTED.join(", ")}`);
}

const overlap = serviceSlugs.filter((s) => topicSlugs.includes(s));
if (overlap.length) {
  errors.push(`Service/L5 slug collision: ${overlap.join(", ")}`);
}

const allowed = new Set(serviceSlugs);
for (const { file, slugs } of collectRelatedServiceRefs()) {
  for (const slug of slugs) {
    if (!allowed.has(slug)) {
      errors.push(`${file}: unknown related service slug "${slug}"`);
    }
  }
}

for (const slug of serviceSlugs) {
  const img = path.join(accessRoot, "public/images/services", `${slug}.jpg`);
  if (!fs.existsSync(img)) errors.push(`Missing service hero image: public/images/services/${slug}.jpg`);
}

if (errors.length) {
  console.error("validate-access-service-slugs failed:\n" + errors.map((e) => ` - ${e}`).join("\n"));
  process.exit(1);
}

console.log(
  `OK: ${serviceSlugs.length} pillars, ${topicSlugs.length} L5 route slugs, no collisions, related refs valid.`
);
