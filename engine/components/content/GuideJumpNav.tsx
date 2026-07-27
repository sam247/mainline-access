import Link from "next/link";
import { cn } from "../../utils/cn";

export type GuideJumpNavItem = {
  id: string;
  label: string;
};

export function GuideJumpNav({
  items,
  className,
}: {
  items: readonly GuideJumpNavItem[];
  className?: string;
}) {
  if (items.length === 0) return null;

  return (
    <nav
      aria-label="On this page"
      className={cn(
        "mb-10 rounded-xl border border-border bg-card p-4 shadow-sm md:mb-12 md:p-5",
        className
      )}
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">On this page</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              href={`#${item.id}`}
              className="inline-flex rounded-md border border-border bg-background px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
