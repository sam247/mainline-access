"use client";

import { cn } from "../../utils/cn";
import type { NetworkMapLayer } from "./networkMapTypes";

type NetworkMapToolbarProps = {
  regions: string[];
  selectedRegion: string | null;
  onRegionChange: (region: string | null) => void;
  layers?: NetworkMapLayer[];
  layerVisibility: Record<string, boolean>;
  onLayerVisibilityChange: (layerId: string, visible: boolean) => void;
  pinCount: number;
  className?: string;
};

export function NetworkMapToolbar({
  regions,
  selectedRegion,
  onRegionChange,
  layers = [],
  layerVisibility,
  onLayerVisibilityChange,
  pinCount,
  className,
}: NetworkMapToolbarProps) {
  const visibleLayers = layers.filter((layer) => layer.label);

  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-lg border border-border bg-background/95 p-3 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-background/90 md:flex-row md:items-center md:justify-between",
        className,
      )}
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground" htmlFor="network-map-region">
          Region
        </label>
        <select
          id="network-map-region"
          className="min-h-[40px] rounded-md border border-input bg-background px-3 text-sm text-foreground"
          value={selectedRegion ?? "all"}
          onChange={(event) => {
            const value = event.target.value;
            onRegionChange(value === "all" ? null : value);
          }}
        >
          <option value="all">All regions</option>
          {regions.map((region) => (
            <option key={region} value={region}>
              {region}
            </option>
          ))}
        </select>
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {pinCount} location{pinCount === 1 ? "" : "s"}
        </p>
      </div>

      {visibleLayers.length > 0 ? (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Layers
          </span>
          {visibleLayers.map((layer) => {
            const checked = layerVisibility[layer.id] ?? layer.visible !== false;
            return (
              <label
                key={layer.id}
                className="inline-flex min-h-[36px] cursor-pointer items-center gap-2 rounded-md border border-border px-2.5 text-sm text-foreground"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(event) => onLayerVisibilityChange(layer.id, event.target.checked)}
                  className="h-4 w-4 accent-[hsl(var(--highlight))]"
                />
                {layer.label}
              </label>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
