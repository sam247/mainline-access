/**
 * Curated pool for service-detail featured location links (commercial intent).
 * Selection is deterministic via getVariantIndex over this sorted pool — not the full locations list.
 * Access territory only (London, Home Counties, M25 belt).
 */
export const KEY_SERVICE_DETAIL_LOCATION_IDS: readonly string[] = [
  "basildon",
  "bromley",
  "crawley",
  "croydon",
  "dartford",
  "grays",
  "guildford",
  "high-wycombe",
  "kingston",
  "london",
  "luton",
  "maidenhead",
  "milton-keynes",
  "oxford",
  "richmond",
  "sevenoaks",
  "slough",
  "st-albans",
  "thurrock",
  "watford",
].sort((a, b) => a.localeCompare(b));
