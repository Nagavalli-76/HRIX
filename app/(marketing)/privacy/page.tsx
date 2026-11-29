import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { getBreadcrumbSchema } from "@/lib/seo/schema";
import { SITE_URL } from "@/lib/seo/site";
import { isSet, siteConfig } from "@/src/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How HRIX collects, stores, and protects your personal and business data in India.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy | HRIX",
    description:
      "How HRIX collects, stores, and protects your personal and business data in India.",
    url: `${SITE_URL}/privacy`,
    siteName: "HRIX",
    images: [`${SITE_URL}/og.png`],
  },
};

const LAST_UPDATED = "November 29, 2026";

export default function PrivacyPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy" },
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
            <h1 className="text-headline text-ink">Privacy Policy</h1>
            <p className="mt-2 text-sm text-faint">Last updated: {LAST_UPDATED}</p>
          </header>

          <section className="space-y-3">
            <h2 className="text-title text-ink">1. Who we are</h2>
            <p>
              This Privacy Policy explains how {businessName} (&ldquo;HRIX&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;) collects, uses, and protects information when you use{" "}
              <span className="text-ink">hrixofficial.in</span>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-title text-ink">2. Data we collect</h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="text-ink">Account details:</strong> Name, email address, account role (creator or brand), and authentication credentials when you register.
              </li>
              <li>
                <strong className="text-ink">Creator profile details:</strong> Username, city, content category, bio, social media handles, portfolio links, and indicative rate card information you choose to enter.
              </li>
              <li>
                <strong className="text-ink">Contact and brand inquiry details:</strong> Company name, contact person, email, phone number, category, budget range, and messages submitted via our forms.
              </li>
              <li>
                <strong className="text-ink">Payment metadata:</strong> Plan selected, Razorpay order ID, payment ID, and invoice status. We do not store your card number, UPI PIN, or bank password on our servers.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-title text-ink">3. Storage and third-party services</h2>
            <p>
              Account data, profiles, inquiries, and application records are stored in Supabase (PostgreSQL database and authentication). Payments are processed through Razorpay. Transactional and inquiry notification emails are sent using Resend.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-title text-ink">4. Cookies and local storage</h2>
            <p>
              We use essential session cookies to keep you signed in to your dashboard and browser local storage to remember your light or dark theme preference. We do not sell your personal data to third-party advertisers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-title text-ink">5. Your rights and data deletion</h2>
            <p>
              You can update your profile details from your dashboard at any time. To request export or deletion of your account data, email us at{" "}
              <a href={`mailto:${supportEmail}`} className="text-ink underline underline-offset-4">
                {supportEmail}
              </a>
              .
            </p>
          </section>

          <section className="space-y-3 border-t border-line pt-6">
            <h2 className="text-title text-ink">6. Grievance Officer (IT Rules 2021)</h2>
            <p>
              In accordance with the Information Technology Act, 2000 and the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, any grievances regarding privacy or data handling may be addressed to:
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
            <h2 className="text-title text-ink">7. Governing law</h2>
            <p>
              This policy is governed by the laws of India.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
