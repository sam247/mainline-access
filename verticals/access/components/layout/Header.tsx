"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { ResourcesMenu } from "engine/components/navigation/ResourcesMenu";
import {
  getAccessResourcesMenuFlatLinks,
  getAccessResourcesMenuLabels,
} from "@/lib/resourcesMenu";
import {
  NavDropdownLink,
  ResponsiveNavShell,
  TrackablePhoneLink,
  QuoteFormPrimaryCta,
  isPrefixPathActive,
} from "engine";
import { cn } from "@/lib/utils";
import { industries } from "@/data/industries";
import { navigationConfig } from "@/lib/navigationGroups";
import { verticalConfig } from "@/config";

const resourceLabels = getAccessResourcesMenuLabels(verticalConfig.siteName);
const mobileResourceLinks = getAccessResourcesMenuFlatLinks(verticalConfig.siteName);
const industriesMobileLinks = [
  { href: "/industries", label: "All industries" },
  ...industries.map((industry) => ({
    href: `/industries/${industry.slug}`,
    label: industry.title,
  })),
];
const companyLinks = [
  { href: "/about", label: "About Us" },
  { href: "/projects", label: "Projects" },
  { href: "/service-areas", label: "Coverage Areas" },
  { href: "/contractors", label: "Become a Delivery Partner" },
  { href: "/contact", label: "Contact" },
];
const HEADER_LOGO_WIDTH = 210;

const Header = () => {
  const pathname = usePathname();
  const headerQuoteSeed = `${verticalConfig.verticalId}-header-${pathname && pathname.length > 0 ? pathname : "/"}`;

  const phoneContext = {
    page: pathname ?? "",
    voiceWebhookPath: "/api/twilio/voice",
    vertical: verticalConfig.verticalId,
  };

  const industriesNavActive = isPrefixPathActive(pathname, "/industries");
  const companyNavActive = companyLinks.some((item) => isPrefixPathActive(pathname, item.href));

  const desktopCTAs = (
    <>
      <Button variant="highlight" size="default" asChild>
        <TrackablePhoneLink
          phone={verticalConfig.companyInfo.phone}
          vertical={verticalConfig.verticalId}
          serviceSlug={null}
          locationSlug={null}
          source="header"
          context={phoneContext}
          className="inline-flex items-center justify-center gap-2"
        >
          <Phone className="h-4 w-4" />
          Call Now
        </TrackablePhoneLink>
      </Button>
      <QuoteFormPrimaryCta
        contactPath="/contact"
        variant="default"
        size="default"
        ctaText="Get a security quote"
        ctaSeed={headerQuoteSeed}
      >
        Get a security quote
      </QuoteFormPrimaryCta>
    </>
  );

  return (
    <ResponsiveNavShell
      logo={
        <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="Mainline Access home">
          <Image
            src="/logo_black.svg"
            alt="Mainline Access"
            width={HEADER_LOGO_WIDTH}
            height={24}
            className="h-6 w-[210px] object-contain object-left"
            priority
          />
        </Link>
      }
      navigationConfig={navigationConfig}
      pathname={pathname}
      mobileResourceLinks={mobileResourceLinks}
      desktopCTAs={desktopCTAs}
      mobileFooterCTAs={(closeMenu) => (
        <>
          <Button variant="highlight" size="default" asChild className="w-full">
            <TrackablePhoneLink
              phone={verticalConfig.companyInfo.phone}
              vertical={verticalConfig.verticalId}
              serviceSlug={null}
              locationSlug={null}
              source="header"
              context={phoneContext}
              className="inline-flex items-center justify-center gap-2"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </TrackablePhoneLink>
          </Button>
          <QuoteFormPrimaryCta
            contactPath="/contact"
            variant="default"
            size="default"
            className="w-full"
            ctaText="Get a security quote"
            ctaSeed={headerQuoteSeed}
            onAfterNavigate={closeMenu}
          >
            Get a security quote
          </QuoteFormPrimaryCta>
        </>
      )}
      sectorsTriggerLabel="Industries"
      sectorsPathPrefix="/industries"
      sectorsDesktopMenu={
        <NavigationMenu delayDuration={180}>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger
                className={cn(
                  "bg-transparent text-muted-foreground hover:text-primary",
                  industriesNavActive && "text-primary",
                )}
              >
                Industries
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="w-[min(100vw-2rem,420px)] p-4">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Markets & environments
                  </p>
                  <ul className="grid max-h-[min(70vh,28rem)] gap-0.5 overflow-y-auto overscroll-y-contain pr-1">
                    {industries.map((industry) => (
                      <li key={industry.slug}>
                        <NavDropdownLink href={`/industries/${industry.slug}`}>
                          {industry.title}
                        </NavDropdownLink>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/industries"
                    className="mt-3 inline-block text-sm font-semibold text-primary hover:underline"
                  >
                    View all industries →
                  </Link>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      }
      sectorsMobileLinks={industriesMobileLinks}
      resourcesDesktopMenu={
        <NavigationMenu delayDuration={180}>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger className="bg-transparent text-muted-foreground hover:text-primary">
                Resources
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ResourcesMenu
                  labels={resourceLabels}
                  costHref="/companies-cost"
                />
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      }
      companyDesktopMenu={
        <NavigationMenu delayDuration={180}>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger
                className={cn(
                  "bg-transparent text-muted-foreground hover:text-primary",
                  companyNavActive && "text-primary",
                )}
              >
                Company
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="w-[min(100vw-2rem,320px)] p-4">
                  <ul className="grid gap-0.5">
                    {companyLinks.map((item) => (
                      <li key={item.href}>
                        <NavDropdownLink href={item.href}>{item.label}</NavDropdownLink>
                      </li>
                    ))}
                  </ul>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      }
      companyMobileLinks={companyLinks}
    />
  );
};

export default Header;
