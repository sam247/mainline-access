"use client";

/**
 * @separation-bound groundworks-only
 * Companion to GroundworksCostHubPage — extract together into the Groundworks vertical.
 */

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "../../utils/cn";

export type CostImpactLevel = "Low" | "Medium" | "High" | "Very High";

export type CostImpactCard = {
  title: string;
  impact: CostImpactLevel;
  description: string;
};

export type BudgetScenarioCard = {
  title: string;
  projectType: string;
  typicalBudget: string;
  costDrivers: string;
  guideHref: string;
  guideLabel: string;
};

export type CostComparisonRow = {
  projectType: string;
  typicalBudget: string;
  complexity: string;
  programmeRisk: string;
};

export type TypicalProjectCostCard = {
  title: string;
  range: string;
  description: string;
  href?: string;
};

const IMPACT_STYLES: Record<CostImpactLevel, string> = {
  Low: "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300",
  Medium: "bg-amber-500/15 text-amber-900 dark:text-amber-200",
  High: "bg-orange-500/15 text-orange-900 dark:text-orange-200",
  "Very High": "bg-red-500/15 text-red-900 dark:text-red-300",
};

export function GroundworksTypicalProjectCostCards({
  heading = "Typical project costs",
  intro,
  cards,
  className,
}: {
  heading?: string;
  intro?: string;
  cards: readonly TypicalProjectCostCard[];
  className?: string;
}) {
  return (
    <section className={cn("scroll-mt-24", className)}>
      <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">{heading}</h2>
      {intro ? <p className="mt-3 max-w-4xl text-muted-foreground">{intro}</p> : null}
      <ul className="mt-8 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => {
          const content = (
            <>
              <h3 className="font-display text-lg font-semibold text-foreground">{card.title}</h3>
              <p className="mt-2 font-display text-xl font-bold text-highlight">{card.range}</p>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{card.description}</p>
              {card.href ? (
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                  View service
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
              ) : null}
            </>
          );

          return (
            <li key={card.title}>
              {card.href ? (
                <Link
                  href={card.href}
                  className="flex h-full flex-col rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/40 hover:shadow-md"
                >
                  {content}
                </Link>
              ) : (
                <div className="flex h-full flex-col rounded-lg border border-border bg-card p-5">{content}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function GroundworksCostGuidesPromo({
  heading = "Need trade-specific cost guidance?",
  body = "Browse our cost guides by trade for foundation, piling, drainage and excavation explainers — then return here to estimate your overall project budget.",
  href,
  linkLabel = "Browse all cost guides",
  secondaryHref,
  secondaryLabel = "Cost guides by trade",
  className,
}: {
  heading?: string;
  body?: string;
  href: string;
  linkLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "scroll-mt-24 rounded-xl border border-border bg-card p-6 shadow-sm md:p-8",
        className
      )}
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">{heading}</h2>
          <p className="mt-3 text-muted-foreground">{body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
          <Link
            href={href}
            className="inline-flex items-center justify-center gap-1 rounded-md bg-primary px-5 py-3 text-center text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            {linkLabel}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          {secondaryHref ? (
            <Link
              href={secondaryHref}
              className="inline-flex items-center justify-center rounded-md border border-border bg-background px-5 py-3 text-center text-sm font-semibold text-foreground transition-colors hover:border-primary/40"
            >
              {secondaryLabel}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function GroundworksCostQuoteCta({
  heading = "Ready for a priced groundworks quote?",
  body = "Share your layout, programme and scope — we will respond with practical next steps for budgeting and delivery.",
  quoteHref = "/contact",
  quoteLabel = "Request a Formal Quote",
  discussHref = "/contact",
  discussLabel = "Discuss your project",
  phoneHref,
  phoneLabel = "Speak to our team",
  className,
}: {
  heading?: string;
  body?: string;
  quoteHref?: string;
  quoteLabel?: string;
  discussHref?: string;
  discussLabel?: string;
  phoneHref?: string;
  phoneLabel?: string;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "scroll-mt-24 rounded-xl border border-primary/20 bg-primary px-6 py-10 text-primary-foreground md:px-10 md:py-12",
        className
      )}
    >
      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <h2 className="font-display text-2xl font-bold md:text-3xl">{heading}</h2>
          <p className="mt-3 text-primary-foreground/85 md:text-lg">{body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex-col lg:items-stretch">
          <Link
            href={quoteHref}
            className="inline-flex items-center justify-center rounded-md bg-primary-foreground px-5 py-3 text-center text-sm font-semibold text-primary transition-opacity hover:opacity-90"
          >
            {quoteLabel}
          </Link>
          <Link
            href={discussHref}
            className="inline-flex items-center justify-center rounded-md border border-primary-foreground/30 bg-transparent px-5 py-3 text-center text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
          >
            {discussLabel}
          </Link>
          {phoneHref ? (
            <a
              href={phoneHref}
              className="inline-flex items-center justify-center rounded-md border border-primary-foreground/30 bg-primary-foreground/10 px-5 py-3 text-center text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/15"
            >
              {phoneLabel}
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function GroundworksCostImpactGrid({
  heading = "What affects groundworks costs?",
  intro,
  cards,
  className,
}: {
  heading?: string;
  intro?: string;
  cards: readonly CostImpactCard[];
  className?: string;
}) {
  return (
    <section className={cn("scroll-mt-24", className)}>
      <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">{heading}</h2>
      {intro ? <p className="mt-3 text-muted-foreground">{intro}</p> : null}
      <ul className="mt-8 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <li key={card.title} className="flex flex-col rounded-lg border border-border bg-card p-5">
            <div className="flex items-start justify-between gap-2">
              <p className="font-display font-semibold text-foreground">{card.title}</p>
              <span
                className={cn(
                  "shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold",
                  IMPACT_STYLES[card.impact]
                )}
              >
                {card.impact}
              </span>
            </div>
            <p className="mt-3 flex-1 text-sm text-muted-foreground">{card.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function GroundworksBudgetScenarioCards({
  heading = "Example groundworks budgets",
  intro,
  scenarios,
  className,
}: {
  heading?: string;
  intro?: string;
  scenarios: readonly BudgetScenarioCard[];
  className?: string;
}) {
  return (
    <section className={cn("scroll-mt-24", className)}>
      <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">{heading}</h2>
      {intro ? <p className="mt-3 text-muted-foreground">{intro}</p> : null}
      <ul className="mt-8 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {scenarios.map((scenario) => (
          <li
            key={scenario.title}
            className="flex flex-col rounded-lg border border-border bg-card p-5"
          >
            <h3 className="font-display text-lg font-semibold text-foreground">{scenario.title}</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="font-semibold text-foreground">Project type</dt>
                <dd className="mt-0.5 text-muted-foreground">{scenario.projectType}</dd>
              </div>
              <div>
                <dt className="font-semibold text-foreground">Typical groundworks budget</dt>
                <dd className="mt-0.5 font-display font-bold text-highlight">{scenario.typicalBudget}</dd>
              </div>
              <div>
                <dt className="font-semibold text-foreground">Key cost drivers</dt>
                <dd className="mt-0.5 text-muted-foreground">{scenario.costDrivers}</dd>
              </div>
            </dl>
            <Link
              href={scenario.guideHref}
              className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary"
            >
              {scenario.guideLabel}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function GroundworksCostComparisonTable({
  heading = "Development cost comparison",
  intro,
  rows,
  className,
}: {
  heading?: string;
  intro?: string;
  rows: readonly CostComparisonRow[];
  className?: string;
}) {
  return (
    <section className={cn("scroll-mt-24", className)}>
      <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">{heading}</h2>
      {intro ? <p className="mt-3 text-muted-foreground">{intro}</p> : null}
      <div className="mt-6 overflow-x-auto rounded-lg border border-border">
        <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40">
              <th className="px-4 py-3 font-semibold text-foreground">Project type</th>
              <th className="px-4 py-3 font-semibold text-foreground">Typical budget</th>
              <th className="px-4 py-3 font-semibold text-foreground">Complexity</th>
              <th className="px-4 py-3 font-semibold text-foreground">Programme risk</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.projectType} className="border-b border-border/60 last:border-0">
                <td className="px-4 py-3 font-medium text-foreground">{row.projectType}</td>
                <td className="px-4 py-3 text-highlight">{row.typicalBudget}</td>
                <td className="px-4 py-3 text-muted-foreground">{row.complexity}</td>
                <td className="px-4 py-3 text-muted-foreground">{row.programmeRisk}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function GroundworksFeasibilityChecklist({
  heading = "Before requesting groundworks prices",
  intro,
  items,
  className,
}: {
  heading?: string;
  intro?: string;
  items: readonly string[];
  className?: string;
}) {
  const [checked, setChecked] = React.useState<Record<string, boolean>>({});

  const completed = items.filter((item) => checked[item]).length;

  return (
    <section className={cn("scroll-mt-24 rounded-xl border border-border bg-muted/20 p-6 md:p-8", className)}>
      <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">{heading}</h2>
      {intro ? <p className="mt-3 text-muted-foreground">{intro}</p> : null}
      <p className="mt-4 text-sm font-medium text-foreground">
        {completed} of {items.length} readiness items checked
      </p>
      <ul className="mt-4 grid list-none gap-3 p-0 sm:grid-cols-2">
        {items.map((item) => {
          const isChecked = Boolean(checked[item]);
          return (
            <li key={item}>
              <button
                type="button"
                onClick={() => setChecked((prev) => ({ ...prev, [item]: !prev[item] }))}
                className={cn(
                  "flex w-full items-start gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors",
                  isChecked
                    ? "border-primary/40 bg-primary/5 text-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-primary/30"
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border",
                    isChecked ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background"
                  )}
                  aria-hidden
                >
                  {isChecked ? <Check className="h-3.5 w-3.5" /> : null}
                </span>
                <span>{item}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
