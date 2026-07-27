/**
 * Lookup of neighbouring location ids per location. Keys and values are location ids (slug form).
 * Used for "Nearby areas we cover" and "Nearby service areas" link mesh on location pages.
 * All IDs must exist in Access `locations.ts`.
 */
import { getCountyPeerLocationIds } from "./uk-location-hierarchy";

export const locationNeighbours: Record<string, string[]> = {
  london: ["camden", "islington", "kensington", "chelsea", "southwark", "hackney"],
  watford: ["st-albans", "hemel-hempstead", "bushey", "rickmansworth", "radlett"],
  "st-albans": ["watford", "hatfield", "harpenden", "hemel-hempstead", "radlett"],
  "hemel-hempstead": ["watford", "berkhamsted", "kings-langley", "st-albans"],
  luton: ["dunstable", "houghton-regis", "harpenden", "st-albans"],
  bedford: ["ampthill", "flitwick", "sandy", "biggleswade"],
  "milton-keynes": ["newport-pagnell", "leighton-buzzard", "bedford", "buckingham"],
  "high-wycombe": ["beaconsfield", "marlow", "amersham", "maidenhead"],
  oxford: ["kidlington", "abingdon", "bicester", "didcot"],
  dartford: ["greenhithe", "swanley", "gravesend", "bexley", "erith"],
  swanley: ["dartford", "orpington", "bexleyheath", "sevenoaks"],
  sevenoaks: ["tonbridge", "swanley", "orpington", "bromley"],
  tonbridge: ["sevenoaks", "orpington", "bromley", "swanley"],
  greenhithe: ["dartford", "gravesend", "erith", "bexley"],
  gravesend: ["dartford", "greenhithe", "grays", "thurrock"],
  reigate: ["redhill", "banstead", "epsom", "caterham"],
  redhill: ["reigate", "caterham", "crawley", "banstead"],
  crawley: ["redhill", "reigate", "leatherhead", "epsom"],
  guildford: ["woking", "leatherhead", "cobham", "weybridge"],
  woking: ["guildford", "weybridge", "cobham", "staines"],
  staines: ["egham", "chertsey", "weybridge", "hounslow"],
  slough: ["windsor", "maidenhead", "uxbridge", "hounslow"],
  windsor: ["slough", "maidenhead", "egham", "staines"],
  maidenhead: ["windsor", "slough", "marlow", "high-wycombe"],
  epping: ["loughton", "waltham-abbey", "harlow", "brentwood"],
  loughton: ["epping", "waltham-abbey", "waltham-forest", "ilford"],
  harlow: ["epping", "bishops-stortford", "hoddesdon", "cheshunt"],
  thurrock: ["grays", "basildon", "dartford", "romford"],
  grays: ["thurrock", "basildon", "dartford", "romford"],
  basildon: ["grays", "thurrock", "brentwood", "romford"],
  brentwood: ["basildon", "epping", "romford", "ilford"],
  chislehurst: ["sidcup", "bromley", "petts-wood", "bickley", "new-eltham", "mottingham"],
  sidcup: ["new-eltham", "mottingham", "chislehurst", "bexley", "dartford", "bromley"],
  bickley: ["petts-wood", "bromley", "chislehurst", "beckenham", "west-wickham", "orpington"],
  mottingham: ["new-eltham", "sidcup", "chislehurst", "blackheath", "greenwich", "bromley"],
  "new-eltham": ["mottingham", "sidcup", "chislehurst", "blackheath", "bexley", "greenwich"],
  "petts-wood": ["bickley", "chislehurst", "bromley", "orpington", "beckenham", "west-wickham"],
  blackheath: ["greenwich", "mottingham", "new-eltham", "beckenham", "bromley", "lewisham"],
  "west-wickham": ["beckenham", "bromley", "petts-wood", "bickley", "orpington", "sidcup"],
  bexleyheath: ["bexley", "sidcup", "erith", "dartford", "bromley"],
  erith: ["bexleyheath", "dartford", "gravesend", "bexley"],
  borehamwood: ["st-albans", "watford", "elstree", "radlett", "barnet"],
  berkhamsted: ["hemel-hempstead", "tring", "chesham", "kings-langley"],
  tring: ["berkhamsted", "aylesbury", "dunstable", "hemel-hempstead"],
  dunstable: ["luton", "leighton-buzzard", "houghton-regis", "tring"],
  biggleswade: ["sandy", "bedford", "hitchin"],
  "leighton-buzzard": ["milton-keynes", "dunstable", "aylesbury"],
  ampthill: ["bedford", "flitwick", "luton"],
  flitwick: ["ampthill", "bedford", "dunstable"],
  sandy: ["biggleswade", "bedford"],
  beaconsfield: ["high-wycombe", "gerrards-cross", "amersham"],
  "gerrards-cross": ["beaconsfield", "amersham", "denham", "uxbridge"],
  marlow: ["high-wycombe", "maidenhead", "bourne-end"],
  "princes-risborough": ["aylesbury", "high-wycombe"],
  "bourne-end": ["marlow", "high-wycombe", "maidenhead"],
  chesham: ["amersham", "berkhamsted", "high-wycombe"],
  amersham: ["chesham", "beaconsfield", "high-wycombe"],
  wendover: ["aylesbury", "high-wycombe"],
  denham: ["uxbridge", "gerrards-cross", "rickmansworth", "beaconsfield"],
  "potters-bar": ["barnet", "enfield", "hatfield", "borehamwood"],
  rickmansworth: ["watford", "denham", "harrow", "bushey"],
  barnet: ["enfield", "potters-bar", "borehamwood", "haringey"],
  enfield: ["barnet", "cheshunt", "waltham-abbey", "haringey"],
  romford: ["havering", "ilford", "grays", "basildon"],
  hounslow: ["isleworth", "brentford", "uxbridge", "staines"],
  uxbridge: ["hillingdon", "denham", "slough", "hounslow"],
};

const NEIGHBOUR_LOCATIONS_MAX = 8;

function mergeUniqueIds(preferred: string[], fallback: string[], max: number, exclude: string): string[] {
  const seen = new Set<string>([exclude]);
  const out: string[] = [];
  for (const id of preferred) {
    if (out.length >= max) break;
    if (seen.has(id)) continue;
    seen.add(id);
    out.push(id);
  }
  for (const id of fallback) {
    if (out.length >= max) break;
    if (seen.has(id)) continue;
    seen.add(id);
    out.push(id);
  }
  return out;
}

/**
 * Returns up to 8 neighbour location ids for the current location.
 * Uses manual locationNeighbours when present, augmented with same-county peers from uk-location-hierarchy.
 * Falls back to county peers first, then arbitrary others.
 */
export function getNeighbourLocationIds(
  currentLocationId: string,
  allLocationIds: string[],
  max: number = NEIGHBOUR_LOCATIONS_MAX
): string[] {
  const neighbours = locationNeighbours[currentLocationId];
  const countyPeers = getCountyPeerLocationIds(currentLocationId, max, allLocationIds);
  const preferred = neighbours ? [...neighbours, ...countyPeers] : countyPeers;
  const fallback = allLocationIds.filter((id) => id !== currentLocationId);
  return mergeUniqueIds(preferred, fallback, max, currentLocationId);
}
