import type { NavigationConfig } from "engine/components/navigation";

export const navigationConfig: NavigationConfig = {
  viewAllServicesHref: "/services",
  viewAllServicesLabel: "View All Services",
  serviceGroups: [
    {
      title: "Security systems",
      links: [
        { href: "/access-control-systems", label: "Access control systems" },
        { href: "/commercial-cctv", label: "Commercial CCTV systems" },
        { href: "/door-entry-intercoms", label: "Door entry systems" },
      ],
    },
    {
      title: "Perimeter & infrastructure",
      links: [
        { href: "/perimeter-security", label: "Perimeter security" },
        { href: "/data-cabling", label: "Data cabling" },
      ],
    },
  ],
};
