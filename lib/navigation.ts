export interface NavItem {
  label: string;
  href: string;
}

/** Public website navigation. Shared by the navbar, mobile menu and footer. */
export const primaryNav: NavItem[] = [
  { label: "Creators", href: "/creators" },
  { label: "Campaigns", href: "/campaigns" },
  { label: "For Brands", href: "/brands" },
  { label: "Pricing", href: "/pricing" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const servicesNav: NavItem[] = [
  { label: "Branding", href: "/services/branding-and-identity" },
  { label: "Influencer Marketing", href: "/services/influencer-marketing" },
  { label: "Digital Ads", href: "/services/digital-marketing-advertising" },
  { label: "Social Media", href: "/services/social-media-marketing" },
  { label: "Creative Design", href: "/services/creative-design" },
  { label: "Video Production", href: "/services/video-production" },
  { label: "Lead Generation", href: "/services/lead-generation" },
  { label: "SEO", href: "/services/seo" },
  { label: "CRM & Automation", href: "/services/business-systems-automation" },
  { label: "WhatsApp Marketing", href: "/services/whatsapp-marketing" },
  { label: "Website Development", href: "/services/website-design-development" },
  { label: "Analytics & Reporting", href: "/services/analytics-reporting" },
];

export const companyNav: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Request Brand Access", href: "/request-brand-access" },
];

export const legalNav: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Refund Policy", href: "/refund-policy" },
];

export const accountNav: NavItem[] = [
  { label: "Login", href: "/login" },
  { label: "Join as Creator", href: "/register?role=creator" },
  { label: "Request Brand Access", href: "/request-brand-access" },
];
