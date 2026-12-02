import type { Metadata } from "next";
import { AdminLeadLogin } from "@/components/leads/AdminLeadLogin";
import { AdminLeadTable } from "@/components/leads/AdminLeadTable";
import { hasAdminSession } from "@/lib/leads/admin-auth";

export const metadata: Metadata = {
  title: "Lead Inbox",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminLeadsPage() {
  const authenticated = await hasAdminSession();

  return (
    <div className="container-page min-h-[70vh] py-12 md:py-16">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-violet-soft">
          HRIX lead inbox
        </p>
        <h1 className="text-headline mt-3">Lead inquiries</h1>
        {authenticated ? (
          <div className="mt-5">
            <AdminLeadTable />
          </div>
        ) : (
          <div className="mt-6 max-w-md rounded-xl border border-line-strong bg-surface/70 p-6 shadow-card">
            <p className="text-sm text-muted">Enter the admin password to view submitted inquiries.</p>
            <AdminLeadLogin />
          </div>
        )}
      </div>
    </div>
  );
}
