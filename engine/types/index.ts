import type { MainlineDivisionId } from "../data/mainline-group";

export type { SeoMetadata } from "./seo-metadata";

export interface CompanyInfo {
  name: string;
  phone: string;
  email: string;
  address: string;
  hours: string;
  social?: {
    linkedin?: string;
    twitter?: string;
    facebook?: string;
  };
  aggregateRating?: {
    ratingValue: number;
    reviewCount: number;
    bestRating?: number;
  };
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  /** Optional singular form for metadata and H1 (e.g. "CCTV Drain Survey"). Falls back to title. */
  titleSingular?: string;
  shortDescription: string;
  description: string;
  benefits: string[];
  process: string[];
  contextualOpening?: string;
  whenNeeded?: string;
  workInvolves?: string;
  costComplexity?: string;
  typicalUseCases?: string[];
  processStepsDetailed?: Array<{ title: string; outcome: string }>;
  icon: string;
}

export interface Location {
  id: string;
  name: string;
  area: string;
  lat: number;
  lng: number;
  nearbyTowns?: string[];
  propertyTypes?: string;
}

export interface LocationPageSupplementalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface HubData {
  category: string;
  basePath: string;
  title: string;
  subtitle: string;
  metaDescription: string;
}

export interface InfoPageData {
  slug: string;
  title: string;
  metaDescription: string;
  intro: string;
  signs: string[];
  diagnosis: string;
  resolution: string;
  ctaText: string;
  relatedServices: string[];
  relatedPages?: { slug: string; category: string; title: string }[];
  contextualOpening?: string;
  whenNeeded?: string;
  workInvolves?: string;
  costComplexity?: string;
  typicalUseCases?: string[];
  processStepsDetailed?: Array<{ title: string; outcome: string }>;
  /** Optional in-content link to a topic×location page for crawl flow (e.g. guide → topic-location). */
  topicLocationLink?: { href: string; linkText: string };
  /** Optional in-content link to a service×location page for crawl flow (e.g. guide → service-location). */
  serviceLocationLink?: { href: string; linkText: string };
  /** Optional additional service×location links for early in-content local relevance. */
  additionalServiceLocationLinks?: { href: string; linkText: string }[];
}

/** Single homepage trust row; icon is a Lucide icon name supported by TrustPoints (e.g. Shield, Users). */
export interface HomepageTrustPoint {
  icon: string;
  title: string;
  description: string;
}

/** Exactly six trust points for the homepage TrustPoints block. */
export type HomepageTrustPointsSix = readonly [
  HomepageTrustPoint,
  HomepageTrustPoint,
  HomepageTrustPoint,
  HomepageTrustPoint,
  HomepageTrustPoint,
  HomepageTrustPoint,
];

export interface VerticalConfig {
  /** Identifier for analytics, reporting, and cross-vertical linking (Mainline division id). */
  verticalId: MainlineDivisionId;
  siteName: string;
  baseUrl: string;
  primaryService?: string;
  industry?: string;
  /** Deterministic A/B copy pool for primary quote CTAs (see getCtaVariant). */
  ctaVariants: readonly string[];
  /** Optional label for problem/guide hub breadcrumb (e.g. "Drain Problems", "Access Problems"). Falls back to "Problems" in ProblemPage. */
  problemLabel?: string;
  companyInfo: CompanyInfo;
  /** Per-service list of "types" for Service Detail "Types of {Service Name}" section. Key = service slug. */
  serviceTypesBySlug?: Record<string, string[]>;
  /** Override for "Industries We Work With" section. If absent, engine uses a default list. */
  industries?: string[];
  /** Optional list for "Trusted Systems and Equipment" section (e.g. manufacturers, product lines). */
  trustedEquipment?: string[];
  /** Short label for sidebar "Related X Services" (e.g. "Drain" → "Related Drain Services"). Falls back to siteName. */
  relatedServicesLabel?: string;
  /** Optional intro paragraphs for service detail sections (before each list). ~40–80 words each. */
  sectionIntros?: {
    types?: string;
    process?: string;
    industries?: string;
    benefits?: string;
  };
  /** Intro paragraph for in-content "Related X Services" section (after Benefits). */
  relatedServicesIntro?: string;
  /** Intro paragraph for in-content "X by Location" subsection. If absent, a generic fallback can be used. */
  relatedLocationsIntro?: string;
  /** Template for location page context paragraph (60–100 words). Placeholders: {serviceTitle}, {locationName}, {area}, {nearbyTowns}. */
  locationContextTemplate?: string;
  /** Optional 1–2 cross-vertical links for blog/content related blocks (e.g. partner site). */
  crossVerticalLinks?: { label: string; url: string }[];
  /** Optional suffix for generated image alt when no location (e.g. "drainage service", "drainage inspection"). */
  imageAltNoLocationSuffix?: string;
  /** Exactly six items for the shared homepage TrustPoints section. */
  homepageTrustPoints: HomepageTrustPointsSix;
  /** Optional copy for project detail sidebar surfaces. */
  projectPageSidebar?: {
    ctaHeading: string;
    ctaSupportText: string;
    trustLine: string;
  };
  /** Optional copy for blog detail sidebar surfaces. */
  blogPageSidebar?: {
    ctaHeading: string;
    ctaSupportText: string;
    trustLine: string;
  };
}

export interface ProblemData {
  slug: string;
  title: string;
  causes: string;
  howFixed: string;
  whenToCall: string;
  relatedServiceSlugs: string[];
  ctaMessage: string;
  contextualOpening?: string;
  whenNeeded?: string;
  workInvolves?: string;
  costComplexity?: string;
  typicalUseCases?: string[];
  processStepsDetailed?: Array<{ title: string; outcome: string }>;
  /** Optional: plain-language troubleshooting steps (paragraph or short list). */
  quickChecks?: string;
  /** Optional: when the issue may indicate collapse or severe blockage. */
  seriousSigns?: string;
}
