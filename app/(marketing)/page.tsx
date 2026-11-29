import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/marketing/Hero";
import { ScreenshotsPreview } from "@/components/marketing/ScreenshotsPreview";
import { TrustMetrics } from "@/components/marketing/TrustMetrics";
import { BenefitsSection } from "@/components/marketing/BenefitsSection";
import { CreatorProfilePreview } from "@/components/marketing/previews/CreatorProfilePreview";
import { BrandDiscoveryPreview } from "@/components/marketing/previews/BrandDiscoveryPreview";
import { PricingTiers } from "@/components/marketing/PricingTiers";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { getOrganizationSchema, getWebSiteSchema } from "@/lib/seo/schema";
import { serviceList } from "@/data/services";
import { SITE_URL } from "@/lib/seo/site";
import { siteConfig } from "@/src/config/site";

const DESCRIPTION = siteConfig.description;

export const metadata: Metadata = {
  title: { absolute: "HRIX | Creator & Brand Collaboration Platform" },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: "HRIX | Creator & Brand Collaboration Platform",
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "HRIX",
    images: [`${SITE_URL}/og.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "HRIX | Creator & Brand Collaboration Platform",
    description: DESCRIPTION,
    images: [`${SITE_URL}/og.png`],
  },
};

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Understand",
    description: "Review your business, audience, and city so the brief fits your actual customers.",
  },
  {
    step: "02",
    title: "Plan",
    description: "Shortlist the right creators or define a clear scope for your website, reels, or ads.",
  },
  {
    step: "03",
    title: "Create",
    description: "Produce the content, landing pages, or campaign deliverables with direct feedback.",
  },
  {
    step: "04",
    title: "Report",
    description: "Share plain numbers on deliverables, spend, and customer enquiries every month.",
  },
] as const;

export default function HomePage() {
  return (
    <>
      <JsonLd data={[getOrganizationSchema(), getWebSiteSchema()]} />

      <Hero />

      <BenefitsSection
        id="for-creators"
        heading="For creators building a steady presence"
        body="Set up a clear profile with your city, category, rate card, and work samples so brands can find you."
        items={[
          { title: "Creator profile", description: "Display your platforms, niche, city, and starting rates in one place." },
          { title: "Campaign discovery", description: "Browse open briefs from approved brands and apply directly." },
          { title: "Portfolio & rate card", description: "Keep your past collaborations and deliverables organised for review." },
        ]}
        ctaLabel="Join as a Creator"
        ctaHref="/register?role=creator"
        preview={<CreatorProfilePreview />}
      />

      <BenefitsSection
        id="for-brands"
        heading="For businesses hiring local creators"
        body="Browse creator profiles by category, city, and platform, then manage briefs and conversations from one dashboard."
        items={[
          { title: "Filtered search", description: "Search creators by city, language, and content category." },
          { title: "Manual brand verification", description: "Every brand account is reviewed before dashboard access is enabled." },
          { title: "Direct coordination", description: "Shortlist creators, review applications, and track deliverables." },
        ]}
        ctaLabel="Request brand access"
        ctaHref="/request-brand-access"
        preview={<BrandDiscoveryPreview />}
        previewSide="left"
      />

      <ScreenshotsPreview />

      {/* 4-Step Process — clean table-like grid */}
      <section id="process" aria-labelledby="process-heading" className="border-t border-line">
        <div className="container-page py-16 md:py-20">
          <div className="max-w-xl">
            <h2 id="process-heading" className="text-headline">
              How we work
            </h2>
            <p className="mt-3 text-muted">
              Four straightforward steps from the first call to monthly reporting.
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-lg border border-line bg-surface">
            <div className="grid divide-y divide-line md:grid-cols-4 md:divide-x md:divide-y-0">
              {PROCESS_STEPS.map((item) => (
                <div key={item.step} className="p-6">
                  <span className="font-mono text-xs font-semibold text-violet-soft">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TrustMetrics />

      {/* Services for businesses — compact list */}
      <section aria-labelledby="services-overview-heading" className="border-t border-line">
        <div className="container-page py-16 md:py-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2 id="services-overview-heading" className="text-headline">
                Services for businesses
              </h2>
              <p className="mt-3 text-muted">
                Alongside the creator platform, our team helps local shops, clinics, restaurants, coaching centres, real estate teams, and D2C brands across India with practical digital work.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-violet-soft hover:underline"
            >
              View all services <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>

          <ul className="mt-10 grid gap-x-10 divide-y divide-line border-y border-line md:grid-cols-2">
            {serviceList.map((service) => (
              <li key={service.slug} className="py-4">
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex items-start justify-between gap-4"
                >
                  <div>
                    <h3 className="font-medium text-ink transition-colors group-hover:text-violet-soft">
                      {service.name}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{service.summary}</p>
                  </div>
                  <ArrowRight
                    className="mt-1 h-4 w-4 shrink-0 text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-violet-soft"
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Creator Membership Pricing */}
      <section id="pricing" className="border-t border-line">
        <div className="container-page py-16 md:py-20">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="text-headline">Creator membership</h2>
            <p className="mt-3 text-muted">
              Choose the plan that fits where you are right now. No guaranteed campaigns or income.
            </p>
          </div>
          <div className="mt-10">
            <PricingTiers />
          </div>
        </div>
      </section>

      {/* Simple Closing CTA */}
      <section aria-labelledby="closing-heading" className="border-t border-line bg-canvas-alt">
        <div className="container-page py-16 text-center md:py-20">
          <h2 id="closing-heading" className="text-headline">
            Ready to get started?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-muted">
            Create your creator profile in a few minutes, or request brand access if you are hiring creators for your business.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button href="/register?role=creator" size="lg">
              Join as a Creator
            </Button>
            <Button href="/request-brand-access" variant="secondary" size="lg">
              Request brand access
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
