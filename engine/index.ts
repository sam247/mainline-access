export * from "./types";
export {
  handleCallClick,
  digitsFromPhone,
  type TrackCallClickContext,
} from "./lib/phone/handleCallClick";
export { recordCtaResult, getBestCtaForService, type CtaPerfStats } from "./lib/ctaPerformanceStore";
export { TrackablePhoneLink, type TrackablePhoneLinkProps } from "./components/TrackablePhoneLink";
export { QuoteFormPrimaryCta, type QuoteFormPrimaryCtaProps } from "./components/QuoteFormPrimaryCta";
export { QuoteFormHashHandler } from "./components/QuoteFormHashHandler";
export { getVariantIndex } from "./lib/contentVariants";
export {
  getPageTier,
  getPageType,
  computeEmergencyEligible,
  maybeApplyEmergencyMonetisation,
  pageSeoDataAttrs,
  EMERGENCY_MODE_ENABLED,
  type PageTier,
  type PageType,
  type GetPageTierInput,
  type GetPageTypeInput,
} from "./lib/pageWeighting";
export * from "./utils";
export { buildIntentArticle, buildScenarioArticle, type ScenarioArticleDefinition } from "./utils/scenarioArticle";
export * from "./schema";
export * from "./validation";
export * from "./data/location-neighbours";
export { locations } from "./data/locations";
export * from "./data/projects";

export {
  ResponsiveNavShell,
  MegaMenuContent,
  MobileAccordionMenu,
  NavDropdownLink,
  ResourcesMenu,
  getDefaultResourcesMenuLabels,
  getResourcesMenuFlatLinks,
  isPathActiveForNavigationConfig,
  isPrefixPathActive,
} from "./components/navigation";
export type {
  NavigationConfig,
  NavGroup,
  NavServiceLink,
  NavigationPlanningSection,
  NavLinkCommercialTier,
  ResponsiveNavShellProps,
  ResponsiveNavShellPrimaryLink,
  ResourcesMenuLabels,
  ResourcesMenuProps,
} from "./components/navigation";

export { ScrollToTop } from "./components/ScrollToTop";
export { BreadcrumbNav, type BreadcrumbNavProps, type BreadcrumbItem } from "./components/BreadcrumbNav";
export { LocationContext, type LocationContextProps } from "./components/LocationContext";
export { LocationPage, type LocationPageProps } from "./components/LocationPage";
export { NearbyAreas, type NearbyAreasProps } from "./components/NearbyAreas";
export { SectionIntro } from "./components/SectionIntro";
export { ProcessTimeline } from "./components/ProcessTimeline";
export { TrustReassuranceStrip } from "./components/TrustReassuranceStrip";
export { TrustStrip, type TrustStripProps, type TrustStripItem, type TrustStripIcon } from "./components/TrustStrip";
export { ActionPanel, type ActionPanelProps } from "./components/ActionPanel";
export { HubPage, type HubPageProps, type CrossSection, type PillarGuideLink } from "./components/HubPage";
export { InfoPage, type InfoPageProps, type RelatedPageLink } from "./components/InfoPage";
export { NearMePage, type NearMePageProps } from "./components/NearMePage";
export { PillarGuide, type PillarGuideProps, type PillarGuideSection } from "./components/PillarGuide";
export { MapEmbed, type MapEmbedProps } from "./components/MapEmbed";
export { InspectionCTA, type InspectionCTAProps } from "./components/InspectionCTA";
export { MidContentCTA, type MidContentCTAProps } from "./components/MidContentCTA";
export { ContentRelatedLinks, type ContentRelatedLinksProps } from "./components/ContentRelatedLinks";
export { CTABanner, type CTABannerProps } from "./components/CTABanner";
export { MainlineGroupLinks, type MainlineGroupLinksProps } from "./components/MainlineGroupLinks";
export {
  GroupFooter,
  appendMainlineGroupFooterUtm,
  type GroupFooterProps,
} from "./components/footer/GroupFooter";
export { TrustPoints, type TrustPointsProps } from "./components/home/TrustPoints";
export { HomeTrustCoreBar } from "./components/home/HomeTrustCoreBar";
export { HomepageArticles, type HomepageArticlesProps, type HomepageArticleCard } from "./components/home/HomepageArticles";
export {
  GuidePage,
  type GuidePageProps,
  type GuidePageParagraph,
  type GuidePagePrimaryCta,
  type GuidePageSection,
} from "./components/content/GuidePage";
export { GuidesHubPage, type GuidesHubPageProps, type GuidesHubCard } from "./components/content/GuidesHubPage";
export {
  FlagshipGuidePage,
  GuideProse,
  GuideFigure,
  type FlagshipGuidePageProps,
  type FlagshipGuideSection,
  type FlagshipGuidePrimaryCta,
} from "./components/content/FlagshipGuidePage";
export {
  GuideTable,
  GuideTableBody,
  GuideTableCell,
  GuideTableHead,
  GuideTableHeaderCell,
  GuideTableRow,
} from "./components/content/GuideTables";
export {
  FlagshipGuideRelatedCards,
  type FlagshipGuideRelatedCard,
} from "./components/content/FlagshipGuideRelatedCards";
export {
  FlagshipGuideCommercialCta,
  type FlagshipGuideCommercialCtaProps,
} from "./components/content/FlagshipGuideCommercialCta";
export { GuideExampleCallout, type GuideExampleCalloutProps } from "./components/content/GuideExampleCallout";
export { GuideRiskCallout, type GuideRiskCalloutProps, type GuideRiskCalloutVariant } from "./components/content/GuideRiskCallout";
export {
  GuideComparisonTable,
  type GuideComparisonTableProps,
  type GuideComparisonRow,
} from "./components/content/GuideComparisonTable";
export {
  GuideProjectScenarioCards,
  type GuideProjectScenario,
  type GuideProjectScenarioLink,
} from "./components/content/GuideProjectScenarioCards";
export {
  FlagshipGuideResourceCards,
  type FlagshipGuideResourceCardsProps,
  type FlagshipGuideResourceLink,
} from "./components/content/FlagshipGuideResourceCards";
export { GuideJumpNav, type GuideJumpNavItem } from "./components/content/GuideJumpNav";
export {
  GuideContentPanel,
  type GuideContentPanelVariant,
} from "./components/content/GuideContentPanel";
export { GuideProcessFlow, type GuideProcessFlowProps } from "./components/content/GuideProcessFlow";
export { FeaturedGuide, type FeaturedGuideProps } from "./components/content/FeaturedGuide";
export {
  GuideCollectionSection,
  type GuideCollectionSectionProps,
  type GuideCollectionEntry,
} from "./components/content/GuideCollectionSection";
export {
  CommercialHubHero,
  type CommercialHubHeroProps,
} from "./components/content/CommercialHubHero";
export {
  commercialPageContainer,
  commercialHeroSection,
  commercialHeroTitle,
  commercialBodySection,
  commercialBodyStack,
  commercialProseLead,
} from "./components/content/commercialPageLayout";
export {
  CommercialGuidesResourceHub,
  type CommercialGuidesResourceHubProps,
} from "./components/content/CommercialGuidesResourceHub";
export {
  ContentResourceHub,
  type ContentResourceHubProps,
  type ContentResourceHubSection,
  type ContentResourceHubPrimaryCta,
} from "./components/content/ContentResourceHub";
export {
  GroundworksCostHubPage,
  type GroundworksCostHubPageProps,
  type CostRangeCard,
  type TypicalProjectCostCard,
} from "./components/content/GroundworksCostHubPage";
export {
  GroundworksBudgetScenarioCards,
  GroundworksCostComparisonTable,
  GroundworksCostImpactGrid,
  GroundworksCostGuidesPromo,
  GroundworksCostQuoteCta,
  GroundworksFeasibilityChecklist,
  GroundworksTypicalProjectCostCards,
  type BudgetScenarioCard,
  type CostComparisonRow,
  type CostImpactCard,
  type CostImpactLevel,
} from "./components/content/GroundworksCostHubSections";
export { GroundworksCostCalculator, type GroundworksCostCalculatorProps } from "./components/tools/GroundworksCostCalculator";
export {
  estimateGroundworksBudget,
  GROUNDWORKS_COST_CALCULATOR_DISCLAIMER,
  GROUND_CONDITIONS_OPTIONS,
  GROUNDWORKS_PROJECT_SIZE_OPTIONS,
  GROUNDWORKS_PROJECT_TYPE_OPTIONS,
  SITE_ACCESS_OPTIONS,
  UTILITY_DIVERSIONS_OPTIONS,
  type CostBreakdownLine,
  type GroundConditions,
  type GroundworksCostCalculatorInput,
  type GroundworksCostCalculatorResult,
  type SiteAccess,
  type UtilityDiversions,
} from "./tools/groundworksCostCalculatorLogic";
export { FooterServiceAreaGroups, type FooterServiceAreaGroupsProps } from "./components/FooterServiceAreaGroups";
export { ServiceAreasHub, type ServiceAreasHubProps } from "./components/ServiceAreasHub";
export {
  ServiceAreasDirectory,
  type ServiceAreasDirectoryProps,
} from "./components/ServiceAreasDirectory";
export {
  buildServiceAreasDirectoryRegions,
  type ServiceAreasDirectoryRegion,
} from "./data/serviceAreasDirectory";
export { UkCoverageMap, UK_COVERAGE_MAP_REGIONS, type UkCoverageMapRegion } from "./components/UkCoverageMap";
export {
  NetworkMap,
  NetworkMapPinPreview,
  NetworkMapToolbar,
  filterPinsByRegion,
  jitterCoordinate,
  pinsToGeoJson,
  uniqueRegionsFromPins,
  type NetworkMapLayer,
  type NetworkMapPin,
  type NetworkMapPinStatus,
  type NetworkMapProps,
  type NetworkMapViewState,
} from "./components/maps";
export { ProblemCTA, type ProblemCTAProps } from "./components/ProblemCTA";
export { ProblemPage, type ProblemPageProps } from "./components/ProblemPage";
export {
  ProblemPreviewSection,
  type ProblemPreviewSectionProps,
  type ProblemPreviewItem,
} from "./components/ProblemPreviewSection";
export { ProjectCardWithLinks, type ProjectCardWithLinksProps, type ProjectForCard } from "./components/ProjectCardWithLinks";
export { ProjectDetailPage, type ProjectDetailPageProps } from "./components/ProjectDetailPage";
export { RelatedLinks, type RelatedLinksProps } from "./components/RelatedLinks";
export { ServiceImageGallery, type ServiceImageGalleryProps } from "./components/ServiceImageGallery";
export { ServiceDetailContent, type ServiceDetailContentProps, type SymptomLink } from "./components/ServiceDetailContent";
export {
  ArticleDetailPage,
  type ArticleDetailPageProps,
  type ArticleDetailData,
  type ArticleFaq,
  type ArticleIntent,
  type ArticleSection,
} from "./components/ArticleDetailPage";
export {
  TopicLocationPage,
  type TopicLocationPageProps,
  type TopicLocationProcessStep,
} from "./components/TopicLocationPage";
export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent } from "./components/ui/card";
