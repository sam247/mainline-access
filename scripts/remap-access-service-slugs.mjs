/**
 * Remap legacy relatedServices / relatedServiceSlugs and L2 URL paths to five-pillar slugs.
 * Does NOT rewrite programmatic topic `slug` fields.
 * Run from repo root: node scripts/remap-access-service-slugs.mjs
 */
import fs from "node:fs";
import path from "node:path";

const root = path.resolve("verticals/access");

const SLUG_MAP = {
  "commercial-cctv-installation": "commercial-cctv",
  "ip-camera-systems": "commercial-cctv",
  "perimeter-security-systems": "perimeter-security",
  "security-system-integration": null,
  "gate-access-control": "perimeter-security",
};

function remapList(slugs, primaryFirst) {
  const mapped = slugs
    .map((s) => (Object.prototype.hasOwnProperty.call(SLUG_MAP, s) ? SLUG_MAP[s] : s))
    .filter(Boolean);
  const deduped = [];
  for (const s of mapped) {
    if (!deduped.includes(s)) deduped.push(s);
  }
  if (primaryFirst) {
    return [primaryFirst, ...deduped.filter((s) => s !== primaryFirst)];
  }
  return deduped;
}

function processFile(relPath, options = {}) {
  const full = path.join(root, relPath);
  if (!fs.existsSync(full)) {
    console.warn("skip missing", relPath);
    return;
  }
  let text = fs.readFileSync(full, "utf8");
  const before = text;

  text = text.replace(
    /(relatedServices|relatedServiceSlugs):\s*\[([^\]]*)\]/g,
    (_fullMatch, key, inner) => {
      let primary = options.primaryFirst;
      if (options.fileKind === "data-cabling") primary = "data-cabling";
      const slugs = [...inner.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
      const next = remapList(slugs, primary);
      return `${key}: [${next.map((s) => `"${s}"`).join(", ")}]`;
    }
  );

  // Path / URL string replacements (longest first)
  const pathReplacements = [
    ["/services/commercial-cctv-installation", "/services/commercial-cctv"],
    ["/services/ip-camera-systems", "/services/commercial-cctv"],
    ["/services/perimeter-security-systems", "/services/perimeter-security"],
    ["/services/security-system-integration", "/security-upgrades"],
    ["/commercial-cctv-installation", "/commercial-cctv"],
    ["/ip-camera-systems", "/commercial-cctv"],
    ["/perimeter-security-systems", "/perimeter-security"],
    ["/security-system-integration", "/security-upgrades"],
  ];
  for (const [from, to] of pathReplacements) {
    text = text.split(from).join(to);
  }

  if (text !== before) {
    fs.writeFileSync(full, text);
    console.log("updated", relPath);
  } else {
    console.log("unchanged", relPath);
  }
}

const files = [
  { path: "data/cctvProblems.ts", primaryFirst: "commercial-cctv" },
  { path: "data/cctvGuides.ts", primaryFirst: "commercial-cctv" },
  { path: "data/accessControlGuides.ts", primaryFirst: "access-control-systems" },
  { path: "data/perimeterSecurityGuides.ts", primaryFirst: "perimeter-security" },
  { path: "data/dataCablingGuides.ts", fileKind: "data-cabling" },
  { path: "data/securityUpgradesGuides.ts", primaryFirst: "commercial-cctv" },
  { path: "data/cctvInstallationTopics.ts", primaryFirst: "commercial-cctv" },
  { path: "data/dataCablingTopics.ts", fileKind: "data-cabling" },
  { path: "data/accessControlTopics.ts", primaryFirst: "access-control-systems" },
  { path: "data/constructionSiteSecurityTopics.ts" },
  { path: "data/sectorSecurityTopics.ts" },
  { path: "data/industries.ts" },
  { path: "data/problemPages.ts" },
  { path: "data/problems.ts" },
  { path: "data/projects.ts" },
  { path: "data/commercialGuides.tsx" },
  { path: "data/l4StrikingDistance.ts" },
  { path: "lib/blogData.ts" },
  { path: "lib/companiesCostPage.ts" },
  { path: "components/pages/HubPageContent.tsx" },
];

for (const f of files) {
  processFile(f.path, f);
}

console.log("done");
