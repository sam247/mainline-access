/**
 * @separation-bound groundworks-only
 * Cost hub page + sections are Groundworks product UI. Extract to verticals/groundworks before engine fork.
 * Keep only generic commercial hub primitives (CommercialHubHero, commercialPageLayout) in engine.
 */

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { SchemaMarkup } from "../../schema/SchemaMarkup";
import { FAQSchemaJsonLd, type FAQItem } from "../../schema/FAQSchema";
import type { CompanyInfo } from "../../types";
import { cn } from "../../utils/cn";
import { parseInlineLinks } from "../../utils/inlineLinks";
import { digitsFromPhone } from "../../lib/phone/handleCallClick";
import { GroundworksCostCalculator } from "../tools/GroundworksCostCalculator";
import { FlagshipGuideRelatedCards, type FlagshipGuideRelatedCard } from "./FlagshipGuideRelatedCards";
import { CommercialHubHero } from "./CommercialHubHero";
import {
  GroundworksBudgetScenarioCards,
  GroundworksCostComparisonTable,
  GroundworksCostGuidesPromo,
  GroundworksCostImpactGrid,
  GroundworksCostQuoteCta,
  GroundworksFeasibilityChecklist,
  GroundworksTypicalProjectCostCards,
  type BudgetScenarioCard,
  type CostComparisonRow,
  type CostImpactCard,
  type TypicalProjectCostCard,
} from "./GroundworksCostHubSections";
import {
  commercialBodySection,
  commercialBodyStack,
  commercialPageContainer,
} from "./commercialPageLayout";

export type CostRangeCard = {
  title: string;
  range: string;
  description: string;
};

export type { TypicalProjectCostCard };

export type GroundworksCostHubPageProps = {
  h1: string;
  metaDescription: string;
  subheading: string;
  /** Paragraph shown above the calculator widget. */
  calculatorIntro?: string;
  path: string;
  companyInfo: CompanyInfo;
  baseUrl: string;
  typicalProjectCosts: readonly TypicalProjectCostCard[];
  costImpactCards: readonly CostImpactCard[];
  budgetScenarios: readonly BudgetScenarioCard[];
  costComparisonRows: readonly CostComparisonRow[];
  feasibilityChecklistItems?: readonly string[];
  typicalRanges: readonly CostRangeCard[];
  typicalRangesDisclaimer: string;
  relatedGuides: readonly FlagshipGuideRelatedCard[];
  faqs: readonly FAQItem[];
  /** Educational cost guides hub — cross-linked from the calculator page. */
  costGuidesHubPath?: string;
  className?: string;
};

function HubLinkProse({ children }: { children: string }) {
  return (
    <p className="leading-relaxed text-muted-foreground">
      {parseInlineLinks(children).map((segment, index) =>
        segment.type === "text" ? (
          <span key={index}>{segment.value}</span>
        ) : (
          <Link
            key={index}
            href={segment.href}
            className="font-medium text-primary underline underline-offset-2 hover:text-primary/90"
          >
            {segment.text}
          </Link>
        )
      )}
    </p>
  );
}

export function GroundworksCostHubPage({
  h1,
  metaDescription,
  subheading,
  calculatorIntro,
  path,
  companyInfo,
  baseUrl,
  typicalProjectCosts,
  costImpactCards,
  budgetScenarios,
  costComparisonRows,
  feasibilityChecklistItems,
  typicalRanges,
  typicalRangesDisclaimer,
  relatedGuides,
  faqs,
  costGuidesHubPath = "/groundworks-costs",
  className,
}: GroundworksCostHubPageProps) {
  const crumbs = [
    { name: "Home", url: "/" },
    { name: "Groundworks cost calculator", url: path },
  ];

  const phoneHref = companyInfo.phone ? `tel:${digitsFromPhone(companyInfo.phone)}` : undefined;

  return (
    <>
      <SchemaMarkup
        type="Article"
        companyInfo={companyInfo}
        baseUrl={baseUrl}
        data={{ title: h1, description: metaDescription, url: path }}
      />
      <SchemaMarkup type="BreadcrumbList" companyInfo={companyInfo} baseUrl={baseUrl} data={{ breadcrumbs: crumbs }} />

      <CommercialHubHero
        crumbs={crumbs}
        title={h1}
        intro={subheading}
        className="pb-10 md:pb-14"
      />

      <div className={cn(commercialBodySection, "pt-0", className)}>
        <div className={commercialBodyStack}>
          <div className={commercialPageContainer}>
            {calculatorIntro ? (
              <p className="mb-6 text-base leading-relaxed text-muted-foreground md:text-lg">
                {calculatorIntro}
              </p>
            ) : null}
            <div
              className={cn(
                "relative z-10",
                !calculatorIntro && "-mt-6 md:-mt-10"
              )}
            >
              <GroundworksCostCalculator
                id="cost-calculator"
                quoteHref="/contact"
                className="shadow-lg ring-1 ring-border/60"
              />
            </div>
          </div>

          <div className={commercialPageContainer}>
            <GroundworksTypicalProjectCostCards
              heading="Typical project costs"
              intro="Indicative UK budget bands by package — use the calculator above for your scheme, then request a site-specific quote."
              cards={typicalProjectCosts}
            />
          </div>

          <div className={commercialPageContainer} id="what-influences-cost">
            <GroundworksCostImpactGrid
              intro="These factors most often move groundworks budgets between feasibility and tender — price them early, not at mobilisation."
              cards={costImpactCards}
            />
          </div>

          <div className={commercialPageContainer}>
            <GroundworksBudgetScenarioCards
              heading="Real-world example project budgets"
              intro="Reference scenarios for commercial conversations — adjust for ground, adoption, utilities and programme on your site."
              scenarios={budgetScenarios}
            />
          </div>

          <div className={commercialPageContainer}>
            <GroundworksCostQuoteCta
              phoneHref={phoneHref}
              discussHref="/groundworks-contractors-near-me"
              discussLabel="Find contractors near you"
            />
          </div>

          <div className={commercialPageContainer}>
            <GroundworksCostGuidesPromo
              href={costGuidesHubPath}
              secondaryHref={costGuidesHubPath}
              body="Explore foundation, piling, drainage and excavation cost guides by trade — useful for unit rates and budgeting context alongside your calculator estimate."
            />
          </div>

          <div className="border-t border-border bg-muted/25 py-14 md:py-16 lg:py-20">
            <div className={cn(commercialBodyStack, "pt-0")}>
              <div className={commercialPageContainer}>
                <GroundworksCostComparisonTable
                  heading="Development cost comparison"
                  intro="Quick comparison for feasibility meetings — not a substitute for priced quotations."
                  rows={costComparisonRows}
                />
              </div>

              <section id="typical-cost-ranges" className={cn(commercialPageContainer, "scroll-mt-24")}>
                <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">
                  Package cost breakdown
                </h2>
                <p className="mt-3 text-sm text-muted-foreground">{typicalRangesDisclaimer}</p>
                <ul className="mt-6 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
                  {typicalRanges.map((item) => (
                    <li key={item.title} className="rounded-lg border border-border bg-card p-5">
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        {item.title}
                      </p>
                      <p className="mt-1 font-display text-xl font-bold text-highlight">{item.range}</p>
                      <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
                    </li>
                  ))}
                </ul>
              </section>

              <div className={commercialPageContainer}>
                <FlagshipGuideRelatedCards title="Related commercial guides" guides={relatedGuides} />
              </div>

              {feasibilityChecklistItems && feasibilityChecklistItems.length > 0 ? (
                <div className={commercialPageContainer}>
                  <GroundworksFeasibilityChecklist
                    intro="Tick off readiness items before issuing tender packs or requesting formal quotations."
                    items={feasibilityChecklistItems}
                  />
                </div>
              ) : null}

              <section className={commercialPageContainer}>
                <FAQSchemaJsonLd items={faqs} />
                <h2 className="mb-6 font-display text-2xl font-bold text-foreground md:text-3xl">
                  Frequently asked questions
                </h2>
                <div className="space-y-3">
                  {faqs.map((item, index) => (
                    <details
                      key={item.question}
                      open={index === 0}
                      className="group rounded-lg border border-border bg-card"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-4 font-display text-lg font-semibold text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-primary [&::-webkit-details-marker]:hidden">
                        <span>{item.question}</span>
                        <ChevronDown
                          className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                          aria-hidden
                        />
                      </summary>
                      <div className="border-t border-border/60 px-4 pb-4 pt-3">
                        <HubLinkProse>{item.answer}</HubLinkProse>
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
