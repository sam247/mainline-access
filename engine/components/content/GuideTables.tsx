import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

export function GuideTable({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("my-6 overflow-x-auto rounded-lg border border-border", className)}>
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">{children}</table>
    </div>
  );
}

export function GuideTableHead({ children }: { children: ReactNode }) {
  return (
    <thead>
      <tr className="border-b border-border bg-muted/50">{children}</tr>
    </thead>
  );
}

export function GuideTableHeaderCell({ children }: { children: ReactNode }) {
  return <th className="px-4 py-3 font-semibold text-foreground">{children}</th>;
}

export function GuideTableBody({ children }: { children: ReactNode }) {
  return <tbody className="divide-y divide-border">{children}</tbody>;
}

export function GuideTableRow({ children }: { children: ReactNode }) {
  return <tr className="bg-background">{children}</tr>;
}

export function GuideTableCell({ children }: { children: ReactNode }) {
  return <td className="px-4 py-3 align-top text-muted-foreground">{children}</td>;
}
