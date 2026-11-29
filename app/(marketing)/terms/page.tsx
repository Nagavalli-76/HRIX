import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { getBreadcrumbSchema } from "@/lib/seo/schema";
import { SITE_URL } from "@/lib/seo/site";
import { isSet, siteConfig } from "@/src/config/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms and conditions for creators and brands using HRIX in India.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms of Service | HRIX",
    description:
      "Terms and conditions for creators and brands using HRIX in India.",
    url: `${SITE_URL}/terms`,
    siteName: "HRIX",
    images: [`${SITE_URL}/og.png`],
  },
};

const LAST_UPDATED = "November 29, 2026";

export default function TermsPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Terms of Service", path: "/terms" },
  ]);

  const supportEmail = isSet(siteConfig.contact.supportEmail)
    ? siteConfig.contact.supportEmail
    : siteConfig.contact.email;

  const businessName = isSet(siteConfig.business.legalName)
    ? siteConfig.business.legalName
    : siteConfig.name;

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <article className="container-page py-16 md:py-24">
        <div className="mx-auto max-w-3xl space-y-8 text-muted leading-relaxed">
          <header className="border-b border-line pb-8">
            <h1 className="text-headline text-ink">Terms of Service</h1>
            <p className="mt-2 text-sm text-faint">Last updated: {LAST_UPDATED}</p>
          </header>

          <section className="space-y-3">
            <h2 className="text-title text-ink">1. Acceptance of terms</h2>
            <p>
              By creating an account, submitting an inquiry, or using {businessName} (&ldquo;HRIX&rdquo;) at hrixofficial.in, you agree to these Terms of Service.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-title text-ink">2. Creator accounts and no guaranteed income</h2>
            <p>
              Creators may register and set up a public profile and choose a membership plan (Basic at ₹99/month, Creator at ₹499/year, or Premium at ₹999/year). HRIX provides profile hosting, directory listing, and profile review tools where applicable. Purchasing a plan does not guarantee brand campaigns, collaborations, or earnings.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-title text-ink">3. Brand onboarding and manual approval</h2>
            <p>
              Businesses seeking to browse creator profiles or post campaigns must submit a brand access request. Every brand application is reviewed manually by the HRIX team before dashboard access is enabled. We reserve the right to decline or revoke brand access if business details cannot be verified.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-title text-ink">4. Payments and renewals</h2>
            <p>
              Platform fees are priced in Indian Rupees (₹) and processed via Razorpay. Plans do not automatically charge your card on expiry; renewals are initiated manually by you. Refunds and cancellations are governed by our{" "}
              <Link href="/refund-policy" className="text-ink underline underline-offset-4">
                Refund Policy
              </Link>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-title text-ink">5. Content ownership</h2>
            <p>
              Creators retain full ownership of their original photos, videos, bios, and portfolio items uploaded to HRIX. By publishing a profile, you grant HRIX permission to display your public profile card and portfolio links to approved brands on the platform. Specific campaign usage rights are agreed directly between the brand and the creator.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-title text-ink">6. Account suspension</h2>
            <p>
              We may suspend or terminate accounts that submit false information, impersonate another person or business, spam users, or violate applicable Indian laws.
            </p>
          </section>

          <section className="space-y-3 border-t border-line pt-6">
            <h2 className="text-title text-ink">7. Grievance contact (IT Rules 2021)</h2>
            <p>
              For complaints, content takedown requests, or disputes, please contact our Grievance Officer:
            </p>
            <div className="rounded-lg border border-line bg-surface p-4 text-sm">
              {isSet(siteConfig.grievanceOfficer.name) && (
                <p>
                  <strong className="text-ink">Grievance Officer:</strong> {siteConfig.grievanceOfficer.name}
                </p>
              )}
              <p>
                <strong className="text-ink">Email:</strong>{" "}
                <a href={`mailto:${siteConfig.grievanceOfficer.email || supportEmail}`} className="underline">
                  {siteConfig.grievanceOfficer.email || supportEmail}
                </a>
              </p>
              {isSet(siteConfig.grievanceOfficer.address) && (
                <p>
                  <strong className="text-ink">Address:</strong> {siteConfig.grievanceOfficer.address}
                </p>
              )}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-title text-ink">8. Governing law</h2>
            <p>
              These terms are governed by the laws of India, and any disputes shall be subject to the jurisdiction of Indian courts.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
