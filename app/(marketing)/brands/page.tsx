import type { Metadata } from "next";
import { Check, ClipboardList, Search, UserCheck } from "lucide-react";
import { listBrands } from "@/lib/api/brands";
import { BrandCard } from "@/components/marketing/BrandCard";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { getBreadcrumbSchema } from "@/lib/seo/schema";
import { SITE_URL } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "For Brands",
  description:
    "How businesses use HRIX to find Indian creators by city and category, review profiles, and manage collaborations.",
  alternates: {
    canonical: "/brands",
  },
  openGraph: {
    title: "For Brands | HRIX",
    description:
      "How businesses use HRIX to find Indian creators by city and category, review profiles, and manage collaborations.",
    url: `${SITE_URL}/brands`,
    siteName: "HRIX",
    images: [`${SITE_URL}/og.png`],
  },
};

const ONBOARDING_STEPS = [
  {
    icon: ClipboardList,
    step: "1. Submit your inquiry",
    body: "Share your business name, category, target city, and monthly budget range using our request form.",
  },
  {
    icon: UserCheck,
    step: "2. Manual verification",
    body: "We review every brand request manually within 24 to 48 business hours before enabling account access.",
  },
  {
    icon: Search,
    step: "3. Browse and connect",
    body: "Once approved, filter creators by category, city, and platform, shortlist profiles, and start collaborations.",
  },
];

const BRAND_BENEFITS = [
  "Search creator profiles by city, language, category, and platform.",
  "View creator rate cards, bios, and portfolio links in one place.",
  "Post campaign briefs and review incoming creator applications.",
  "Message shortlisted creators directly from your brand dashboard.",
  "Optional hands-on help with reels, websites, or local ads if you need an agency team.",
];

export default async function BrandsPage() {
  const brands = await listBrands();
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "For Brands", path: "/brands" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <div className="container-page py-16 md:py-20">
        {/* Intro */}
        <div className="max-w-2xl">
          <h1 className="text-display">Find the right creators for your business</h1>
          <p className="mt-5 text-lg text-muted">
            Whether you run a local clinic, cafe, retail shop, or D2C store, HRIX helps you find creators in your city and manage collaborations without agency guesswork.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/request-brand-access" size="lg">
              Request brand access
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              Talk to our team
            </Button>
          </div>
        </div>

        {/* How onboarding works */}
        <section aria-labelledby="onboarding-heading" className="mt-16 border-t border-line pt-14">
          <h2 id="onboarding-heading" className="text-headline">
            How brand onboarding works
          </h2>
          <p className="mt-3 max-w-xl text-muted">
            Brand accounts are approved manually to keep creator inquiries genuine and relevant.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {ONBOARDING_STEPS.map(({ icon: Icon, step, body }) => (
              <div key={step} className="rounded-lg border border-line bg-surface p-6">
                <Icon className="h-5 w-5 text-violet-soft" aria-hidden />
                <h3 className="mt-4 font-semibold text-ink">{step}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* What brands get */}
        <section aria-labelledby="what-you-get-heading" className="mt-16 border-t border-line pt-14">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <h2 id="what-you-get-heading" className="text-headline">
                What you get with a brand account
              </h2>
              <p className="mt-3 text-muted">
                Everything needed to shortlist creators and coordinate content deliverables in one workspace.
              </p>
            </div>
            <ul className="space-y-3 rounded-lg border border-line bg-surface p-6">
              {BRAND_BENEFITS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-muted">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-soft" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Public brand list — only rendered once real brands exist */}
        {brands.length > 0 && (
          <section aria-labelledby="active-brands-heading" className="mt-16 border-t border-line pt-14">
            <h2 id="active-brands-heading" className="text-headline">
              Brands on HRIX
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {brands.map((brand) => (
                <BrandCard key={brand.id} brand={brand} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
