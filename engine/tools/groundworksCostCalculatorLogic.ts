/**
 * @separation-bound groundworks-only
 * Move into `verticals/groundworks` (or a Groundworks-owned package) before Access/Surveys fork the engine.
 * Shared engine must not retain vertical-named cost models long-term.
 */
export type GroundworksProjectType =
  | "extension"
  | "housing"
  | "commercial"
  | "infrastructure";

export type GroundworksProjectSize = "small" | "medium" | "large";

export type GroundConditions = "good" | "mixed" | "challenging";

export type UtilityDiversions = "none" | "minor" | "significant";

export type SiteAccess = "easy" | "restricted";

export type GroundworksCostCalculatorInput = {
  projectType: GroundworksProjectType;
  projectSize: GroundworksProjectSize;
  groundConditions: GroundConditions;
  utilityDiversions: UtilityDiversions;
  roadsSewersRequired: boolean;
  siteAccess: SiteAccess;
  requiresPiling: boolean;
};

export type CostBreakdownLine = {
  label: string;
  percent: number;
  lowAmount: number;
  highAmount: number;
  rangeLabel: string;
};

export type GroundworksCostCalculatorResult = {
  low: number;
  likely: number;
  high: number;
  lowLabel: string;
  likelyLabel: string;
  highLabel: string;
  /** @deprecated Use lowLabel/likelyLabel/highLabel — kept for compatibility */
  rangeLabel: string;
  summary: string;
  isCustomQuote: boolean;
  breakdown: CostBreakdownLine[];
};

const DISCLAIMER =
  "Indicative figures only. Final costs depend on specification, ground conditions, authority requirements, access and programme. Obtain priced quotations before committing budget.";

/** Mid-point budget anchors before risk adjustments (£). */
const BASE_LIKELY: Record<GroundworksProjectType, Record<GroundworksProjectSize, number>> = {
  extension: { small: 12_000, medium: 28_000, large: 58_000 },
  housing: { small: 165_000, medium: 340_000, large: 720_000 },
  commercial: { small: 95_000, medium: 310_000, large: 720_000 },
  infrastructure: { small: 280_000, medium: 620_000, large: 1_450_000 },
};

const GROUND_MULTIPLIER: Record<GroundConditions, number> = {
  good: 1,
  mixed: 1.16,
  challenging: 1.34,
};

const ACCESS_MULTIPLIER: Record<SiteAccess, number> = {
  easy: 1,
  restricted: 1.11,
};

const UTILITY_MULTIPLIER: Record<UtilityDiversions, number> = {
  none: 1,
  minor: 1.07,
  significant: 1.2,
};

const PILING_MULTIPLIER = 1.26;
const ROADS_SEWERS_MULTIPLIER = 1.22;

const SPREAD_LOW = 0.78;
const SPREAD_HIGH = 1.32;

type BreakdownWeights = {
  siteClearance: number;
  earthworks: number;
  foundations: number;
  drainage: number;
  roadsSewers: number;
  utilityWorks: number;
  attenuation: number;
  contingency: number;
};

const BREAKDOWN_LABELS: Record<keyof BreakdownWeights, string> = {
  siteClearance: "Site clearance",
  earthworks: "Earthworks",
  foundations: "Foundations",
  drainage: "Drainage",
  roadsSewers: "Roads & sewers",
  utilityWorks: "Utility works",
  attenuation: "Attenuation / SuDS",
  contingency: "Contingency",
};

function formatGbp(value: number): string {
  return `£${Math.round(value).toLocaleString("en-GB")}`;
}

function formatRange(low: number, high: number, plusOnHigh = false): string {
  const suffix = plusOnHigh && high >= 500_000 ? "+" : "";
  return `${formatGbp(low)} – ${formatGbp(high)}${suffix}`;
}

function baseWeights(input: GroundworksCostCalculatorInput): BreakdownWeights {
  const { projectType, roadsSewersRequired } = input;

  if (projectType === "extension") {
    return {
      siteClearance: 9,
      earthworks: 16,
      foundations: 34,
      drainage: 18,
      roadsSewers: 0,
      utilityWorks: 9,
      attenuation: 4,
      contingency: 10,
    };
  }

  if (projectType === "commercial") {
    return {
      siteClearance: 5,
      earthworks: 14,
      foundations: 18,
      drainage: 14,
      roadsSewers: roadsSewersRequired ? 16 : 4,
      utilityWorks: 12,
      attenuation: roadsSewersRequired ? 8 : 5,
      contingency: 13,
    };
  }

  if (projectType === "infrastructure") {
    return {
      siteClearance: 4,
      earthworks: 14,
      foundations: 4,
      drainage: 14,
      roadsSewers: 36,
      utilityWorks: 14,
      attenuation: 8,
      contingency: 16,
    };
  }

  // housing
  return {
    siteClearance: 5,
    earthworks: 11,
    foundations: roadsSewersRequired ? 10 : 18,
    drainage: 14,
    roadsSewers: roadsSewersRequired ? 26 : 4,
    utilityWorks: 10,
    attenuation: roadsSewersRequired ? 12 : 6,
    contingency: roadsSewersRequired ? 12 : 14,
  };
}

function adjustWeights(weights: BreakdownWeights, input: GroundworksCostCalculatorInput): BreakdownWeights {
  const w = { ...weights };

  if (input.requiresPiling) {
    w.foundations += 10;
    w.earthworks += 2;
    w.contingency += 2;
  }

  if (input.utilityDiversions === "significant") {
    w.utilityWorks += 8;
    w.contingency += 2;
  } else if (input.utilityDiversions === "minor") {
    w.utilityWorks += 4;
  }

  if (input.groundConditions === "challenging") {
    w.earthworks += 6;
    w.foundations += 4;
    w.contingency += 5;
  } else if (input.groundConditions === "mixed") {
    w.earthworks += 3;
    w.contingency += 2;
  }

  if (input.siteAccess === "restricted") {
    w.earthworks += 2;
    w.contingency += 3;
  }

  if (input.roadsSewersRequired && input.projectType !== "infrastructure") {
    w.roadsSewers += 4;
    w.attenuation += 2;
    w.foundations = Math.max(4, w.foundations - 4);
  }

  return w;
}

function normalizeWeights(weights: BreakdownWeights): BreakdownWeights {
  const total = Object.values(weights).reduce((sum, v) => sum + v, 0);
  const normalized = {} as BreakdownWeights;
  for (const key of Object.keys(weights) as (keyof BreakdownWeights)[]) {
    normalized[key] = Math.round((weights[key] / total) * 100);
  }
  const drift = 100 - Object.values(normalized).reduce((sum, v) => sum + v, 0);
  normalized.contingency += drift;
  return normalized;
}

function buildBreakdown(
  low: number,
  high: number,
  input: GroundworksCostCalculatorInput
): CostBreakdownLine[] {
  const weights = normalizeWeights(adjustWeights(baseWeights(input), input));

  return (Object.keys(weights) as (keyof BreakdownWeights)[])
    .filter((key) => weights[key] > 0)
    .map((key) => {
      const percent = weights[key];
      const lineLow = Math.round((low * percent) / 100);
      const lineHigh = Math.round((high * percent) / 100);
      return {
        label: BREAKDOWN_LABELS[key],
        percent,
        lowAmount: lineLow,
        highAmount: lineHigh,
        rangeLabel: formatRange(lineLow, lineHigh),
      };
    });
}

/**
 * Rule-based indicative budget for early feasibility planning.
 */
export function estimateGroundworksBudget(
  input: GroundworksCostCalculatorInput
): GroundworksCostCalculatorResult {
  let likely = BASE_LIKELY[input.projectType][input.projectSize];

  likely *= GROUND_MULTIPLIER[input.groundConditions];
  likely *= ACCESS_MULTIPLIER[input.siteAccess];
  likely *= UTILITY_MULTIPLIER[input.utilityDiversions];

  if (input.requiresPiling) {
    likely *= PILING_MULTIPLIER;
  }

  if (input.roadsSewersRequired) {
    likely *= ROADS_SEWERS_MULTIPLIER;
  }

  likely = Math.round(likely);
  const low = Math.round(likely * SPREAD_LOW);
  const high = Math.round(likely * SPREAD_HIGH);

  const plusOnHigh =
    input.projectSize === "large" &&
    (input.projectType === "housing" ||
      input.projectType === "commercial" ||
      input.projectType === "infrastructure");

  const breakdown = buildBreakdown(low, high, input);

  return {
    low,
    likely,
    high,
    lowLabel: formatGbp(low),
    likelyLabel: formatGbp(likely),
    highLabel: `${formatGbp(high)}${plusOnHigh ? "+" : ""}`,
    rangeLabel: formatRange(low, high, plusOnHigh),
    summary:
      "Indicative range from project type, scale, ground risk, utilities, access, piling and adoption scope.",
    isCustomQuote: false,
    breakdown,
  };
}

export const GROUNDWORKS_COST_CALCULATOR_DISCLAIMER = DISCLAIMER;

export const GROUNDWORKS_PROJECT_TYPE_OPTIONS: readonly {
  value: GroundworksProjectType;
  label: string;
}[] = [
  { value: "extension", label: "Extension / self build" },
  { value: "housing", label: "Housing development" },
  { value: "commercial", label: "Commercial development" },
  { value: "infrastructure", label: "Infrastructure project" },
];

export const GROUNDWORKS_PROJECT_SIZE_OPTIONS: readonly {
  value: GroundworksProjectSize;
  label: string;
}[] = [
  { value: "small", label: "Small" },
  { value: "medium", label: "Medium" },
  { value: "large", label: "Large" },
];

export const GROUND_CONDITIONS_OPTIONS: readonly {
  value: GroundConditions;
  label: string;
}[] = [
  { value: "good", label: "Good" },
  { value: "mixed", label: "Mixed" },
  { value: "challenging", label: "Challenging" },
];

export const UTILITY_DIVERSIONS_OPTIONS: readonly {
  value: UtilityDiversions;
  label: string;
}[] = [
  { value: "none", label: "None" },
  { value: "minor", label: "Minor" },
  { value: "significant", label: "Significant" },
];

export const SITE_ACCESS_OPTIONS: readonly {
  value: SiteAccess;
  label: string;
}[] = [
  { value: "easy", label: "Easy" },
  { value: "restricted", label: "Restricted" },
];
