export type PlanType = "registration" | "service" | "brand-access";

export interface CreatorPlan {
  id: "entry" | "profile-audit" | "creator-growth";
  name: string;
  tagline: string;
  price: number;
  type: PlanType;
  billingPeriod: string;
  renewalNote: string;
  validityDuration: string;
  durationDays: number;
  badge?: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface BrandPlan {
  id: "brand-directory-access";
  name: string;
  tagline: string;
  price: number;
  type: "brand-access";
  billingPeriod: string;
  renewalNote: string;
  validityDuration: string;
  durationDays: number;
  badge?: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
}

/**
 * Single source of truth for HRIX membership and service pricing. Every
 * pricing surface (homepage, pricing page, onboarding, admin, checkout) reads from
 * this file so ₹99/month, ₹499/year, and ₹999/year stay consistent everywhere.
 */
export const creatorPlans: CreatorPlan[] = [
  {
    id: "entry",
    name: "Basic",
    tagline: "Create your public creator profile and browse open briefs.",
    price: 99,
    type: "registration",
    billingPeriod: "/month",
    renewalNote: "30 days validity · Manual renewal only",
    validityDuration: "30 days",
    durationDays: 30,
    features: [
      "Public creator profile with city, category, and starting rates",
      "Portfolio links and social handle listing",
      "Creator dashboard to manage applications",
      "Apply to open brand briefs posted on HRIX",
      "Profile completion checklist",
    ],
    ctaLabel: "Choose Basic — ₹99/month",
    ctaHref: "/register?role=creator&plan=entry",
  },
  {
    id: "profile-audit",
    name: "Creator",
    tagline: "Includes a written profile audit report to sharpen your positioning.",
    price: 499,
    type: "service",
    billingPeriod: "/year",
    renewalNote: "12 months validity · Manual renewal only",
    validityDuration: "12 months",
    durationDays: 365,
    features: [
      "Everything in Basic for 12 months",
      "Written profile audit report delivered to your dashboard",
      "Bio and niche positioning recommendations",
      "Portfolio item selection and rate card feedback",
      "Actionable checklist for brand-ready profiles",
    ],
    ctaLabel: "Choose Creator — ₹499/year",
    ctaHref: "/register?role=creator&plan=profile-audit",
  },
  {
    id: "creator-growth",
    name: "Premium",
    tagline: "Includes both the profile audit and a personalised strategy report.",
    price: 999,
    type: "service",
    billingPeriod: "/year",
    renewalNote: "12 months validity · Manual renewal only",
    validityDuration: "12 months",
    durationDays: 365,
    badge: "Most Complete",
    features: [
      "Everything in Creator for 12 months",
      "Personalised creator positioning and strategy report",
      "Content format and category direction suggestions",
      "Portfolio restructuring recommendations",
      "Brand-readiness review before pitching",
    ],
    ctaLabel: "Choose Premium — ₹999/year",
    ctaHref: "/register?role=creator&plan=creator-growth",
  },
];

export const brandPlans: BrandPlan[] = [
  {
    id: "brand-directory-access",
    name: "Brand Directory Access",
    tagline: "Verified creator discovery and direct outreach for brands.",
    price: 2999,
    type: "brand-access",
    billingPeriod: "/month",
    renewalNote: "Monthly membership · 30 days validity · Manual renewal upon expiration",
    validityDuration: "30 days",
    durationDays: 30,
    badge: "Verified Brands",
    features: [
      "Full verified creator directory access",
      "Filter by category, city, and engagement",
      "View full creator portfolios & audience metrics",
      "Direct creator messaging & communication",
      "Campaign pitching & collaboration management",
      "Verified brand badge",
    ],
    ctaLabel: "Subscribe for ₹2,999/month",
    ctaHref: "/brand/dashboard/creators",
  },
];

export function getCreatorPlan(id: CreatorPlan["id"]) {
  return creatorPlans.find((plan) => plan.id === id);
}

export function getBrandPlan(id: BrandPlan["id"] = "brand-directory-access") {
  return brandPlans.find((plan) => plan.id === id);
}
