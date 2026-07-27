"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Minus, Plus, RotateCcw } from "lucide-react";
import {
  UK_COVERAGE_MAP_REGIONS,
  UK_COVERAGE_MAP_VIEWBOX,
  type UkCoverageMapRegion,
} from "../data/ukCoverageMapRegions";
import { cn } from "../utils/cn";

export type { UkCoverageMapRegion };
export { UK_COVERAGE_MAP_REGIONS };

const { width: MAP_WIDTH, height: MAP_HEIGHT } = UK_COVERAGE_MAP_VIEWBOX;
const LONDON_CENTER = UK_COVERAGE_MAP_REGIONS.find((r) => r.slug === "london") ?? {
  labelX: 333,
  labelY: 627,
};
const INITIAL_ZOOM = 2.6;
const MIN_ZOOM = 1;
const MAX_ZOOM = 5;

type ViewBox = { x: number; y: number; w: number; h: number };

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function viewBoxFromCenter(cx: number, cy: number, zoom: number): ViewBox {
  const w = MAP_WIDTH / zoom;
  const h = MAP_HEIGHT / zoom;
  return {
    x: clamp(cx - w / 2, 0, MAP_WIDTH - w),
    y: clamp(cy - h / 2, 0, MAP_HEIGHT - h),
    w,
    h,
  };
}

function zoomForRegion(slug: string): number {
  if (slug === "london") return 3.8;
  if (slug === "scotland") return 1.7;
  if (slug === "south-west" || slug === "wales") return 2.1;
  return 2.6;
}

type UkCoverageMapProps = {
  activeSlug: string | null;
  /** When set (e.g. nav click), pans the map to that region. Scroll-sync highlight uses activeSlug only. */
  focusSlug?: string | null;
  onSelect: (slug: string) => void;
  className?: string;
};

export function UkCoverageMap({ activeSlug, focusSlug, onSelect, className }: UkCoverageMapProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [viewBox, setViewBox] = useState<ViewBox>(() =>
    viewBoxFromCenter(LONDON_CENTER.labelX, LONDON_CENTER.labelY, INITIAL_ZOOM)
  );
  const [zoom, setZoom] = useState(INITIAL_ZOOM);
  const dragRef = useRef<{ x: number; y: number } | null>(null);

  const resetView = useCallback(() => {
    setZoom(INITIAL_ZOOM);
    setViewBox(viewBoxFromCenter(LONDON_CENTER.labelX, LONDON_CENTER.labelY, INITIAL_ZOOM));
  }, []);

  useEffect(() => {
    if (!focusSlug) return;
    const region = UK_COVERAGE_MAP_REGIONS.find((r) => r.slug === focusSlug);
    if (!region) return;
    const nextZoom = zoomForRegion(focusSlug);
    setZoom(nextZoom);
    setViewBox(viewBoxFromCenter(region.labelX, region.labelY, nextZoom));
  }, [focusSlug]);

  const applyZoom = useCallback(
    (factor: number, clientX?: number, clientY?: number) => {
      setZoom((currentZoom) => {
        const nextZoom = clamp(currentZoom * factor, MIN_ZOOM, MAX_ZOOM);
        if (nextZoom === currentZoom) return currentZoom;

        setViewBox((vb) => {
          const svg = svgRef.current;
          if (!svg || clientX == null || clientY == null) {
            const region = UK_COVERAGE_MAP_REGIONS.find((r) => r.slug === activeSlug);
            const cx = region?.labelX ?? LONDON_CENTER.labelX;
            const cy = region?.labelY ?? LONDON_CENTER.labelY;
            return viewBoxFromCenter(cx, cy, nextZoom);
          }

          const rect = svg.getBoundingClientRect();
          const px = (clientX - rect.left) / rect.width;
          const py = (clientY - rect.top) / rect.height;
          const focusX = vb.x + px * vb.w;
          const focusY = vb.y + py * vb.h;
          const newW = MAP_WIDTH / nextZoom;
          const newH = MAP_HEIGHT / nextZoom;
          return {
            x: clamp(focusX - px * newW, 0, MAP_WIDTH - newW),
            y: clamp(focusY - py * newH, 0, MAP_HEIGHT - newH),
            w: newW,
            h: newH,
          };
        });

        return nextZoom;
      });
    },
    [activeSlug]
  );

  const onWheel = useCallback(
    (event: React.WheelEvent<SVGSVGElement>) => {
      event.preventDefault();
      const factor = event.deltaY > 0 ? 0.9 : 1.1;
      applyZoom(factor, event.clientX, event.clientY);
    },
    [applyZoom]
  );

  const onPointerDown = useCallback((event: React.PointerEvent<SVGSVGElement>) => {
    if ((event.target as Element).closest("[data-region-path]")) return;
    dragRef.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  }, []);

  const onPointerMove = useCallback((event: React.PointerEvent<SVGSVGElement>) => {
    const drag = dragRef.current;
    const svg = svgRef.current;
    if (!drag || !svg) return;

    const rect = svg.getBoundingClientRect();
    setViewBox((vb) => {
      const dx = ((event.clientX - drag.x) / rect.width) * vb.w;
      const dy = ((event.clientY - drag.y) / rect.height) * vb.h;
      dragRef.current = { x: event.clientX, y: event.clientY };
      return {
        ...vb,
        x: clamp(vb.x - dx, 0, MAP_WIDTH - vb.w),
        y: clamp(vb.y - dy, 0, MAP_HEIGHT - vb.h),
      };
    });
  }, []);

  const onPointerUp = useCallback((event: React.PointerEvent<SVGSVGElement>) => {
    dragRef.current = null;
    event.currentTarget.releasePointerCapture(event.pointerId);
  }, []);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-border bg-muted/30",
        className
      )}
      aria-hidden={false}
    >
      <div className="absolute right-3 top-3 z-10 flex flex-col gap-1">
        <button
          type="button"
          onClick={() => applyZoom(1.2)}
          className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background/95 text-foreground shadow-sm transition-colors hover:bg-muted"
          aria-label="Zoom in"
        >
          <Plus className="h-4 w-4" aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => applyZoom(0.85)}
          className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background/95 text-foreground shadow-sm transition-colors hover:bg-muted"
          aria-label="Zoom out"
        >
          <Minus className="h-4 w-4" aria-hidden />
        </button>
        <button
          type="button"
          onClick={resetView}
          className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background/95 text-foreground shadow-sm transition-colors hover:bg-muted"
          aria-label="Reset map view"
        >
          <RotateCcw className="h-4 w-4" aria-hidden />
        </button>
      </div>

      <svg
        ref={svgRef}
        viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.w} ${viewBox.h}`}
        className="h-[min(520px,70vh)] w-full cursor-grab touch-none active:cursor-grabbing"
        role="img"
        aria-label="UK coverage map by region"
        preserveAspectRatio="xMidYMid meet"
        onWheel={onWheel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <rect
          x={viewBox.x}
          y={viewBox.y}
          width={viewBox.w}
          height={viewBox.h}
          fill="hsl(var(--background))"
        />
        {UK_COVERAGE_MAP_REGIONS.map((region) => {
          const isActive = activeSlug === region.slug;
          const showLabel = zoom < 3.2 || isActive || region.slug !== "london";

          return (
            <g key={region.slug}>
              <path
                data-region-path
                d={region.path}
                className={cn(
                  "cursor-pointer stroke-background transition-[fill,stroke-width] duration-200",
                  isActive
                    ? "fill-highlight stroke-highlight"
                    : "fill-muted stroke-border hover:fill-highlight/30"
                )}
                strokeWidth={isActive ? 2 / zoom : 1.25 / zoom}
                onClick={(event) => {
                  event.stopPropagation();
                  onSelect(region.slug);
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onSelect(region.slug);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`${region.label} coverage region`}
                aria-pressed={isActive}
              />
              {showLabel ? (
                <text
                  x={region.labelX}
                  y={region.labelY}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className={cn(
                    "pointer-events-none fill-foreground font-semibold",
                    isActive ? "text-[12px]" : "text-[10px]"
                  )}
                  style={{ fontFamily: "inherit", fontSize: `${(isActive ? 12 : 10) / zoom}px` }}
                >
                  {region.label}
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>

      <p className="border-t border-border/60 px-4 py-3 text-center text-xs text-muted-foreground">
        Drag to pan · Scroll to zoom · Select a region to jump to locations
      </p>
    </div>
  );
}
