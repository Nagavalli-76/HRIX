import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { getBreadcrumbSchema, getOrganizationSchema } from "@/lib/seo/schema";
import { SITE_URL } from "@/lib/seo/site";
import { isSet, siteConfig } from "@/src/config/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why we started HRIX, how we work with Indian creators and local businesses, and what we are building.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About | HRIX",
    description:
      "Why we started HRIX, how we work with Indian creators and local businesses, and what we are building.",
    url: `${SITE_URL}/about`,
    siteName: "HRIX",
    images: [`${SITE_URL}/og.png`],
  },
};

export default function AboutPage() {
  const orgSchema = getOrganizationSchema();
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);

  const hasFounderName = isSet(siteConfig.founder.name);
  const hasFounderPhoto = isSet(siteConfig.founder.photo);
  const locationText = [siteConfig.business.city, siteConfig.business.state]
    .filter(isSet)
    .join(", ");

  return (
    <>
      <JsonLd data={[orgSchema, breadcrumbSchema]} />

      <div className="container-page py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-display">Why I started HRIX</h1>
          <p className="mt-6 text-lg text-muted leading-relaxed">
            I built HRIX because working with creators in India still feels harder than it needs to be. Local businesses want honest, reliable creators in their own city, and smaller creators want a clean place to present their work without chasing random DMs.
          </p>

          {(hasFounderName || hasFounderPhoto) && (
            <div className="mt-10 flex flex-col gap-5 rounded-lg border border-line bg-surface p-6 sm:flex-row sm:items-center">
              {hasFounderPhoto && (
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border border-line">
                  <Image
                    src={siteConfig.founder.photo}
                    alt={hasFounderName ? `${siteConfig.founder.name}, ${siteConfig.founder.role}` : "HRIX Founder"}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <div>
                {hasFounderName && (
                  <p className="font-display text-xl font-semibold text-ink">
                    {siteConfig.founder.name}
                  </p>
                )}
                <p className="text-sm text-muted">{siteConfig.founder.role}</p>
                {isSet(locationText) && (
                  <p className="mt-1 text-xs text-faint">Based in {locationText}, India</p>
                )}
              </div>
            </div>
          )}

          <div className="mt-12 space-y-6 border-t border-line pt-10 text-muted leading-relaxed">
            <h2 className="text-headline text-ink">What we are building</h2>
            <p>
              Most influencer platforms focus on celebrity accounts or inflated follower numbers. That leaves out the everyday creators who actually know their local audience, and it leaves out clinics, restaurants, retail shops, and growing Indian brands that need practical content.
            </p>
            <p>
              On HRIX, creators set up a straightforward profile with their category, city, portfolio links, and starting rates. Businesses request brand access, go through a manual check, and then browse creators directly.
            </p>
            <p>
              Alongside the platform, we also take on hands-on digital work for businesses—things like reels, websites, local SEO, and simple enquiry automation—because many businesses need both creators and the basic digital setup to convert enquiries.
            </p>

            <h2 className="pt-4 text-headline text-ink">No inflated claims</h2>
            <p>
              We do not publish made-up creator counts, fake testimonials, or promised campaign returns. HRIX is being built step by step, and everything on the site reflects what exists today.
            </p>
          </div>

          <div className="mt-12 flex flex-wrap gap-3 border-t border-line pt-10">
            <Button href="/register?role=creator" size="lg">
              Join as a Creator
            </Button>
            <Button href="/request-brand-access" variant="secondary" size="lg">
              Request brand access
            </Button>
            <Button href="/contact" variant="ghost" size="lg">
              Contact us
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
