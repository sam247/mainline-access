import type { InfoPageData } from "engine";

/** Seed guides for the Door Entry & Intercom Systems pillar. */
export const doorEntryGuidesPages: InfoPageData[] = [
  {
    slug: "video-door-entry-systems",
    title: "Video Door Entry Systems",
    metaDescription:
      "Video door entry and intercom systems for commercial premises. Panel types, visitor calling and hand-off to access control.",
    intro:
      "Video door entry systems let reception or occupants see and speak to visitors before granting entry. They own external communication with the visitor; credential authentication after the door decision belongs to access control.",
    signs: [
      "Reception or multi-tenant buildings needing visual verification",
      "Audio-only panels that no longer meet risk or accessibility needs",
      "Need to record or log visitor calls at busy entrances",
      "Integration with door locks or access controllers after release",
    ],
    diagnosis:
      "We survey entry points, visitor flow and existing lock/access hardware, then specify panel type (video, audio, GSM or wireless) and handset or app destinations.",
    resolution:
      "We install and commission panels, test call quality and release logic, and document how door entry hands off to access credentials where both are required.",
    ctaText: "Need video door entry for your site? We design and install commercial intercom systems.",
    relatedServices: ["door-entry-intercoms", "access-control-systems", "data-cabling"],
  },
  {
    slug: "gsm-and-wireless-intercoms",
    title: "GSM and Wireless Intercoms",
    metaDescription:
      "GSM and wireless door entry intercoms for sites without easy cabling. Commercial visitor panels and call routing.",
    intro:
      "GSM and wireless intercoms suit temporary sites, remote gates and buildings where running new cable is impractical. They still handle visitor communication only—permissions and credentials stay with access control.",
    signs: [
      "No practical route for data or bus cabling to the panel",
      "Construction or temporary site offices needing visitor calling",
      "Remote vehicle or pedestrian gates with intermittent use",
      "Existing GSM panels failing or needing upgrade",
    ],
    diagnosis:
      "We check signal strength, power, mounting and whether a lock release or access controller must sit alongside the intercom.",
    resolution:
      "We install tested GSM or wireless panels, configure call destinations and failovers, and link release outputs to locks or access control where specified.",
    ctaText: "Planning a GSM or wireless intercom? We specify and install commercial door entry.",
    relatedServices: ["door-entry-intercoms", "access-control-systems", "perimeter-security"],
  },
  {
    slug: "multi-tenant-door-entry",
    title: "Multi-Tenant Door Entry",
    metaDescription:
      "Multi-tenant and apartment-style commercial door entry. Directory panels, handsets and visitor calling.",
    intro:
      "Multi-tenant door entry systems let visitors call the right suite or floor without giving every occupant the same credentials. Panels and directories own the call; fobs, cards and permissions remain access control.",
    signs: [
      "Shared commercial entrances serving multiple tenants",
      "Directories that are outdated or hard to maintain",
      "Need to limit visitor calling to specific units",
      "Refurbishments replacing obsolete handset systems",
    ],
    diagnosis:
      "We map tenants, entry points and existing cabling, then design directory layout, panel type and how release interacts with access control.",
    resolution:
      "We install multi-tenant panels and handsets or apps, commission directories and release logic, and document the split between visitor calling and credential access.",
    ctaText: "Need multi-tenant door entry? We design commercial visitor panel systems.",
    relatedServices: ["door-entry-intercoms", "access-control-systems", "data-cabling"],
  },
  {
    slug: "reception-visitor-entry-panels",
    title: "Reception and Visitor Entry Panels",
    metaDescription:
      "Reception entry panels and visitor intercoms for offices and commercial buildings.",
    intro:
      "Reception and visitor entry panels manage how guests announce themselves at the front door or lobby. They are door entry systems—not access control. Staff credentials and permissions are a separate Access Control design.",
    signs: [
      "Front-of-house needing clearer visitor calling",
      "Lobby panels that only unlock without a proper call flow",
      "Desire to keep visitors off staff credential databases",
      "Upgrades from basic doorbells to commercial panels",
    ],
    diagnosis:
      "We review reception workflows, desk coverage and whether video, audio or GSM best fits the site, plus any lock or access hand-off.",
    resolution:
      "We install reception-grade panels, train staff on call handling and document when Access Control credentials apply after release.",
    ctaText: "Upgrading reception entry panels? We install commercial door entry systems.",
    relatedServices: ["door-entry-intercoms", "access-control-systems", "commercial-cctv"],
  },
];
