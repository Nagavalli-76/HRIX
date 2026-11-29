import type { Metadata } from "next";
import { BrandInquiryForm } from "@/components/marketing/BrandInquiryForm";
import { GlassCard } from "@/components/ui/GlassCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { getBreadcrumbSchema } from "@/lib/seo/schema";
import { SITE_URL } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "Request Brand Access",
  description:
    "Apply for a brand account on HRIX to browse creator profiles and manage collaborations.",
  alternates: { canonical: "/request-brand-access" },
  openGraph: {
    title: "Request Brand Access | HRIX",
    description:
      "Apply for a brand account on HRIX to browse creator profiles and manage collaborations.",
    url: `${SITE_URL}/request-brand-access`,
    siteName: "HRIX",
    images: [`${SITE_URL}/og.png`],
  },
};

export default function RequestBrandAccessPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Brands", path: "/brands" },
    { name: "Request Brand Access", path: "/request-brand-access" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <div className="container-page py-16 md:py-24">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-headline">Request brand access</h1>
          <p className="mt-4 text-muted">
            We onboard brands manually to keep the creator directory relevant and reliable.
            Share your business details below, and our team will review your request and follow up with next steps.
          </p>

          <GlassCard padded className="mt-8">
            <BrandInquiryForm />
          </GlassCard>
        </div>
      </div>
    </>
  );
}
