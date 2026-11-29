import { SITE_URL } from "@/lib/seo/site";
import { siteConfig, isSet } from "@/src/config/site";

export function getOrganizationSchema() {
  const sameAs = [
    siteConfig.socials.instagram,
    siteConfig.socials.facebook,
    siteConfig.socials.linkedin,
    siteConfig.socials.twitter,
    siteConfig.socials.youtube,
  ].filter(isSet);

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: isSet(siteConfig.business.legalName)
      ? siteConfig.business.legalName
      : siteConfig.name,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/hrix-logo.png`,
    ...(sameAs.length > 0 ? { sameAs } : {}),
    email: isSet(siteConfig.contact.supportEmail)
      ? siteConfig.contact.supportEmail
      : siteConfig.contact.email,
    ...(isSet(siteConfig.contact.phone) ? { telephone: siteConfig.contact.phone } : {}),
    ...(isSet(siteConfig.business.city) || isSet(siteConfig.business.state)
      ? {
          address: {
            "@type": "PostalAddress",
            ...(isSet(siteConfig.business.city) ? { addressLocality: siteConfig.business.city } : {}),
            ...(isSet(siteConfig.business.state) ? { addressRegion: siteConfig.business.state } : {}),
            addressCountry: "IN",
          },
        }
      : {}),
    description: siteConfig.description,
  };
}

export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: SITE_URL,
    description: siteConfig.description,
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function getBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path.startsWith("http") ? item.path : `${SITE_URL}${item.path}`,
    })),
  };
}

export interface ServiceSchemaProps {
  name: string;
  serviceType: string;
  description: string;
  path: string;
}

export function getServiceSchema({ name, serviceType, description, path }: ServiceSchemaProps) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description,
    url: `${SITE_URL}${path}`,
    provider: {
      "@type": "Organization",
      name: "HRIX",
      url: SITE_URL,
    },
  };
}

export interface FAQItem {
  question: string;
  answer: string;
}

export function getFAQSchema(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
