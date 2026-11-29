import type { Metadata } from "next";
import Link from "next/link";
import { Check, Minus } from "lucide-react";
import { PricingTiers } from "@/components/marketing/PricingTiers";
import { creatorPlans } from "@/data/pricing";
import { JsonLd } from "@/components/seo/JsonLd";
import { getBreadcrumbSchema, getFAQSchema } from "@/lib/seo/schema";
import { SITE_URL } from "@/lib/seo/site";
import { isSet, siteConfig } from "@/src/config/site";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Creator membership plans on HRIX starting at ₹99/month. Compare Basic, Creator, and Premium plans with transparent deliverables.",
  alternates: {
    canonical: "/pricing",
  },
  openGraph: {
    title: "Pricing | HRIX",
    description:
      "Creator membership plans on HRIX starting at ₹99/month. Compare Basic, Creator, and Premium plans with transparent deliverables.",
    url: `${SITE_URL}/pricing`,
    siteName: "HRIX",
    images: [`${SITE_URL}/og.png`],
  },
};

const COMPARISON_ROWS: { label: string; values: [boolean, boolean, boolean] }[] = [
  { label: "Creator profile listing & dashboard", values: [true, true, true] },
  { label: "Portfolio links & rate card display", values: [true, true, true] },
  { label: "Apply to open brand briefs", values: [true, true, true] },
  { label: "Written profile audit report", values: [false, true, true] },
  { label: "Bio & rate card recommendations", values: [false, true, true] },
  { label: "Personalised positioning & strategy report", values: [false, false, true] },
  { label: "Content direction & portfolio restructuring", values: [false, false, true] },
];

const PRICING_FAQS = [
  {
    question: "Does a paid plan guarantee campaigns or income?",
    answer:
      "No. HRIX does not guarantee brand campaigns, collaborations, or earnings. Your plan pays for profile hosting, directory visibility, and any audit or strategy report included in your tier.",
  },
  {
    question: "Will my card or UPI be charged automatically when the plan expires?",
    answer:
      "No. All plans use manual renewal. We do not store card details or run automatic recurring charges. When your plan expires, you decide whether to renew.",
  },
  {
    question: "What is the refund policy?",
    answer:
      "Basic (₹99/month) is refundable within 48 hours if you have not applied to campaigns. Creator (₹499/year) and Premium (₹999/year) are refundable within 7 days if your personalised audit or strategy report has not yet been delivered. Duplicate or failed payments are always refunded in full.",
  },
  {
    question: "How do brands find my creator profile?",
    answer:
      "Approved brands filter the creator directory by category, city, and platform. Keeping your bio, city, portfolio links, and starting rate card complete makes it easier for local and national businesses to shortlist you.",
  },
  {
    question: "How does verification work?",
    answer:
      "Every creator and brand profile is reviewed by our team before going live. Brands must submit a brand access request and pass manual verification before they can browse full creator profiles.",
  },
  {
    question: "What payment methods are supported?",
    answer:
      "Payments are processed in Indian Rupees (₹) through Razorpay, supporting UPI, debit and credit cards, and netbanking.",
  },
  {
    question: "How long does support take to respond?",
    answer:
      "We usually reply within 24 to 48 business hours, Monday to Saturday.",
  },
];

export default function PricingPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Pricing", path: "/pricing" },
  ]);
  const faqSchema = getFAQSchema(PRICING_FAQS);

  const supportEmail = isSet(siteConfig.contact.supportEmail)
    ? siteConfig.contact.supportEmail
    : siteConfig.contact.email;

  return (
    <>
      <JsonLd data={[breadcrumbSchema, faqSchema]} />
      <div className="container-page py-16 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-display">Creator membership plans</h1>
          <p className="mt-4 text-muted">
            Start with Basic at ₹99/month to set up your creator profile, or choose Creator or Premium for a written review of your positioning and portfolio.
          </p>
          <p className="mt-2 text-sm font-medium text-ink">
            No guaranteed campaigns or income.
          </p>
        </div>

        <div className="mt-14">
          <PricingTiers />
        </div>

        <div className="mt-20">
          <h2 className="text-headline text-center">Compare plans</h2>
          <div className="mt-8 overflow-x-auto rounded-lg border border-line bg-surface">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-canvas-alt">
                  <th className="px-6 py-4 font-medium text-muted">Included</th>
                  {creatorPlans.map((plan) => (
                    <th key={plan.id} className="px-4 py-4 text-center font-semibold text-ink">
                      {plan.name}
                      <span className="mt-1 block text-xs font-normal text-faint">
                        ₹{plan.price}{plan.billingPeriod}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.label} className="border-b border-line last:border-b-0">
                    <td className="px-6 py-3.5 text-ink">{row.label}</td>
                    {row.values.map((has, index) => (
                      <td key={index} className="px-4 py-3.5 text-center">
                        {has ? (
                          <Check className="mx-auto h-4 w-4 text-violet-soft" aria-label="Included" />
                        ) : (
                          <Minus className="mx-auto h-4 w-4 text-faint" aria-label="Not included" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ */}
        <section aria-labelledby="pricing-faq-heading" className="mx-auto mt-20 max-w-3xl">
          <h2 id="pricing-faq-heading" className="text-headline text-center">
            Frequently asked questions
          </h2>
          <dl className="mt-8 divide-y divide-line border-y border-line">
            {PRICING_FAQS.map((item) => (
              <div key={item.question} className="py-5">
                <dt className="font-medium text-ink">{item.question}</dt>
                <dd className="mt-2 text-sm text-muted leading-relaxed">{item.answer}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-center text-sm text-muted">
            Still have questions? Email{" "}
            <a href={`mailto:${supportEmail}`} className="text-ink underline underline-offset-4">
              {supportEmail}
            </a>{" "}
            or read our{" "}
            <Link href="/refund-policy" className="text-ink underline underline-offset-4">
              Refund Policy
            </Link>
            .
          </p>
        </section>
      </div>
    </>
  );
}
