import { SchemaMarkup } from "../../schema/SchemaMarkup";
import type { CompanyInfo } from "../../types";
import { cn } from "../../utils/cn";
import { FeaturedGuide, type FeaturedGuideProps } from "./FeaturedGuide";
import { GuideCollectionSection, type GuideCollectionSectionProps } from "./GuideCollectionSection";
import { CommercialHubHero } from "./CommercialHubHero";
import { commercialBodySection, commercialBodyStack, commercialPageContainer } from "./commercialPageLayout";

export type CommercialGuidesResourceHubProps = {
  h1: string;
  intro: string;
  audienceLine: string;
  featured: FeaturedGuideProps;
  collections: readonly GuideCollectionSectionProps[];
  companyInfo: CompanyInfo;
  baseUrl: string;
  path?: string;
  className?: string;
};

export function CommercialGuidesResourceHub({
  h1,
  intro,
  audienceLine,
  featured,
  collections,
  companyInfo,
  baseUrl,
  path = "/guides",
  className,
}: CommercialGuidesResourceHubProps) {
  const crumbs = [
    { name: "Home", url: "/" },
    { name: "Guides", url: path },
  ];
  const metaDescription = [intro, audienceLine].filter(Boolean).join(" ").slice(0, 160);

  return (
    <>
      <SchemaMarkup
        type="Article"
        companyInfo={companyInfo}
        baseUrl={baseUrl}
        data={{
          title: h1,
          description: metaDescription,
          url: path,
        }}
      />
      <SchemaMarkup
        type="BreadcrumbList"
        companyInfo={companyInfo}
        baseUrl={baseUrl}
        data={{ breadcrumbs: crumbs }}
      />

      <CommercialHubHero crumbs={crumbs} title={h1} intro={intro} audienceLine={audienceLine} />

      <section className={cn(commercialBodySection, className)}>
        <div className={commercialBodyStack}>
          <div className={commercialPageContainer}>
            <FeaturedGuide {...featured} />
          </div>
          {collections.map((collection) => (
            <div key={collection.title} className={commercialPageContainer}>
              <GuideCollectionSection {...collection} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
