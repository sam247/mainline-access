import type { NavigationConfig } from "engine/components/navigation";

/**
 * Header mega menu: Access pillars and commercial landings in columns;
 * guide hubs sit in {@link NavigationConfig.planningSection}.
 */
export const navigationConfig: NavigationConfig = {
  viewAllServicesHref: "/services",
  viewAllServicesLabel: "View all services",
  megaMenuVariant: "tight",
  sortCommercialFirst: true,
  servicesCredibilityPanel: {
    eyebrow: "WHY MAINLINE ACCESS",
    items: [
      {
        title: "Five commercial pillars",
        description:
          "Access control, CCTV, door entry, perimeter and data cabling — scoped as one accountable delivery team.",
      },
      {
        title: "London, M25 & Home Counties",
        description: "Survey, design and install support across commercial and public-sector sites.",
      },
      {
        title: "Integration-ready systems",
        description: "Works with major brands, BMS platforms and legacy building systems where required.",
      },
      {
        title: "Programme-led delivery",
        description: "Installations planned around access windows, compliance and live-site constraints.",
      },
    ],
    ctaLabel: "View company profile",
    ctaHref: "/about",
  },
  serviceGroups: [
    {
      title: "Access & entry",
      links: [
        {
          href: "/access-control-systems",
          label: "Access Control Systems",
          commercialTier: "primary",
        },
        {
          href: "/door-entry-intercoms",
          label: "Door Entry & Intercoms",
          commercialTier: "primary",
        },
        {
          href: "/access-control-guides",
          label: "Access control guides",
        },
        {
          href: "/door-entry-guides",
          label: "Door entry guides",
        },
      ],
    },
    {
      title: "Surveillance & perimeter",
      links: [
        {
          href: "/commercial-cctv",
          label: "Commercial CCTV Systems",
          commercialTier: "primary",
        },
        {
          href: "/perimeter-security",
          label: "Perimeter Security",
          commercialTier: "primary",
        },
        {
          href: "/cctv-installation",
          label: "CCTV installation",
        },
        {
          href: "/cctv-guides",
          label: "CCTV guides",
        },
        {
          href: "/cctv-problems",
          label: "CCTV problems",
        },
        {
          href: "/perimeter-security-guides",
          label: "Perimeter security guides",
        },
      ],
    },
    {
      title: "Infrastructure & upgrades",
      links: [
        {
          href: "/data-cabling",
          label: "Data Cabling",
          commercialTier: "primary",
        },
        {
          href: "/data-cabling-guides",
          label: "Data cabling guides",
        },
        {
          href: "/security-upgrades",
          label: "Security system upgrades",
        },
        {
          href: "/companies-cost",
          label: "Security cost guidance",
        },
      ],
    },
  ],
  planningSection: {
    title: "Guides & planning",
    links: [
      { href: "/guides", label: "Security guides hub" },
      { href: "/access-control-systems-near-me", label: "Access control near me" },
      { href: "/service-areas", label: "Service areas" },
      { href: "/industries", label: "Industries we serve" },
    ],
  },
  footerCtas: [{ href: "/guides", label: "View security guides & project planning" }],
};
