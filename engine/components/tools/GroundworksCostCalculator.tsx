"use client";

/**
 * @separation-bound groundworks-only
 * Extract with `groundworksCostCalculatorLogic.ts` into the Groundworks vertical before engine fork.
 */

import * as React from "react";
import Link from "next/link";
import { cn } from "../../utils/cn";
import { Button } from "../ui/button";
import {
  estimateGroundworksBudget,
  GROUND_CONDITIONS_OPTIONS,
  GROUNDWORKS_COST_CALCULATOR_DISCLAIMER,
  GROUNDWORKS_PROJECT_SIZE_OPTIONS,
  GROUNDWORKS_PROJECT_TYPE_OPTIONS,
  SITE_ACCESS_OPTIONS,
  UTILITY_DIVERSIONS_OPTIONS,
  type GroundConditions,
  type GroundworksCostCalculatorInput,
  type SiteAccess,
  type UtilityDiversions,
  type GroundworksProjectSize,
  type GroundworksProjectType,
} from "../../tools/groundworksCostCalculatorLogic";

export type GroundworksCostCalculatorProps = {
  id?: string;
  className?: string;
  quoteHref?: string;
  quoteLabel?: string;
  onEstimate?: (input: GroundworksCostCalculatorInput, result: ReturnType<typeof estimateGroundworksBudget>) => void;
};

export function GroundworksCostCalculator({
  id = "cost-calculator",
  className,
  quoteHref = "/contact",
  quoteLabel = "Request a detailed quote",
  onEstimate,
}: GroundworksCostCalculatorProps) {
  const [projectType, setProjectType] = React.useState<GroundworksProjectType>("housing");
  const [projectSize, setProjectSize] = React.useState<GroundworksProjectSize>("medium");
  const [groundConditions, setGroundConditions] = React.useState<GroundConditions>("mixed");
  const [utilityDiversions, setUtilityDiversions] = React.useState<UtilityDiversions>("minor");
  const [roadsSewersRequired, setRoadsSewersRequired] = React.useState(true);
  const [siteAccess, setSiteAccess] = React.useState<SiteAccess>("easy");
  const [requiresPiling, setRequiresPiling] = React.useState(false);
  const [showResult, setShowResult] = React.useState(false);

  const input: GroundworksCostCalculatorInput = {
    projectType,
    projectSize,
    groundConditions,
    utilityDiversions,
    roadsSewersRequired,
    siteAccess,
    requiresPiling,
  };

  const result = estimateGroundworksBudget(input);

  const handleCalculate = () => {
    setShowResult(true);
    onEstimate?.(input, result);
  };

  const resetResults = () => setShowResult(false);

  return (
    <section
      id={id}
      className={cn("scroll-mt-24 rounded-xl border border-border bg-card p-6 shadow-sm md:p-8", className)}
      aria-labelledby={`${id}-heading`}
    >
      <h2 id={`${id}-heading`} className="font-display text-2xl font-bold text-foreground md:text-3xl">
        Groundworks budget calculator
      </h2>
      <p className="mt-2 text-sm text-muted-foreground md:text-base">
        Model indicative low, likely and high budgets from project inputs — for early feasibility only.
      </p>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-5">
          <RadioFieldset
            legend="Project type"
            name="projectType"
            options={GROUNDWORKS_PROJECT_TYPE_OPTIONS}
            value={projectType}
            onChange={(v) => {
              setProjectType(v as GroundworksProjectType);
              resetResults();
            }}
            layout="stack"
          />

          <PillFieldset
            legend="Project size"
            name="projectSize"
            options={GROUNDWORKS_PROJECT_SIZE_OPTIONS}
            value={projectSize}
            onChange={(v) => {
              setProjectSize(v as GroundworksProjectSize);
              resetResults();
            }}
          />

          <PillFieldset
            legend="Ground conditions"
            name="groundConditions"
            options={GROUND_CONDITIONS_OPTIONS}
            value={groundConditions}
            onChange={(v) => {
              setGroundConditions(v as GroundConditions);
              resetResults();
            }}
          />

          <PillFieldset
            legend="Utility diversions"
            name="utilityDiversions"
            options={UTILITY_DIVERSIONS_OPTIONS}
            value={utilityDiversions}
            onChange={(v) => {
              setUtilityDiversions(v as UtilityDiversions);
              resetResults();
            }}
          />

          <div className="grid gap-3 sm:grid-cols-2">
            <YesNoField
              label="Roads & sewers required"
              checked={roadsSewersRequired}
              onChange={(v) => {
                setRoadsSewersRequired(v);
                resetResults();
              }}
            />
            <YesNoField
              label="Piling required"
              checked={requiresPiling}
              onChange={(v) => {
                setRequiresPiling(v);
                resetResults();
              }}
            />
          </div>

          <PillFieldset
            legend="Site access"
            name="siteAccess"
            options={SITE_ACCESS_OPTIONS}
            value={siteAccess}
            onChange={(v) => {
              setSiteAccess(v as SiteAccess);
              resetResults();
            }}
          />

          <Button type="button" size="lg" className="w-full sm:w-auto" onClick={handleCalculate}>
            Calculate indicative budget
          </Button>
        </div>

        <div className="space-y-4">
          {showResult ? (
            <>
              <div className="grid gap-3 sm:grid-cols-3">
                <EstimateCard label="Low estimate" value={result.lowLabel} tone="muted" />
                <EstimateCard label="Likely estimate" value={result.likelyLabel} tone="primary" />
                <EstimateCard label="High estimate" value={result.highLabel} tone="highlight" />
              </div>
              <p className="text-sm text-muted-foreground">{result.summary}</p>
              <Button asChild variant="outline" size="sm">
                <Link href={quoteHref}>{quoteLabel}</Link>
              </Button>
            </>
          ) : (
            <div className="flex min-h-[12rem] flex-col justify-center rounded-lg border border-dashed border-border bg-muted/20 p-6 text-center">
              <p className="text-muted-foreground">
                Select project details and calculate to see low, likely and high indicative budgets.
              </p>
            </div>
          )}
          <p className="border-t border-border/60 pt-4 text-xs leading-relaxed text-muted-foreground">
            {GROUNDWORKS_COST_CALCULATOR_DISCLAIMER}
          </p>
        </div>
      </div>

      {showResult && result.breakdown.length > 0 ? (
        <div className="mt-8 border-t border-border pt-8">
          <h3 className="font-display text-xl font-bold text-foreground md:text-2xl">
            Estimated package breakdown
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Percentage split and indicative cost bands derived from your calculator selections.
          </p>
          <div className="mt-4 overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="px-4 py-3 font-semibold text-foreground">Package element</th>
                  <th className="px-4 py-3 font-semibold text-foreground">Allocation</th>
                  <th className="px-4 py-3 font-semibold text-foreground">Indicative band</th>
                </tr>
              </thead>
              <tbody>
                {result.breakdown.map((line) => (
                  <tr key={line.label} className="border-b border-border/60 last:border-0">
                    <td className="px-4 py-3 text-foreground">{line.label}</td>
                    <td className="px-4 py-3 text-muted-foreground">{line.percent}%</td>
                    <td className="px-4 py-3 font-medium text-foreground">{line.rangeLabel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function EstimateCard({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "muted" | "primary" | "highlight";
}) {
  return (
    <div
      className={cn(
        "rounded-lg border p-4 text-center",
        tone === "primary" && "border-primary/30 bg-primary/5",
        tone === "highlight" && "border-highlight/30 bg-highlight/5",
        tone === "muted" && "border-border bg-muted/20"
      )}
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
      <p
        className={cn(
          "mt-2 font-display text-lg font-bold md:text-xl",
          tone === "highlight" ? "text-highlight" : "text-foreground"
        )}
      >
        {value}
      </p>
    </div>
  );
}

function RadioFieldset<T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
  layout = "stack",
}: {
  legend: string;
  name: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  layout?: "stack" | "pills";
}) {
  if (layout === "pills") {
    return (
      <PillFieldset legend={legend} name={name} options={options} value={value} onChange={onChange} />
    );
  }

  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold text-foreground">{legend}</legend>
      <div className="grid gap-2">
        {options.map((opt) => (
          <label
            key={opt.value}
            className={cn(
              "flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm transition-colors",
              value === opt.value ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
            )}
          >
            <input
              type="radio"
              name={name}
              value={opt.value}
              checked={value === opt.value}
              onChange={() => onChange(opt.value)}
              className="h-4 w-4 accent-primary"
            />
            {opt.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function PillFieldset<T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold text-foreground">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <label
            key={opt.value}
            className={cn(
              "cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              value === opt.value
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border text-foreground hover:border-primary/40"
            )}
          >
            <input
              type="radio"
              name={name}
              value={opt.value}
              checked={value === opt.value}
              onChange={() => onChange(opt.value)}
              className="sr-only"
            />
            {opt.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function YesNoField({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="rounded-lg border border-border px-4 py-3">
      <p className="mb-2 text-sm font-semibold text-foreground">{label}</p>
      <div className="flex gap-2">
        {(["yes", "no"] as const).map((opt) => {
          const isYes = opt === "yes";
          const active = checked === isYes;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onChange(isYes)}
              className={cn(
                "flex-1 rounded-md border px-3 py-1.5 text-sm font-medium transition-colors",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-primary/40"
              )}
            >
              {isYes ? "Yes" : "No"}
            </button>
          );
        })}
      </div>
    </div>
  );
}
