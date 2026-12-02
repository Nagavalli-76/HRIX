import type { Metadata } from "next";
import { getSubscription, listInvoices } from "@/lib/api/payments";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatDate, formatInr } from "@/lib/format";

export const metadata: Metadata = { title: "Membership" };

const STATUS_TONE = {
  active: "success",
  "past-due": "warning",
  canceled: "neutral",
  none: "neutral",
} as const;

const STATUS_LABEL = {
  active: "Active",
  "past-due": "Past due",
  canceled: "Canceled",
  none: "Not registered",
} as const;

export default async function SubscriptionPage() {
  const [subscription, invoices] = await Promise.all([getSubscription(), listInvoices()]);

  return (
    <div>
      <h1 className="text-headline">Membership</h1>
      <p className="mt-2 text-muted">Manage your HRIX Entry membership and annual creator services.</p>

      <GlassCard tone="raised" className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <p className="font-medium text-ink">{subscription.planName}</p>
            <Badge tone={STATUS_TONE[subscription.status]}>{STATUS_LABEL[subscription.status]}</Badge>
          </div>
          <p className="mt-1 text-sm text-muted">
            {subscription.status === "none"
              ? `Register for ${formatInr(subscription.priceInr)}/month to activate your creator workspace.`
              : `${formatInr(subscription.priceInr)}${
                  subscription.planName === "Profile Audit" || subscription.planName === "Creator Growth"
                    ? "/year"
                    : "/month"
                }${subscription.renewsOn ? ` · renews ${formatDate(subscription.renewsOn)}` : ""}`}
          </p>
        </div>
        <Button href="/pricing" variant="secondary" size="sm">
          {subscription.status === "none" ? "Register for ₹99/month" : "Manage plan"}
        </Button>
      </GlassCard>

      <h2 className="text-title mt-10">Payment history</h2>
      <div className="mt-4 space-y-3">
        {invoices.length === 0 ? (
          <EmptyState
            title="No payment history yet"
            body="Invoices for your membership, profile audit or growth plan will appear here once payment integration is connected."
          />
        ) : (
          invoices.map((invoice) => (
            <GlassCard key={invoice.id} className="flex items-center justify-between gap-4">
              <div>
                <p className="font-medium text-ink">{invoice.description}</p>
                <p className="text-sm text-faint">{formatDate(invoice.issuedOn)}</p>
              </div>
              <span className="font-medium text-ink">{formatInr(invoice.amountInr)}</span>
            </GlassCard>
          ))
        )}
      </div>
    </div>
  );
}
