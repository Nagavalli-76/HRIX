"use client";

import { useActionState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { submitContactForm } from "@/lib/actions/inquiries";
import { Button } from "@/components/ui/Button";

const INTEREST_OPTIONS = [
  "General Inquiry",
  "Creator Collaboration",
  "Brand Access",
  "Reels & Video Production",
  "Website Design & Development",
  "Social Media Management",
  "Digital Ads & Lead Generation",
  "Business Automation",
];

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitContactForm, null);

  if (state?.success) {
    return (
      <div
        role="status"
        className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-6 text-left"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden />
          <div>
            <h3 className="font-medium text-ink">Message received</h3>
            <p className="mt-1 text-sm text-muted">{state.message}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      {/* Honeypot field — hidden from humans */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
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
          <label htmlFor="contact-name" className="block text-xs font-medium text-ink">
            Full Name <span className="text-red-600 dark:text-red-400">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            placeholder="e.g. Rahul Sharma"
            className="mt-1.5 w-full rounded-md border border-line bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-faint focus:border-violet focus:outline-none focus:ring-1 focus:ring-violet"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-medium text-ink">
            Email Address <span className="text-red-600 dark:text-red-400">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            placeholder="you@company.com"
            className="mt-1.5 w-full rounded-md border border-line bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-faint focus:border-violet focus:outline-none focus:ring-1 focus:ring-violet"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-phone" className="block text-xs font-medium text-ink">
            Phone Number <span className="text-faint">(optional)</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            placeholder="+91 98765 43210"
            className="mt-1.5 w-full rounded-md border border-line bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-faint focus:border-violet focus:outline-none focus:ring-1 focus:ring-violet"
          />
        </div>

        <div>
          <label htmlFor="contact-interest" className="block text-xs font-medium text-ink">
            Primary Interest <span className="text-red-600 dark:text-red-400">*</span>
          </label>
          <select
            id="contact-interest"
            name="interest"
            defaultValue="General Inquiry"
            className="mt-1.5 w-full rounded-md border border-line bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-violet focus:outline-none focus:ring-1 focus:ring-violet"
          >
            {INTEREST_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-medium text-ink">
          Message <span className="text-red-600 dark:text-red-400">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          minLength={10}
          placeholder="Tell us about your project, question, or how we can help..."
          className="mt-1.5 w-full rounded-md border border-line bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-faint focus:border-violet focus:outline-none focus:ring-1 focus:ring-violet"
        />
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={isPending}>
        {isPending ? "Sending message..." : "Send message"}
      </Button>
    </form>
  );
}
