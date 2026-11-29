export interface SiteConfig {
  name: string;
  url: string;
  description: string;
  contact: {
    email: string;
    supportEmail: string;
    phone: string;
  };
  business: {
    legalName: string;
    city: string;
    state: string;
    address: string;
    gstNumber: string;
  };
  founder: {
    name: string;
    role: string;
    photo: string;
  };
  socials: {
    instagram: string;
    facebook: string;
    linkedin: string;
    twitter: string;
    youtube: string;
  };
  grievanceOfficer: {
    name: string;
    email: string;
    address: string;
  };
}

/**
 * Single source of truth for business identity, contact info, founder profile,
 * and social links. Any empty string ("") or value containing "TODO" is
 * automatically hidden across the site so visitors never see placeholders.
 */
export const siteConfig: SiteConfig = {
  name: "HRIX",
  url: "https://hrixofficial.in",
  description:
    "HRIX connects Indian creators and businesses for content collaborations, creator profiles, and practical digital services.",
  contact: {
    email: "hrixofficial@gmail.com",
    supportEmail: "hello@hrixofficial.in",
    phone: "",
  },
  business: {
    legalName: "",
    city: "",
    state: "",
    address: "",
    gstNumber: "",
  },
  founder: {
    name: "",
    role: "Founder, HRIX",
    photo: "",
  },
  socials: {
    instagram: "",
    facebook: "",
    linkedin: "",
    twitter: "",
    youtube: "",
  },
  grievanceOfficer: {
    name: "",
    email: "hello@hrixofficial.in",
    address: "",
  },
};

export function isSet(value: string | undefined | null): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  return trimmed.length > 0 && !trimmed.toUpperCase().includes("TODO");
}
