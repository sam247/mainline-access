#!/usr/bin/env node
/**
 * Access territory validation — fails build if location/hierarchy/neighbour/project refs drift.
 * Usage: node scripts/validate-access-territory.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

function fail(msg) {
  console.error(`validate-access-territory: ${msg}`);
  process.exitCode = 1;
}

function extractLocationIds(source) {
  const ids = [];
  const re = /id:\s*"([^"]+)"/g;
  let m;
  while ((m = re.exec(source))) ids.push(m[1]);
  return ids;
}

function extractQuotedArraysAfter(source, marker) {
  const idx = source.indexOf(marker);
  if (idx < 0) return [];
  const slice = source.slice(idx, idx + 8000);
  const ids = [];
  const re = /"([a-z0-9-]+)"/g;
  let m;
  while ((m = re.exec(slice))) {
    if (m[1] === "as" || m[1].length < 2) continue;
    ids.push(m[1]);
    if (ids.length > 500) break;
  }
  return ids;
}

const locationsPath = path.join(root, "engine/data/locations.ts");
const hierarchyPath = path.join(root, "engine/data/uk-location-hierarchy.ts");
const neighboursPath = path.join(root, "engine/data/location-neighbours.ts");
const keyLocationsPath = path.join(root, "engine/data/key-location-ids.ts");
const projectsPath = path.join(root, "verticals/access/data/projects.ts");
const companiesCostPath = path.join(root, "verticals/access/lib/companiesCostPage.ts");
const cctvInstallPath = path.join(root, "verticals/access/app/cctv-installation/page.tsx");

const locationsSrc = fs.readFileSync(locationsPath, "utf8");
const hierarchySrc = fs.readFileSync(hierarchyPath, "utf8");
const neighboursSrc = fs.readFileSync(neighboursPath, "utf8");
const keyLocationsSrc = fs.readFileSync(keyLocationsPath, "utf8");
const projectsSrc = fs.readFileSync(projectsPath, "utf8");
const companiesCostSrc = fs.readFileSync(companiesCostPath, "utf8");
const cctvInstallSrc = fs.readFileSync(cctvInstallPath, "utf8");

const locationIds = extractLocationIds(locationsSrc);
const locationSet = new Set(locationIds);

if (locationIds.length === 0) fail("no location ids found in locations.ts");
if (locationIds.length !== locationSet.size) {
  const seen = new Set();
  for (const id of locationIds) {
    if (seen.has(id)) fail(`duplicate location id: ${id}`);
    seen.add(id);
  }
}

// Hierarchy: collect locationIds arrays under UK_REGIONS
const hierarchyIds = [];
const hierarchyIdToGroups = new Map();
const countyBlocks = [...hierarchySrc.matchAll(/countyName:\s*"([^"]+)"[\s\S]*?locationIds:\s*\[([\s\S]*?)\]/g)];
for (const block of countyBlocks) {
  const group = block[1];
  const ids = [...block[2].matchAll(/"([a-z0-9-]+)"/g)].map((m) => m[1]);
  for (const id of ids) {
    hierarchyIds.push(id);
    const groups = hierarchyIdToGroups.get(id) ?? [];
    groups.push(group);
    hierarchyIdToGroups.set(id, groups);
  }
}

for (const id of locationSet) {
  if (!hierarchyIdToGroups.has(id)) fail(`location missing from hierarchy: ${id}`);
}
for (const [id, groups] of hierarchyIdToGroups) {
  if (groups.length > 1) fail(`location in multiple hierarchy groups: ${id} → ${groups.join(", ")}`);
  if (!locationSet.has(id)) fail(`hierarchy references missing location: ${id}`);
}

// Neighbours
const neighbourKeys = [...neighboursSrc.matchAll(/^\s*(?:\"([a-z0-9-]+)\"|([a-z0-9-]+)):\s*\[/gm)].map(
  (m) => m[1] || m[2]
);
for (const key of neighbourKeys) {
  if (key === "as" || key === "const") continue;
  if (!locationSet.has(key)) fail(`neighbour map key missing from locations: ${key}`);
}
const neighbourValues = [...neighboursSrc.matchAll(/\[[^\]]*\]/g)]
  .slice(0, 200)
  .flatMap((chunk) => [...chunk[0].matchAll(/"([a-z0-9-]+)"/g)].map((m) => m[1]));
for (const id of neighbourValues) {
  if (!locationSet.has(id)) fail(`neighbour reference missing from locations: ${id}`);
}

// Key featured location pool
for (const id of [...keyLocationsSrc.matchAll(/"([a-z0-9-]+)"/g)].map((m) => m[1])) {
  if (id === "as" || id.length < 3) continue;
  if (!locationSet.has(id)) fail(`KEY_SERVICE_DETAIL_LOCATION_IDS missing location: ${id}`);
}

// Preferred location lists
for (const id of [...companiesCostSrc.matchAll(/PREFERRED_LOCATION_IDS\s*=\s*\[([\s\S]*?)\]/g)]
  .flatMap((m) => [...m[1].matchAll(/"([a-z0-9-]+)"/g)].map((x) => x[1]))) {
  if (!locationSet.has(id)) fail(`companiesCost preferred location missing: ${id}`);
}
for (const id of [...cctvInstallSrc.matchAll(/preferredLocations\s*=\s*\[([\s\S]*?)\]/g)]
  .flatMap((m) => [...m[1].matchAll(/"([a-z0-9-]+)"/g)].map((x) => x[1]))) {
  if (!locationSet.has(id)) fail(`cctv-installation preferred location missing: ${id}`);
}

// Project remaps in access projects.ts
const projectRemap = [...projectsSrc.matchAll(/"project-access-\d+":\s*"([a-z0-9-]+)"/g)].map((m) => m[1]);
for (const id of projectRemap) {
  if (!locationSet.has(id)) fail(`project remap location missing: ${id}`);
}

// Banned M25 county landing pages
for (const banned of ["kent", "surrey", "berkshire", "essex"]) {
  if (locationSet.has(banned)) fail(`banned county landing page present: ${banned}`);
}

// Required county landings
for (const required of ["london", "hertfordshire", "bedfordshire", "buckinghamshire", "oxfordshire"]) {
  if (!locationSet.has(required)) fail(`required county landing missing: ${required}`);
}

if (process.exitCode) {
  console.error("validate-access-territory: FAILED");
  process.exit(process.exitCode);
}

console.log(
  `validate-access-territory: OK (${locationSet.size} locations, ${hierarchyIdToGroups.size} hierarchy ids)`
);
