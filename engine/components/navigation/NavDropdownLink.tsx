"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

export type NavDropdownLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

/**
 * Standard nav dropdown item (Sectors, Company, Resources) — muted highlight arrow on hover only.
 * Not used inside the Services mega menu.
 */
export function NavDropdownLink({ href, children, className }: NavDropdownLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex items-center justify-between gap-6 rounded-md px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted",
        className
      )}
    >
      <span className="min-w-0">{children}</span>
      <span
        className="shrink-0 text-sm font-normal text-highlight/50 opacity-0 transition-opacity duration-150 group-hover:opacity-100 motion-reduce:transition-none"
        aria-hidden
      >
        →
      </span>
    </Link>
  );
}
