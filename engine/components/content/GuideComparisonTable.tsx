import { cn } from "../../utils/cn";

export type GuideComparisonRow = {
  topic: string;
  leftLabel?: string;
  left: string;
  rightLabel?: string;
  right: string;
};

export type GuideComparisonTableProps = {
  caption?: string;
  leftColumnLabel?: string;
  rightColumnLabel?: string;
  rows: readonly GuideComparisonRow[];
  className?: string;
};

export function GuideComparisonTable({
  caption = "Comparison at a glance",
  leftColumnLabel = "NEC",
  rightColumnLabel = "JCT",
  rows,
  className,
}: GuideComparisonTableProps) {
  const leftCol = leftColumnLabel;
  const rightCol = rightColumnLabel;

  return (
    <div className={cn("my-8", className)}>
      {caption ? (
        <p className="mb-4 font-display text-lg font-semibold text-foreground md:text-xl">{caption}</p>
      ) : null}

      <div className="hidden overflow-hidden rounded-xl border-2 border-primary/20 bg-card shadow-sm md:block">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-primary/10">
              <th className="w-[22%] px-4 py-3.5 font-semibold text-foreground">Topic</th>
              <th className="w-[39%] px-4 py-3.5 font-semibold text-foreground">{leftCol}</th>
              <th className="w-[39%] px-4 py-3.5 font-semibold text-foreground">{rightCol}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((row) => (
              <tr key={row.topic} className="bg-background even:bg-muted/20">
                <th scope="row" className="px-4 py-3.5 align-top font-semibold text-foreground">
                  {row.topic}
                </th>
                <td className="px-4 py-3.5 align-top text-muted-foreground">{row.left}</td>
                <td className="px-4 py-3.5 align-top text-muted-foreground">{row.right}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-4 md:hidden">
        {rows.map((row) => (
          <div key={row.topic} className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <p className="font-display text-base font-semibold text-foreground">{row.topic}</p>
            <dl className="mt-3 space-y-3 text-sm">
              <div>
                <dt className="font-semibold text-foreground">{leftCol}</dt>
                <dd className="mt-1 text-muted-foreground">{row.left}</dd>
              </div>
              <div>
                <dt className="font-semibold text-foreground">{rightCol}</dt>
                <dd className="mt-1 text-muted-foreground">{row.right}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}
