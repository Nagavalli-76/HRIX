"use client";

import { useActionState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { submitBrandInquiry } from "@/lib/actions/inquiries";
import { Button } from "@/components/ui/Button";

const CATEGORIES = [
  "Retail & Local Shops",
  "Food, Cafes & Restaurants",
  "Healthcare & Clinics",
  "Beauty & Personal Care",
  "Fashion & Apparel",
  "Education & Coaching",
  "Real Estate",
  "Technology & SaaS",
  "Other",
];

const BUDGET_RANGES = [
  "Under ₹15,000 / month",
  "₹15,000 – ₹35,000 / month",
  "₹35,000 – ₹75,000 / month",
  "₹75,000+ / month",
  "One-time campaign / Not sure yet",
];

export function BrandInquiryForm() {
  const [state, formAction, isPending] = useActionState(submitBrandInquiry, null);

  if (state?.success) {
    return (
      <div
        role="status"
        className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-6 text-left"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden />
          <div>
            <h3 className="font-medium text-ink">Request submitted</h3>
            <p className="mt-1 text-sm text-muted">{state.message}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      {/* Honeypot field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="brand-website">Website</label>
        <input id="brand-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {state?.error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-md border border-red-500/30 bg-red-500/10 p-3.5 text-sm text-red-700 dark:text-red-300"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <span>{state.error}</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="brand-company" className="block text-xs font-medium text-ink">
            Company / Brand Name <span className="text-red-600 dark:text-red-400">*</span>
          </label>
          <input
            id="brand-company"
            name="company_name"
            type="text"
            required
            placeholder="e.g. Kaveri Coffee Roasters"
            className="mt-1.5 w-full rounded-md border border-line bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-faint focus:border-violet focus:outline-none focus:ring-1 focus:ring-violet"
          />
        </div>

        <div>
          <label htmlFor="brand-person" className="block text-xs font-medium text-ink">
            Contact Person <span className="text-red-600 dark:text-red-400">*</span>
          </label>
          <input
            id="brand-person"
            name="contact_person"
            type="text"
            required
            placeholder="e.g. Priya Nair"
            className="mt-1.5 w-full rounded-md border border-line bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-faint focus:border-violet focus:outline-none focus:ring-1 focus:ring-violet"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="brand-email" className="block text-xs font-medium text-ink">
            Work Email <span className="text-red-600 dark:text-red-400">*</span>
          </label>
          <input
            id="brand-email"
            name="email"
            type="email"
            required
            placeholder="priya@company.in"
            className="mt-1.5 w-full rounded-md border border-line bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-faint focus:border-violet focus:outline-none focus:ring-1 focus:ring-violet"
          />
        </div>

        <div>
          <label htmlFor="brand-phone" className="block text-xs font-medium text-ink">
            Phone / WhatsApp Number <span className="text-red-600 dark:text-red-400">*</span>
          </label>
          <input
            id="brand-phone"
            name="phone"
            type="tel"
            required
            placeholder="+91 98765 43210"
            className="mt-1.5 w-full rounded-md border border-line bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-faint focus:border-violet focus:outline-none focus:ring-1 focus:ring-violet"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="brand-category" className="block text-xs font-medium text-ink">
            Business Category <span className="text-red-600 dark:text-red-400">*</span>
          </label>
          <select
            id="brand-category"
            name="category"
            required
            defaultValue=""
            className="mt-1.5 w-full rounded-md border border-line bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-violet focus:outline-none focus:ring-1 focus:ring-violet"
          >
            <option value="" disabled>
              Select a category
            </option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="brand-budget" className="block text-xs font-medium text-ink">
            Monthly Budget Range <span className="text-red-600 dark:text-red-400">*</span>
          </label>
          <select
            id="brand-budget"
            name="monthly_budget_range"
            required
            defaultValue=""
            className="mt-1.5 w-full rounded-md border border-line bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-violet focus:outline-none focus:ring-1 focus:ring-violet"
          >
            <option value="" disabled>
              Select budget range
            </option>
            {BUDGET_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="brand-goal" className="block text-xs font-medium text-ink">
          Primary Goal <span className="text-red-600 dark:text-red-400">*</span>
        </label>
        <input
          id="brand-goal"
          name="goal"
          type="text"
          required
          placeholder="e.g. Find local creators in Hyderabad for store launch reels"
          className="mt-1.5 w-full rounded-md border border-line bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-faint focus:border-violet focus:outline-none focus:ring-1 focus:ring-violet"
        />
      </div>

      <div>
        <label htmlFor="brand-message" className="block text-xs font-medium text-ink">
          Additional Details <span className="text-faint">(optional)</span>
        </label>
        <textarea
          id="brand-message"
          name="message"
          rows={4}
          placeholder="Share your website, social handle, target cities, or timeline..."
          className="mt-1.5 w-full rounded-md border border-line bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-faint focus:border-violet focus:outline-none focus:ring-1 focus:ring-violet"
        />
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={isPending}>
        {isPending ? "Submitting request..." : "Request brand access"}
      </Button>
      <p className="text-center text-xs text-faint">
        Brand accounts are reviewed and approved manually by our team before dashboard access is enabled.
      </p>
    </form>
  );
}
