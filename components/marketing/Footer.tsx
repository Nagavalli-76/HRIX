import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import { HrixLogo } from "@/components/brand/HrixLogo";
import {
  accountNav,
  companyNav,
  legalNav,
  primaryNav,
  servicesNav,
  type NavItem,
} from "@/lib/navigation";
import { isSet, siteConfig } from "@/src/config/site";

function FooterColumn({ title, items }: { title: string; items: NavItem[] }) {
  return (
    <div>
      <h2 className="font-display text-sm font-semibold text-ink">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="text-sm text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const socialLinks = [
    { name: "Instagram", url: siteConfig.socials.instagram, Icon: Instagram },
    { name: "Facebook", url: siteConfig.socials.facebook, Icon: Facebook },
    { name: "LinkedIn", url: siteConfig.socials.linkedin, Icon: Linkedin },
    { name: "X (Twitter)", url: siteConfig.socials.twitter, Icon: Twitter },
    { name: "YouTube", url: siteConfig.socials.youtube, Icon: Youtube },
  ].filter((item) => isSet(item.url));

  const supportEmail = isSet(siteConfig.contact.supportEmail)
    ? siteConfig.contact.supportEmail
    : siteConfig.contact.email;

  const locationText = [siteConfig.business.city, siteConfig.business.state]
    .filter(isSet)
    .join(", ");

  return (
    <footer className="border-t border-line bg-canvas-alt">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr_1fr_1fr] lg:gap-8">
        <div className="max-w-xs space-y-4">
          <HrixLogo variant="footer" href="/" />
          <p className="text-sm text-muted leading-relaxed">
            {siteConfig.description}
          </p>

          <div className="space-y-1.5 text-xs text-muted">
            {isSet(siteConfig.business.legalName) && (
              <p className="font-medium text-ink">{siteConfig.business.legalName}</p>
            )}
            {isSet(locationText) && <p>{locationText}, India</p>}
            {isSet(siteConfig.contact.phone) && (
              <p>
                Phone:{" "}
                <a href={`tel:${siteConfig.contact.phone}`} className="hover:text-ink transition-colors">
                  {siteConfig.contact.phone}
                </a>
              </p>
            )}
            {isSet(supportEmail) && (
              <p>
                Support:{" "}
                <a href={`mailto:${supportEmail}`} className="hover:text-ink transition-colors">
                  {supportEmail}
                </a>
              </p>
            )}
            {isSet(siteConfig.business.gstNumber) && (
              <p>GSTIN: {siteConfig.business.gstNumber}</p>
            )}
          </div>

          {socialLinks.length > 0 && (
            <nav aria-label="Social media" className="flex items-center gap-3 pt-1">
              {socialLinks.map(({ name, url, Icon }) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                  className="text-muted transition-colors hover:text-ink"
                >
                  <Icon className="h-5 w-5" aria-hidden />
                </a>
              ))}
            </nav>
          )}
        </div>

        <FooterColumn title="Platform" items={primaryNav} />
        <FooterColumn title="Services" items={servicesNav.slice(0, 6)} />
        <FooterColumn title="Company" items={companyNav} />
        <div className="space-y-8">
          <FooterColumn title="Account" items={accountNav} />
          <FooterColumn title="Legal" items={legalNav} />
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-3 py-6 text-sm text-faint sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <span>
            © {new Date().getFullYear()}{" "}
            {isSet(siteConfig.business.legalName)
              ? siteConfig.business.legalName
              : siteConfig.name}
            . All rights reserved.
          </span>
          <div className="flex flex-wrap gap-4 sm:justify-end">
            <Link href="/privacy" className="hover:text-ink transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-ink transition-colors">
              Terms
            </Link>
            <Link href="/refund-policy" className="hover:text-ink transition-colors">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
