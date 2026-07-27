import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "../../utils/cn";

export type GuideProjectScenarioLink = {
  href: string;
  label: string;
};

export type GuideProjectScenario = {
  title: string;
  /** Short context before challenge/outcome (commercial guide pattern). */
  summary?: string;
  /** Used when challenge/outcome are not provided. */
  description?: string;
  challenge?: string;
  outcome?: string;
  links: readonly GuideProjectScenarioLink[];
  imageSrc?: string;
  imageAlt?: string;
};

export function GuideProjectScenarioCards({
  heading = "Related project scenarios",
  scenarios,
  className,
}: {
  heading?: string;
  scenarios: readonly GuideProjectScenario[];
  className?: string;
}) {
  if (scenarios.length === 0) return null;

  return (
    <section className={cn("mb-12 md:mb-14", className)}>
      <h2 className="mb-6 font-display text-2xl font-bold text-foreground md:text-3xl">{heading}</h2>
      <ul className="grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {scenarios.map((scenario) => (
          <li
            key={scenario.title}
            className="flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
          >
            {scenario.imageSrc ? (
              <div className="relative aspect-[4/3] overflow-hidden bg-muted/30">
                <Image
                  src={scenario.imageSrc}
                  alt={scenario.imageAlt ?? scenario.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
            ) : null}
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-display text-lg font-semibold text-foreground">{scenario.title}</h3>
              {scenario.summary ? (
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{scenario.summary}</p>
              ) : null}
              {scenario.challenge ? (
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    {scenario.summary ? "Procurement challenge: " : "Challenge: "}
                  </span>
                  {scenario.challenge}
                </p>
              ) : null}
              {scenario.outcome ? (
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    {scenario.summary ? "Commercial outcome: " : "Outcome: "}
                  </span>
                  {scenario.outcome}
                </p>
              ) : null}
              {scenario.description && !scenario.challenge ? (
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{scenario.description}</p>
              ) : null}
              <ul className="mt-auto space-y-2 border-t border-border/60 pt-4">
                {scenario.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                    >
                      {link.label}
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
