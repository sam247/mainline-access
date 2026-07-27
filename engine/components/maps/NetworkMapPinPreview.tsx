"use client";

import { X } from "lucide-react";
import type { NetworkMapPin } from "./networkMapTypes";
import { cn } from "../../utils/cn";

type NetworkMapPinPreviewProps = {
  pin: NetworkMapPin;
  onClose: () => void;
  ctaLabel?: string;
  className?: string;
};

export function NetworkMapPinPreview({
  pin,
  onClose,
  ctaLabel = "View profile",
  className,
}: NetworkMapPinPreviewProps) {
  return (
    <div
      className={cn(
        "w-[min(100vw-2rem,20rem)] rounded-lg border border-border bg-background p-4 shadow-lg",
        className,
      )}
      role="dialog"
      aria-label={`${pin.title} preview`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-display text-base font-semibold text-foreground">{pin.title}</p>
          {pin.subtitle ? (
            <p className="mt-0.5 text-xs text-muted-foreground">{pin.subtitle}</p>
          ) : null}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
          aria-label="Close preview"
        >
          <X className="h-4 w-4" aria-hidden />
        </button>
      </div>

      {pin.description ? (
        <p className="mt-3 line-clamp-3 text-sm text-muted-foreground">{pin.description}</p>
      ) : null}

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {pin.status ? (
          <span
            className={cn(
              "inline-flex rounded-full border px-2 py-0.5 text-[11px] font-semibold capitalize",
              pin.status === "claimed"
                ? "border-transparent bg-highlight/15 text-highlight"
                : "border-border bg-muted text-muted-foreground",
            )}
          >
            {pin.status}
          </span>
        ) : null}
        {pin.region ? (
          <span className="text-xs text-muted-foreground">{pin.region}</span>
        ) : null}
      </div>

      <div className="mt-4 flex flex-col gap-2">
        <a
          href={pin.href}
          rel="nofollow"
          className="inline-flex min-h-[40px] w-full items-center justify-center rounded-md bg-primary px-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          {ctaLabel}
        </a>
        {pin.secondaryHref && pin.secondaryCtaLabel ? (
          <a
            href={pin.secondaryHref}
            className="inline-flex min-h-[40px] w-full items-center justify-center rounded-md border border-border bg-background px-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
          >
            {pin.secondaryCtaLabel}
          </a>
        ) : null}
      </div>
    </div>
  );
}
