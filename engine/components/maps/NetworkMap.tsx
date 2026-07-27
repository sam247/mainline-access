"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Map, {
  Layer,
  Marker,
  NavigationControl,
  Popup,
  Source,
  type MapMouseEvent,
  type MapRef,
} from "react-map-gl/mapbox";
import type { GeoJSONSource } from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { cn } from "../../utils/cn";
import { NetworkMapPinPreview } from "./NetworkMapPinPreview";
import { NetworkMapToolbar } from "./NetworkMapToolbar";
import type { NetworkMapLayer, NetworkMapPin, NetworkMapProps } from "./networkMapTypes";
import {
  filterPinsByRegion,
  pinsToGeoJson,
  uniqueRegionsFromPins,
} from "./networkMapUtils";

const DEFAULT_VIEW = {
  longitude: -2.2,
  latitude: 54.1,
  zoom: 5.15,
};

const PINS_SOURCE_ID = "network-map-pins";
const CLUSTER_LAYER_ID = "network-map-clusters";
const CLUSTER_COUNT_LAYER_ID = "network-map-cluster-count";
const UNCLUSTERED_LAYER_ID = "network-map-unclustered";

function resolveToken(explicit?: string): string | undefined {
  return explicit?.trim() || process.env.NEXT_PUBLIC_MAPBOX_TOKEN?.trim() || undefined;
}

function initialLayerVisibility(layers: NetworkMapLayer[] | undefined): Record<string, boolean> {
  const next: Record<string, boolean> = {};
  for (const layer of layers ?? []) {
    next[layer.id] = layer.visible !== false;
  }
  return next;
}

export function NetworkMap({
  pins,
  accessToken,
  cluster = true,
  clusterMaxZoom = 12,
  clusterRadius = 52,
  regions: regionsProp,
  selectedRegion: controlledRegion,
  onRegionChange,
  initialRegion = null,
  layers = [],
  onLayerVisibilityChange,
  initialViewState,
  mapStyle = "mapbox://styles/mapbox/light-v11",
  className,
  heightClassName = "h-[min(70vh,560px)]",
  previewCtaLabel = "View profile",
  emptyMessage = "No locations match this region.",
  onPinSelect,
  activePinId = null,
  showToolbar = true,
}: NetworkMapProps) {
  const token = resolveToken(accessToken);
  const [mapRef, setMapRef] = useState<MapRef | null>(null);
  const [uncontrolledRegion, setUncontrolledRegion] = useState<string | null>(initialRegion);
  const selectedRegion = controlledRegion !== undefined ? controlledRegion : uncontrolledRegion;
  const [layerVisibility, setLayerVisibility] = useState(() => initialLayerVisibility(layers));
  const [selectedPin, setSelectedPin] = useState<NetworkMapPin | null>(null);

  useEffect(() => {
    setLayerVisibility((prev) => {
      const next = { ...prev };
      for (const layer of layers) {
        if (next[layer.id] === undefined) {
          next[layer.id] = layer.visible !== false;
        }
      }
      return next;
    });
  }, [layers]);

  const regions = useMemo(
    () => regionsProp ?? uniqueRegionsFromPins(pins),
    [pins, regionsProp],
  );

  const visiblePins = useMemo(
    () => filterPinsByRegion(pins, selectedRegion),
    [pins, selectedRegion],
  );

  const geojson = useMemo(() => pinsToGeoJson(visiblePins), [visiblePins]);

  const setRegion = useCallback(
    (region: string | null) => {
      if (controlledRegion === undefined) setUncontrolledRegion(region);
      onRegionChange?.(region);
      setSelectedPin(null);
      onPinSelect?.(null);
    },
    [controlledRegion, onRegionChange, onPinSelect],
  );

  const setLayerVisible = useCallback(
    (layerId: string, visible: boolean) => {
      setLayerVisibility((prev) => ({ ...prev, [layerId]: visible }));
      onLayerVisibilityChange?.(layerId, visible);
    },
    [onLayerVisibilityChange],
  );

  const selectPin = useCallback(
    (pin: NetworkMapPin | null) => {
      setSelectedPin(pin);
      onPinSelect?.(pin);
    },
    [onPinSelect],
  );

  useEffect(() => {
    if (!activePinId) return;
    const pin = visiblePins.find((entry) => entry.id === activePinId);
    if (!pin) return;
    setSelectedPin((prev) => (prev?.id === pin.id ? prev : pin));
    if (!mapRef) return;
    mapRef.easeTo({
      center: [pin.lng, pin.lat],
      zoom: Math.max(mapRef.getZoom(), 8.5),
      duration: 500,
    });
  }, [activePinId, visiblePins, mapRef]);

  const onClick = useCallback(
    (event: MapMouseEvent) => {
      const feature = event.features?.[0];
      if (!feature || !mapRef) return;

      if (feature.layer?.id === CLUSTER_LAYER_ID) {
        const clusterId = feature.properties?.cluster_id as number | undefined;
        const source = mapRef.getSource(PINS_SOURCE_ID) as GeoJSONSource | undefined;
        if (clusterId == null || !source || typeof source.getClusterExpansionZoom !== "function") {
          return;
        }
        source.getClusterExpansionZoom(clusterId, (error, zoom) => {
          if (error || zoom == null) return;
          const geometry = feature.geometry as { type: string; coordinates: [number, number] };
          const coordinates = geometry.coordinates;
          mapRef.easeTo({
            center: coordinates,
            zoom,
            duration: 400,
          });
        });
        return;
      }

      if (feature.layer?.id === UNCLUSTERED_LAYER_ID) {
        const id = String(feature.properties?.id ?? "");
        const pin = visiblePins.find((entry) => entry.id === id) ?? null;
        selectPin(pin);
      }
    },
    [mapRef, selectPin, visiblePins],
  );

  const onMouseEnter = useCallback(
    (event: MapMouseEvent) => {
      const map = mapRef?.getMap();
      if (!map) return;
      if (event.features?.length) map.getCanvas().style.cursor = "pointer";
    },
    [mapRef],
  );

  const onMouseLeave = useCallback(() => {
    const map = mapRef?.getMap();
    if (!map) return;
    map.getCanvas().style.cursor = "";
  }, [mapRef]);

  if (!token) {
    return (
      <div
        className={cn(
          "flex items-center justify-center rounded-lg border border-dashed border-border bg-muted/30 px-6 text-center text-sm text-muted-foreground",
          heightClassName,
          className,
        )}
      >
        Mapbox token missing. Set <code className="mx-1 font-mono text-xs">NEXT_PUBLIC_MAPBOX_TOKEN</code>{" "}
        to enable the Network map.
      </div>
    );
  }

  return (
    <div className={cn("space-y-3", className)}>
      {showToolbar ? (
        <NetworkMapToolbar
          regions={regions}
          selectedRegion={selectedRegion}
          onRegionChange={setRegion}
          layers={layers}
          layerVisibility={layerVisibility}
          onLayerVisibilityChange={setLayerVisible}
          pinCount={visiblePins.length}
        />
      ) : null}

      <div className={cn("relative h-full min-h-0 overflow-hidden rounded-lg border border-border network-map-root", heightClassName)}>
        {visiblePins.length === 0 ? (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-background/70 px-6 text-center text-sm text-muted-foreground backdrop-blur-sm">
            {emptyMessage}
          </div>
        ) : null}

        <Map
          ref={setMapRef}
          mapboxAccessToken={token}
          initialViewState={{ ...DEFAULT_VIEW, ...initialViewState }}
          mapStyle={mapStyle}
          style={{ width: "100%", height: "100%" }}
          interactiveLayerIds={
            cluster ? [CLUSTER_LAYER_ID, UNCLUSTERED_LAYER_ID] : [UNCLUSTERED_LAYER_ID]
          }
          onClick={onClick}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          attributionControl
        >
          <NavigationControl position="top-right" showCompass={false} />

          <Source
            id={PINS_SOURCE_ID}
            type="geojson"
            data={geojson as never}
            cluster={cluster}
            clusterMaxZoom={clusterMaxZoom}
            clusterRadius={clusterRadius}
          >
            {cluster ? (
              <>
                <Layer
                  id={CLUSTER_LAYER_ID}
                  type="circle"
                  filter={["has", "point_count"]}
                  paint={{
                    "circle-color": [
                      "step",
                      ["get", "point_count"],
                      "hsl(32, 95%, 44%)",
                      8,
                      "hsl(32, 90%, 38%)",
                      20,
                      "hsl(24, 85%, 32%)",
                    ],
                    "circle-radius": ["step", ["get", "point_count"], 16, 8, 20, 20, 26],
                    "circle-opacity": 0.92,
                  }}
                />
                <Layer
                  id={CLUSTER_COUNT_LAYER_ID}
                  type="symbol"
                  filter={["has", "point_count"]}
                  layout={{
                    "text-field": ["get", "point_count_abbreviated"],
                    "text-size": 12,
                    "text-font": ["DIN Pro Medium", "Arial Unicode MS Bold"],
                  }}
                  paint={{
                    "text-color": "#ffffff",
                  }}
                />
              </>
            ) : null}
            <Layer
              id={UNCLUSTERED_LAYER_ID}
              type="circle"
              filter={cluster ? ["!", ["has", "point_count"]] : undefined}
              paint={{
                "circle-color": [
                  "match",
                  ["get", "status"],
                  "claimed",
                  "hsl(32, 95%, 44%)",
                  "hsl(215, 16%, 47%)",
                ],
                "circle-radius": 8,
                "circle-stroke-width": 2,
                "circle-stroke-color": "#ffffff",
              }}
            />
          </Source>

          {layers.map((layer) => {
            if (!(layerVisibility[layer.id] ?? layer.visible !== false)) return null;
            if (!layer.data) return null;
            const type = layer.type ?? "fill";
            return (
              <Source key={layer.id} id={`network-layer-${layer.id}`} type="geojson" data={layer.data as never}>
                <Layer
                  id={`network-layer-${layer.id}-paint`}
                  type={type}
                  paint={
                    (layer.paint as never) ??
                    (type === "fill"
                      ? { "fill-color": "hsl(215, 60%, 50%)", "fill-opacity": 0.18 }
                      : type === "line"
                        ? { "line-color": "hsl(215, 60%, 45%)", "line-width": 2 }
                        : { "circle-radius": 5, "circle-color": "hsl(215, 60%, 45%)" })
                  }
                  layout={(layer.layout as never) ?? {}}
                />
              </Source>
            );
          })}

          {selectedPin ? (
            <Popup
              longitude={selectedPin.lng}
              latitude={selectedPin.lat}
              anchor="bottom"
              offset={16}
              closeButton={false}
              closeOnClick={false}
              onClose={() => selectPin(null)}
              maxWidth="320px"
              className="network-map-popup"
            >
              <NetworkMapPinPreview
                pin={selectedPin}
                onClose={() => selectPin(null)}
                ctaLabel={previewCtaLabel}
              />
            </Popup>
          ) : null}

          {/* Anchor marker keeps selected pin visually pinned under the popup */}
          {selectedPin ? (
            <Marker longitude={selectedPin.lng} latitude={selectedPin.lat} anchor="center">
              <span className="block h-3 w-3 rounded-full border-2 border-white bg-highlight shadow" />
            </Marker>
          ) : null}
        </Map>
      </div>
    </div>
  );
}

export type { NetworkMapProps, NetworkMapPin, NetworkMapLayer, NetworkMapViewState } from "./networkMapTypes";
