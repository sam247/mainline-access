/**
 * Platform map types for interactive Network maps (Mapbox).
 * Vertical-agnostic — feed pins/layers from any catalog.
 */

export type NetworkMapPinStatus = "claimed" | "unclaimed" | string;

export type NetworkMapPin = {
  /** Stable feature id (slug or UUID). */
  id: string;
  title: string;
  /** Short line under the title (e.g. region or trade). */
  subtitle?: string;
  description?: string;
  lng: number;
  lat: number;
  /** Profile / detail URL opened from the preview CTA. */
  href: string;
  /** Optional secondary CTA (e.g. claim profile). */
  secondaryHref?: string;
  secondaryCtaLabel?: string;
  /** Optional region key used by the region filter. */
  region?: string;
  status?: NetworkMapPinStatus;
  /** Extra properties copied onto the GeoJSON feature. */
  properties?: Record<string, string | number | boolean | null | undefined>;
};

export type NetworkMapGeoJson = {
  type: "FeatureCollection";
  features: Array<{
    type: "Feature";
    id?: string | number;
    geometry: {
      type: string;
      coordinates: unknown;
    };
    properties?: Record<string, unknown> | null;
  }>;
};

/**
 * Optional overlay layers for future expansion (territories, heatmaps, etc.).
 * When `visible` is false the layer is omitted from the map.
 */
export type NetworkMapLayer = {
  id: string;
  label: string;
  visible?: boolean;
  /** GeoJSON FeatureCollection for the layer source. */
  data?: NetworkMapGeoJson;
  /** Mapbox layer type. Defaults to "fill". */
  type?: "fill" | "line" | "circle" | "symbol";
  paint?: Record<string, unknown>;
  layout?: Record<string, unknown>;
};

export type NetworkMapViewState = {
  longitude: number;
  latitude: number;
  zoom: number;
  bearing?: number;
  pitch?: number;
};

export type NetworkMapProps = {
  pins: NetworkMapPin[];
  /** Mapbox access token. Defaults to `process.env.NEXT_PUBLIC_MAPBOX_TOKEN`. */
  accessToken?: string;
  /** Enable Mapbox clustering. Default true. */
  cluster?: boolean;
  clusterMaxZoom?: number;
  clusterRadius?: number;
  /** Region filter options. Derived from pins when omitted. */
  regions?: string[];
  /** Controlled region filter (`null` / `"all"` = no filter). */
  selectedRegion?: string | null;
  onRegionChange?: (region: string | null) => void;
  /** Uncontrolled initial region. */
  initialRegion?: string | null;
  /** Future overlay layers (toggled in the toolbar). */
  layers?: NetworkMapLayer[];
  onLayerVisibilityChange?: (layerId: string, visible: boolean) => void;
  initialViewState?: Partial<NetworkMapViewState>;
  mapStyle?: string;
  className?: string;
  heightClassName?: string;
  previewCtaLabel?: string;
  emptyMessage?: string;
  /** Called when a pin preview opens. */
  onPinSelect?: (pin: NetworkMapPin | null) => void;
  /** Focus / select a pin from an external list (e.g. directory sidebar). */
  activePinId?: string | null;
  /** Hide the region/layer toolbar (useful inside split layouts). */
  showToolbar?: boolean;
};
