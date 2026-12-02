import type { Metadata } from "next";
import { LeadForm } from "@/components/leads/LeadForm";

export const metadata: Metadata = { title: "Join as a Creator" };

export default function JoinCreatorPage() {
  return (
    <div className="container-page py-14 md:py-20">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-violet-soft">
          Creator inquiry
        </p>
        <h1 className="text-headline mt-3">Join the HRIX creator network</h1>
        <p className="mt-4 max-w-2xl text-muted">
          Tell us about your content and goals. Our team will follow up with the right next steps.
        </p>
        <div className="mt-8">
          <LeadForm type="creator" />
        </div>
      </div>
    </div>
  );
}
