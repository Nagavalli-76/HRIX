"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import {
  brandLeadSchema,
  creatorLeadSchema,
  type BrandLeadPayload,
  type CreatorLeadPayload,
  type LeadType,
} from "@/lib/leads/schema";

type Props = { type: LeadType };
type FieldErrors = Record<string, string>;

function Field({
  id,
  label,
  required = false,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="w-full">
      <label htmlFor={id} className="text-label mb-1.5 block text-muted">
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const inputClass =
  "h-11 w-full rounded-md border border-line-strong bg-surface px-3.5 text-[0.9375rem] text-ink placeholder:text-faint transition-colors focus-visible:border-violet";
const selectClass =
  "h-11 w-full rounded-md border border-line-strong bg-surface px-3.5 text-[0.9375rem] text-ink transition-colors focus-visible:border-violet";
const textareaClass =
  "w-full resize-y rounded-md border border-line-strong bg-surface px-3.5 py-2.5 text-[0.9375rem] text-ink placeholder:text-faint transition-colors focus-visible:border-violet";

export function LeadForm({ type }: Props) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [submitted, setSubmitted] = useState<Record<string, string> | null>(null);
  const [whatsappFallbackUrl, setWhatsappFallbackUrl] = useState("");
  const submitting = useRef(false);
  const schema = type === "creator" ? creatorLeadSchema : brandLeadSchema;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;

    const formData = new FormData(event.currentTarget);
    const raw = Object.fromEntries(formData.entries());
    const honeypot = raw.companyFax;
    delete raw.companyFax;

    if (typeof honeypot === "string" && honeypot.length > 0) return;

    const result = schema.safeParse(raw);
    if (!result.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of result.error.issues) {
        const key = String(issue.path[0] ?? "");
        if (key && !nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      setFormError("Please check the highlighted fields and try again.");
      return;
    }

    submitting.current = true;
    setIsSubmitting(true);
    setErrors({});
    setFormError("");

    const submittedData = Object.fromEntries(
      Object.entries(result.data).map(([key, value]) => [key, String(value ?? "")]),
    );
    const whatsappText =
      type === "brand"
        ? [
            "*New Brand Inquiry - HRIX*",
            `Brand: ${submittedData.brandName}`,
            `Contact person: ${submittedData.contactPerson}`,
            `WhatsApp: ${submittedData.whatsappNumber}`,
            `Email: ${submittedData.businessEmail}`,
            `Website/Instagram: ${submittedData.websiteInstagram || "-"}`,
            `Monthly budget: ${submittedData.monthlyBudget}`,
            `Campaign goal: ${submittedData.campaignGoal}`,
            `Message: ${submittedData.message || "-"}`,
          ].join("\n")
        : [
            "*New Creator Inquiry - HRIX*",
            `Name: ${submittedData.fullName}`,
            `WhatsApp: ${submittedData.whatsappNumber}`,
            `Instagram/YouTube: ${submittedData.socialHandle}`,
            `Niche: ${submittedData.niche}`,
            `Followers: ${submittedData.followerRange}`,
            `Location: ${submittedData.location}`,
            `Plan interest: ${submittedData.planInterest || "-"}`,
            `Message: ${submittedData.message || "-"}`,
          ].join("\n");
    const whatsappUrl = buildWhatsAppLink(whatsappText);
    const saveRequest = fetch(`/api/leads/${type}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...result.data, companyFax: "" }),
    });
    if (whatsappUrl) {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }

    let saveError = "";
    try {
      const response = await saveRequest;
      const responseBody = (await response.json()) as {
        success?: boolean;
        error?: string;
      };

      if (!response.ok || !responseBody.success) {
        saveError = responseBody.error || "We couldn’t save your details right now.";
      }
    } catch {
      saveError = "We couldn’t reach the server to save your details.";
    } finally {
      submitting.current = false;
      setIsSubmitting(false);
    }

    if (whatsappUrl) {
      setWhatsappFallbackUrl(whatsappUrl);
    }

    if (saveError) {
      setFormError(
        whatsappUrl
          ? `${saveError} You can still continue on WhatsApp.`
          : `${saveError} Please try again later.`,
      );
      return;
    }

    setSubmitted(submittedData);
  }

  if (submitted) {
    return (
      <section
        aria-live="polite"
        className="rounded-xl border border-line-strong bg-surface/70 p-6 shadow-card sm:p-8"
      >
        <div className="mx-auto max-w-xl text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-violet/40 bg-violet/10 text-violet-soft">
            <span aria-hidden="true" className="text-xl">✓</span>
          </div>
          <h2 className="text-title mt-5">Thank you. Our team will contact you shortly.</h2>
          {whatsappFallbackUrl ? (
            <Button
              href={whatsappFallbackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6"
            >
              Continue to WhatsApp
            </Button>
          ) : null}
          {!whatsappFallbackUrl && !process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ? (
            <p className="mt-4 text-sm text-muted">
              WhatsApp isn’t configured yet. Our team will be in touch shortly.
            </p>
          ) : null}
        </div>
      </section>
    );
  }

  function input(
    key: keyof CreatorLeadPayload | keyof BrandLeadPayload,
    label: string,
    options: { required?: boolean; type?: string; maxLength?: number; placeholder?: string } = {},
  ) {
    const fieldId = String(key);
    const error = errors[fieldId];
    return (
      <Field
        id={fieldId}
        label={label}
        required={options.required}
        error={error}
      >
        <input
          id={fieldId}
          name={fieldId}
          type={options.type ?? "text"}
          required={options.required}
          maxLength={options.maxLength}
          placeholder={options.placeholder}
          autoComplete={fieldId === "whatsappNumber" ? "tel" : undefined}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? `${fieldId}-error` : undefined}
          className={`${inputClass} ${error ? "border-danger" : ""}`}
        />
      </Field>
    );
  }

  function select(
    key: keyof CreatorLeadPayload | keyof BrandLeadPayload,
    label: string,
    values: string[],
    required = true,
    placeholder = "Choose an option",
  ) {
    const fieldId = String(key);
    const error = errors[fieldId];
    return (
      <Field id={fieldId} label={label} required={required} error={error}>
        <select
          id={fieldId}
          name={fieldId}
          required={required}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? `${fieldId}-error` : undefined}
          className={`${selectClass} ${error ? "border-danger" : ""}`}
        >
          <option value="">{placeholder}</option>
          {values.map((value) => (
            <option key={value} value={value}>{value}</option>
          ))}
        </select>
      </Field>
    );
  }

  function messageField() {
    const fieldId = "message";
    const error = errors[fieldId];
    return (
      <Field id={fieldId} label="Short message" error={error}>
        <textarea
          id={fieldId}
          name={fieldId}
          rows={4}
          maxLength={1000}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? `${fieldId}-error` : undefined}
          className={`${textareaClass} ${error ? "border-danger" : ""}`}
          placeholder="Anything else you would like us to know?"
        />
      </Field>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="rounded-xl border border-line-strong bg-surface/70 p-5 shadow-card sm:p-8"
    >
      <div aria-hidden="true" className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="companyFax">Leave this field empty</label>
        <input id="companyFax" name="companyFax" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {type === "creator" ? (
          <>
            {input("fullName", "Full name", { required: true, maxLength: 120, placeholder: "Your full name" })}
            {input("whatsappNumber", "WhatsApp number with country code", { required: true, type: "tel", maxLength: 16 })}
            {input("socialHandle", "Instagram/YouTube handle", { required: true, maxLength: 200, placeholder: "@yourhandle or channel URL" })}
            {input("niche", "Niche/category", { required: true, maxLength: 100, placeholder: "e.g. travel, technology, food" })}
            {select("followerRange", "Follower range", ["Under 1,000", "1,000–10,000", "10,001–50,000", "50,001–100,000", "100,001–500,000", "500,000+"])}
            {input("location", "Country and city", { required: true, maxLength: 150, placeholder: "Country, city" })}
            {select("planInterest", "Plan interest", ["Basic ₹99", "Creator ₹499", "Premium ₹999", "Not sure"], false, "Choose a plan (optional)")}
            <div className="sm:col-span-2">{messageField()}</div>
          </>
        ) : (
          <>
            {input("brandName", "Brand name", { required: true, maxLength: 160, placeholder: "Your brand or business" })}
            {input("contactPerson", "Contact person", { required: true, maxLength: 120, placeholder: "Full name" })}
            {input("whatsappNumber", "WhatsApp number with country code", { required: true, type: "tel", maxLength: 16 })}
            {input("businessEmail", "Business email", { required: true, type: "email", maxLength: 254, placeholder: "you@company.com" })}
            {input("websiteInstagram", "Website/Instagram", { maxLength: 200, placeholder: "https:// or @handle (optional)" })}
            {select("monthlyBudget", "Monthly marketing budget", ["Under $1,000", "$1,000–$5,000", "$5,001–$10,000", "$10,001–$25,000", "$25,000+"])}
            <div className="sm:col-span-2">
              {input("campaignGoal", "Campaign goal", { required: true, maxLength: 300, placeholder: "What would you like to achieve?" })}
            </div>
            <div className="sm:col-span-2">{messageField()}</div>
          </>
        )}
      </div>

      {formError ? (
        <p role="alert" className="mt-5 rounded-md border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger">
          {formError}
        </p>
      ) : null}
      {whatsappFallbackUrl ? (
        <Button
          href={whatsappFallbackUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5"
        >
          Continue to WhatsApp
        </Button>
      ) : null}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" disabled={isSubmitting} aria-busy={isSubmitting}>
          {isSubmitting ? "Submitting…" : "Submit inquiry"}
        </Button>
        <p className="text-xs text-faint">Fields marked with * are required.</p>
      </div>
    </form>
  );
}
