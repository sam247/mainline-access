import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { companyInfo, services, locations } from "@/lib/data";
import { verticalConfig } from "@/config";
import TrackableEmailLink from "@/components/ui/TrackableEmailLink";
import { FooterServiceAreaGroups, GroupFooter, TrackablePhoneLink, getServiceUrl } from "engine";
import { footerGroupLinks, footerGroupSectionLabel } from "@/lib/groupPresence";
import { industries } from "@/data/industries";

const FOOTER_LOGO_WIDTH = 210;

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal pb-14 text-neutral-50">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:gap-8 md:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
          {/* Company Info */}
          <div className="pr-0 lg:pr-4">
            <div className="mb-4 flex items-center gap-2">
              <Image
                src="/logo_white.svg"
                alt="Mainline Access"
                width={FOOTER_LOGO_WIDTH}
                height={24}
                className="h-5 w-[175px] object-contain object-left sm:h-6 sm:w-[210px]"
              />
            </div>
            <p className="mb-6 text-sm text-neutral-300">
              Access control, CCTV and integrated security systems for commercial and public-sector sites across London, the M25 and the Home Counties.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-neutral-400" />
                <span className="text-sm text-neutral-300">{companyInfo.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-neutral-400" />
                <TrackableEmailLink
                  email={companyInfo.email}
                  sourceVertical={verticalConfig.verticalId}
                  sourcePagePath="/"
                  className="text-sm text-neutral-300 transition-colors hover:text-white"
                >
                  {companyInfo.email}
                </TrackableEmailLink>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-neutral-400" />
                <TrackablePhoneLink
                  phone={companyInfo.phone}
                  vertical={verticalConfig.verticalId}
                  pagePath="/"
                  source="footer"
                  className="text-sm text-neutral-300 transition-colors hover:text-white"
                >
                  {companyInfo.phone || "Call us"}
                </TrackablePhoneLink>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-neutral-400" />
                <span className="text-sm text-neutral-300">{companyInfo.hours}</span>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 font-display text-lg font-semibold">Our Services</h3>
            <ul className="space-y-2">
              {services.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link href={getServiceUrl(service.slug)} className="text-sm text-neutral-300 transition-colors hover:text-white">
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="text-sm font-medium text-neutral-300 transition-colors hover:text-white">
                  View All →
                </Link>
              </li>
            </ul>
          </div>

          {/* Guides & Resources */}
          <div>
            <h3 className="mb-4 font-display text-lg font-semibold">Guides & Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/guides" className="text-sm text-neutral-300 transition-colors hover:text-white">
                  Security Guides
                </Link>
              </li>
              <li>
                <Link href="/cctv-guides" className="text-sm text-neutral-300 transition-colors hover:text-white">
                  CCTV Guides
                </Link>
              </li>
              <li>
                <Link href="/access-control-guides" className="text-sm text-neutral-300 transition-colors hover:text-white">
                  Access Control Guides
                </Link>
              </li>
              <li>
                <Link href="/door-entry-guides" className="text-sm text-neutral-300 transition-colors hover:text-white">
                  Door Entry Guides
                </Link>
              </li>
              <li>
                <Link href="/perimeter-security-guides" className="text-sm text-neutral-300 transition-colors hover:text-white">
                  Perimeter Security Guides
                </Link>
              </li>
              <li>
                <Link href="/data-cabling-guides" className="text-sm text-neutral-300 transition-colors hover:text-white">
                  Data Cabling Guides
                </Link>
              </li>
              <li>
                <Link href="/security-upgrades" className="text-sm text-neutral-300 transition-colors hover:text-white">
                  Security Upgrades
                </Link>
              </li>
              <li>
                <Link href="/companies-cost" className="text-sm text-neutral-300 transition-colors hover:text-white">
                  Cost Guidance
                </Link>
              </li>
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h3 className="mb-4 font-display text-lg font-semibold">Industries</h3>
            <ul className="space-y-2">
              {industries.map((industry) => (
                <li key={industry.slug}>
                  <Link
                    href={`/industries/${industry.slug}`}
                    className="text-sm text-neutral-300 transition-colors hover:text-white"
                  >
                    {industry.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/industries" className="text-sm font-medium text-neutral-300 transition-colors hover:text-white">
                  View All →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Location Links Row */}
        <div className="mt-10 border-t border-white/10 pt-6">
          <FooterServiceAreaGroups
            primaryServiceSlug="access-control-systems"
            locations={locations}
            variant="onPrimary"
            viewAllAreasHref="/access-control-systems-near-me"
          />
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container border-b border-white/10 py-6">
          <GroupFooter
            items={footerGroupLinks}
            sectionLabel={footerGroupSectionLabel}
            variant="onPrimary"
            groupLinkUtmSource={verticalConfig.verticalId}
            trustLine="Our contractors are fully vetted, insured and accredited to UK industry standards"
            dbsLogoSrc="/dbs.png"
            citbLogoSrc="/citb.png"
            trustmarkLogoSrc="/trustmark.png"
          />
        </div>
        <div className="container flex flex-col gap-6 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-center text-sm text-neutral-400 sm:min-w-0 sm:text-left">
            © {currentYear} {companyInfo.name}. All rights reserved.
          </p>
          <nav className="flex flex-wrap items-center justify-center gap-x-1 gap-y-1 sm:justify-end" aria-label="Footer">
            <Link href="/privacy" className="inline-flex min-h-[44px] items-center px-2 text-sm text-neutral-400 transition-colors hover:text-white">Privacy</Link>
            <Link href="/terms" className="inline-flex min-h-[44px] items-center px-2 text-sm text-neutral-400 transition-colors hover:text-white">Terms</Link>
            <Link href="/contractors" className="inline-flex min-h-[44px] items-center px-2 text-sm text-neutral-400 transition-colors hover:text-white">Contractors</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
