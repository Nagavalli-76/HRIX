import type { Metadata } from "next";
import { Mail, Clock, ShieldCheck } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { ContactForm } from "@/components/marketing/ContactForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { getBreadcrumbSchema, getOrganizationSchema } from "@/lib/seo/schema";
import { SITE_URL } from "@/lib/seo/site";
import { isSet, siteConfig } from "@/src/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact HRIX for creator collaborations, brand onboarding, or business digital services in India.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact | HRIX",
    description:
      "Contact HRIX for creator collaborations, brand onboarding, or business digital services in India.",
    url: `${SITE_URL}/contact`,
    siteName: "HRIX",
    images: [`${SITE_URL}/og.png`],
  },
};

export default function ContactPage() {
  const orgSchema = getOrganizationSchema();
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  const supportEmail = isSet(siteConfig.contact.supportEmail)
    ? siteConfig.contact.supportEmail
    : siteConfig.contact.email;

  return (
    <>
      <JsonLd data={[orgSchema, breadcrumbSchema]} />

      <div className="container-page py-16 md:py-24">
        <div className="max-w-2xl">
          <h1 className="text-headline">Contact HRIX</h1>
          <p className="mt-4 text-lg text-muted">
            Have a question about creator memberships, brand access, or our digital services for local businesses? Send us a message below.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-12">
          <div className="space-y-6">
            <GlassCard padded className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-ink">Direct details</h2>
                <p className="mt-2 text-sm text-muted">
                  You can reach us through the form or by email. Every message is read by our team.
                </p>
              </div>

              {isSet(supportEmail) && (
                <div className="flex items-start gap-3 rounded-lg border border-line bg-canvas-alt p-4">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-violet-soft" aria-hidden />
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-faint">
                      Support Email
                    </span>
                    <a
                      href={`mailto:${supportEmail}`}
                      className="block font-medium text-ink transition-colors hover:text-violet-soft"
                    >
                      {supportEmail}
                    </a>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3 rounded-lg border border-line bg-canvas-alt p-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-violet-soft" aria-hidden />
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-faint">
                    Response Window
                  </span>
                  <p className="text-sm text-muted">
                    Usually within 24 to 48 business hours (Monday to Saturday)
                  </p>
                </div>
              </div>

              <div className="border-t border-line pt-6">
                <h3 className="text-sm font-semibold text-ink">Looking to join the platform?</h3>
                <p className="mt-1 text-xs text-muted">
                  Creators can register directly. Brands are onboarded manually after a quick review.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button href="/register?role=creator" size="sm">
                    Join as Creator
                  </Button>
                  <Button href="/request-brand-access" variant="secondary" size="sm">
                    Request brand access
                  </Button>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="flex items-center gap-2 text-violet-soft">
                <ShieldCheck className="h-5 w-5" aria-hidden />
                <h3 className="text-sm font-semibold text-ink">Profile Review</h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                We review every creator and brand profile before it goes live.
              </p>
            </GlassCard>
          </div>

          <GlassCard padded className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-ink">Send a message</h2>
              <p className="mt-1 text-sm text-muted">
                Fill in your details below and we will reply to your email.
              </p>
            </div>

            <ContactForm />
          </GlassCard>
        </div>
      </div>
    </>
  );
}
