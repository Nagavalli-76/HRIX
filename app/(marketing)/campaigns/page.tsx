import type { Metadata } from "next";
import { listCampaigns } from "@/lib/api/campaigns";
import { CampaignCard } from "@/components/marketing/CampaignCard";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { getBreadcrumbSchema } from "@/lib/seo/schema";
import { SITE_URL } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "Open Campaigns",
  description:
    "Browse open creator campaigns from approved brands on HRIX, filter by category and city, and apply directly.",
  alternates: {
    canonical: "/campaigns",
  },
  openGraph: {
    title: "Open Campaigns | HRIX",
    description:
      "Browse open creator campaigns from approved brands on HRIX, filter by category and city, and apply directly.",
    url: `${SITE_URL}/campaigns`,
    siteName: "HRIX",
    images: [`${SITE_URL}/og.png`],
  },
};

export default async function CampaignsPage() {
  const campaigns = await listCampaigns();
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Campaigns", path: "/campaigns" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <div className="container-page py-16 md:py-20">
        <h1 className="text-headline">Open campaigns</h1>
        <p className="mt-4 max-w-xl text-muted">
          Campaign briefs posted by approved brands appear here so creators can review the deliverables and apply.
        </p>

        {campaigns.length === 0 ? (
          <div className="mt-10 rounded-lg border border-line bg-surface p-8 md:p-10">
            <h2 className="text-title text-ink">No open campaigns right now</h2>
            <p className="mt-2 max-w-xl text-sm text-muted leading-relaxed">
              New brand briefs are published here once approved brands post them. Create your creator profile now so brands can find your work when they search by city and category.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/register?role=creator">Join as a Creator</Button>
              <Button href="/request-brand-access" variant="secondary">
                Request brand access
              </Button>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {campaigns.map((campaign) => (
              <CampaignCard key={campaign.id} campaign={campaign} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
