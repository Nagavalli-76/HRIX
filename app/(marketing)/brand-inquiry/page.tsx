import type { Metadata } from "next";
import { LeadForm } from "@/components/leads/LeadForm";

export const metadata: Metadata = { title: "Brand Inquiry" };

export default function BrandInquiryPage() {
  return (
    <div className="container-page py-14 md:py-20">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-violet-soft">
          Brand inquiry
        </p>
        <h1 className="text-headline mt-3">Let&apos;s grow your business</h1>
        <p className="mt-4 max-w-2xl text-muted">
          Share what your business is working toward. We&apos;ll be in touch to explore how HRIX can help.
        </p>
        <div className="mt-8">
          <LeadForm type="brand" />
        </div>
      </div>
    </div>
  );
}
