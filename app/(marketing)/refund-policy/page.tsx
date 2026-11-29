import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { getBreadcrumbSchema } from "@/lib/seo/schema";
import { SITE_URL } from "@/lib/seo/site";
import { isSet, siteConfig } from "@/src/config/site";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description:
    "Clear refund and cancellation rules for HRIX creator memberships and Razorpay payments in India.",
  alternates: { canonical: "/refund-policy" },
  openGraph: {
    title: "Refund & Cancellation Policy | HRIX",
    description:
      "Clear refund and cancellation rules for HRIX creator memberships and Razorpay payments in India.",
    url: `${SITE_URL}/refund-policy`,
    siteName: "HRIX",
    images: [`${SITE_URL}/og.png`],
  },
};

const LAST_UPDATED = "November 29, 2026";

export default function RefundPolicyPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Refund Policy", path: "/refund-policy" },
  ]);

  const supportEmail = isSet(siteConfig.contact.supportEmail)
    ? siteConfig.contact.supportEmail
    : siteConfig.contact.email;

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <article className="container-page py-16 md:py-24">
        <div className="mx-auto max-w-3xl space-y-8 text-muted leading-relaxed">
          <header className="border-b border-line pb-8">
            <h1 className="text-headline text-ink">Refund &amp; Cancellation Policy</h1>
            <p className="mt-2 text-sm text-faint">Last updated: {LAST_UPDATED}</p>
          </header>

          <section className="space-y-3">
            <h2 className="text-title text-ink">1. Covered plans</h2>
            <p>
              This policy applies to payments made on hrixofficial.in via Razorpay for the following plans:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="text-ink">Basic (₹99/month):</strong> 30-day creator profile listing and dashboard access.
              </li>
              <li>
                <strong className="text-ink">Creator (₹499/year):</strong> 12-month membership including a personalised profile audit report.
              </li>
              <li>
                <strong className="text-ink">Premium (₹999/year):</strong> 12-month membership including profile audit and positioning strategy report.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-title text-ink">2. Cancellations</h2>
            <p>
              All HRIX creator plans use manual renewal. We do not automatically charge your card, UPI, or bank account when your validity period ends. You can cancel your active membership at any time from your Creator Dashboard under Membership, and you will not be billed again.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-title text-ink">3. Refund eligibility</h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="text-ink">Duplicate or failed payments:</strong> If money was debited twice or debited without unlocking your account, the full extra amount will be refunded once verified.
              </li>
              <li>
                <strong className="text-ink">Basic (₹99/month):</strong> You may request a full refund within 48 hours of payment if you have not applied to campaigns.
              </li>
              <li>
                <strong className="text-ink">Creator (₹499/year) &amp; Premium (₹999/year):</strong> You may request a full refund within 7 days of payment, provided your personalised audit or strategy report has not yet been delivered. Once the personalised review work has been delivered, the fee is non-refundable.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-title text-ink">4. How to request a refund</h2>
            <p>
              Email{" "}
              <a href={`mailto:${supportEmail}`} className="text-ink underline underline-offset-4">
                {supportEmail}
              </a>{" "}
              with your registered email address and Razorpay Payment ID. Approved refunds are processed back to the original payment method within 5 to 7 business days.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-title text-ink">5. Governing law</h2>
            <p>
              This policy is governed by the laws of India.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
