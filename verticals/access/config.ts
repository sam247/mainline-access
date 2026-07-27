import { companyInfo } from "@/lib/data";
import type { VerticalConfig, HomepageTrustPointsSix } from "engine";
import { getMainlineDivisionBaseUrl } from "engine/data/mainline-group";

const homepageTrustPoints: HomepageTrustPointsSix = [
  { icon: "Shield", title: "Commercial-grade security", description: "Access, CCTV and perimeter systems designed for real-world sites." },
  { icon: "Users", title: "Single point of contact", description: "Survey, design, install and handover managed by one accountable team." },
  { icon: "BadgeCheck", title: "Proven integration", description: "Works with major brands, BMS and legacy building systems." },
  { icon: "Clock", title: "Programme-led delivery", description: "Installations planned around access, compliance and your milestones." },
  { icon: "Wrench", title: "Ongoing support", description: "Maintenance, documentation and updates when your needs change." },
  { icon: "Headphones", title: "Sector experience", description: "Hospitals, data centres, warehouses and offices across London, the M25 and the Home Counties." },
];

/** Partner site for cross-vertical linking (Surveys — operating group). */
export const partnerBaseUrl = getMainlineDivisionBaseUrl("surveys");
export const partnerTopographicalSurveyPath = "/services/topographical-survey";

const serviceTypesBySlug: Record<string, string[]> = {
  "access-control-systems": ["Card and fob access", "Keypad entry", "Biometric readers", "Intercom and video entry", "Integration with building systems"],
  "commercial-cctv-installation": ["Fixed and PTZ cameras", "Indoor and outdoor", "NVR and cloud recording", "Remote viewing and analytics"],
  "ip-camera-systems": ["PoE and wireless IP cameras", "4K and megapixel", "VMS integration", "Edge and cloud recording"],
  "perimeter-security-systems": ["PIR and beam detection", "Fence and boundary sensors", "Outdoor CCTV", "Alarm and monitoring integration"],
  "security-system-integration": ["Access with CCTV", "Single platform monitoring", "Intruder and fire integration", "BMS and legacy system integration"],
};

export const verticalConfig: VerticalConfig = {
  verticalId: "access",
  siteName: "Mainline Access",
  imageAltNoLocationSuffix: "security service",
  baseUrl: "https://mainlineaccess.co.uk",
  primaryService: "Access Control Systems",
  industry: "Commercial access control and security systems",
  ctaVariants: [
    "Get a security quote",
    "Secure your property",
    "Speak to a security specialist",
  ] as const,
  problemLabel: "Access Problems",
  relatedServicesLabel: "Access",
  serviceTypesBySlug,
  industries: ["Hospitals", "Data centres", "Warehouses", "Office buildings", "Manufacturing sites", "Commercial property"],
  trustedEquipment: ["Major access control brands", "CCTV and VMS platforms", "Intruder and fire systems", "Building management integration"],
  sectionIntros: {
    types: "Security and access solutions can include access control, CCTV, perimeter detection and integration with existing systems. We specify and install the right combination for your site, from single-door systems to multi-site platforms.",
    process: "We work from initial site survey and design through to installation, commissioning and handover. You get a single point of contact, clear documentation and support so your systems perform as specified.",
    industries: "We install and maintain security systems for a wide range of sectors. From offices and retail to healthcare, data centres and industrial sites, we tailor solutions to each environment and compliance need.",
    benefits: "A single supplier for access and security simplifies procurement and support. We deliver on programme, integrate with major brands and building systems, and provide ongoing maintenance and documentation.",
  },
  relatedServicesIntro:
    "Security and access solutions can include access control, CCTV, perimeter detection and integration with existing systems. In addition to the service above, we offer the following so you can find the right combination for your site.",
  relatedLocationsIntro:
    "We install and maintain security systems across London, the M25 belt, Hertfordshire, Bedfordshire, Buckinghamshire and Oxfordshire. Select an area below for local information and contact options.",
  crossVerticalLinks: [
    { label: "Topographical surveys", url: `${partnerBaseUrl}${partnerTopographicalSurveyPath}` },
  ],
  locationContextTemplate:
    "We provide {serviceTitle} across {locationName} and the {area} region for commercial and public-sector sites. Our engineers install and maintain access control, CCTV and integrated security systems throughout the area, including in {nearbyTowns}. Contact us for a free site survey and quote for your project in or around {locationName}.",
  companyInfo: {
    name: companyInfo.name,
    phone: companyInfo.phone,
    email: companyInfo.email,
    address: companyInfo.address,
    hours: companyInfo.hours,
    social: companyInfo.social,
    aggregateRating: {
      ratingValue: 4.9,
      reviewCount: 120,
      bestRating: 5,
    },
  },
  homepageTrustPoints,
  projectPageSidebar: {
    ctaHeading: "Get a security quote",
    ctaSupportText: "Share the site, system scope, and programme and we will price the right security package.",
    trustLine: "Used by facilities managers, developers and commercial teams",
  },
  blogPageSidebar: {
    ctaHeading: "Get a security quote",
    ctaSupportText: "Tell us the site, risk, and operational issue and we will recommend the right security scope.",
    trustLine: "Used by facilities managers, developers and commercial teams",
  },
};
