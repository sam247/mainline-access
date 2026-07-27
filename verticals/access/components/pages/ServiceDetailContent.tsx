import { services, locations } from "@/lib/data";
import { getHeroImage } from "@/lib/images";
import { verticalConfig, partnerBaseUrl, partnerTopographicalSurveyPath } from "@/config";
import { ServiceDetailContent as EngineServiceDetailContent } from "engine";

const serviceSymptomLinks: Record<string, { slug: string; path: string; title: string }[]> = {
  "access-control-systems": [
    { slug: "access-control-system-cost", path: "/access-problems/access-control-system-cost", title: "Access control system cost" },
  ],
  "commercial-cctv": [
    { slug: "commercial-cctv-installation-cost", path: "/access-problems/commercial-cctv-installation-cost", title: "Commercial CCTV installation cost" },
    { slug: "how-many-cameras-for-commercial-building", path: "/access-problems/how-many-cameras-for-commercial-building", title: "How many cameras for commercial building" },
  ],
  "door-entry-intercoms": [
    { slug: "access-control-system-cost", path: "/access-problems/access-control-system-cost", title: "Access and entry system cost" },
  ],
};

const serviceFaqs: Record<string, { question: string; answer: string }[]> = {
  "access-control-systems": [
    { question: "How much does access control cost?", answer: "Costs depend on the number of doors, reader type (card, fob, biometric) and integration needs. We provide fixed-price quotes after a site survey." },
    { question: "Can you integrate with our existing system?", answer: "Yes. We integrate with major access and building management systems where possible and recommend upgrades when needed." },
    { question: "Do you offer maintenance?", answer: "Yes. We offer planned maintenance and 24/7 support for contract clients." },
  ],
  "commercial-cctv": [
    { question: "How much does commercial CCTV cost?", answer: "Costs depend on camera count, resolution, recording and remote viewing. We quote after a site survey." },
    { question: "Do you provide remote viewing?", answer: "Yes. We configure secure remote viewing and can integrate with your existing network." },
    { question: "Is IP CCTV a separate service?", answer: "No. IP is the default technology within our Commercial CCTV Systems practice—not a separate L2 service." },
    { question: "What areas do you cover?", answer: "We install CCTV across London, the M25 belt and the Home Counties for commercial and public-sector sites." },
  ],
  "data-cabling": [
    { question: "Do you certify structured cabling?", answer: "Yes. We install, test and certify Cat6/Cat6A and fibre runs and provide handover documentation." },
    { question: "Do you install PoE for CCTV and access?", answer: "Yes. PoE infrastructure for cameras and readers is part of our Data Cabling pillar." },
  ],
  "perimeter-security": [
    { question: "What types of perimeter detection do you install?", answer: "We install PIR, beam detection, fence sensors and boundary CCTV, plus gates, barriers and bollards tailored to your site." },
    { question: "Do you cover vehicle access and gates?", answer: "Yes. Vehicle gates, barriers and turnstiles sit under Perimeter Security—not Access Control credentials." },
  ],
  "door-entry-intercoms": [
    { question: "How is door entry different from access control?", answer: "Door entry owns visitor calling and panels. Access Control owns credentials and permissions after the door decision." },
    { question: "Do you install video and GSM intercoms?", answer: "Yes. We specify audio, video, GSM and wireless panels for commercial and multi-tenant sites." },
  ],
};

interface ServiceDetailContentProps {
  service: (typeof services)[number];
}

export default function ServiceDetailContent({ service }: ServiceDetailContentProps) {
  const symptomLinks = serviceSymptomLinks[service.slug] ?? [];
  const faqs = serviceFaqs[service.slug] ?? [];
  const heroImageSrc = getHeroImage({ serviceSlug: service.slug });

  return (
    <EngineServiceDetailContent
      service={service}
      services={services}
      locations={locations}
      verticalConfig={verticalConfig}
      heroImageSrc={heroImageSrc}
      contactPath="/contact"
      servicesPath="/services"
      servicePageHref={(slug) => `/${slug}`}
      locationLinkPath={(slug, id) => `/${slug}/${id}`}
      symptomLinks={symptomLinks}
      faqs={faqs}
      overviewImage={{ src: heroImageSrc, alt: `${service.title} – ${verticalConfig.siteName}` }}
      firstCtaMessage="Need a security system quote or site survey? We provide free, no-obligation consultations."
      firstCtaButtonText="Request Security Consultation"
      firstCtaButtonLink="/contact"
      secondCtaHeading="Get a Security Quote"
      secondCtaBody="Contact us for a no-obligation quote or site survey. We'll assess your requirements and recommend access control, CCTV, door entry, perimeter or data cabling options."
      secondCtaButtonText="Request a Quote"
      overviewExtra={
        <>
          <p className="mb-4 text-sm text-muted-foreground">
            Large commercial security installations often require a{" "}
            <a
              href={`${partnerBaseUrl}${partnerTopographicalSurveyPath}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline-offset-4 hover:underline"
            >
              topographical survey
            </a>{" "}
            before detailed design.
          </p>
        </>
      }
    />
  );
}
