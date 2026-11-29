"use server";

import { headers } from "next/headers";
import { createAdminClient } from "@/lib/supabase/admin";
import { siteConfig } from "@/src/config/site";

export interface InquiryActionState {
  success?: boolean;
  error?: string;
  message?: string;
}

// Simple in-memory rate limiter per IP (resets on cold start)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;
const ipRequests = new Map<string, number[]>();

async function getClientIp(): Promise<string> {
  const headerList = await headers();
  const forwarded = headerList.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return headerList.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS,
  );
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function sendAdminNotification(subject: string, html: string): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("[HRIX Inquiries] RESEND_API_KEY not set; skipping email notification.");
    return;
  }

  const from = process.env.HRIX_EMAIL_FROM || "HRIX <noreply@hrix.app>";
  const to = process.env.HRIX_ADMIN_EMAIL || siteConfig.contact.email || "hrixofficial@gmail.com";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from, to: [to], subject, html }),
    });
    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      console.error(`[HRIX Inquiries] Resend API error (${res.status}): ${errText}`);
    }
  } catch (err) {
    console.error("[HRIX Inquiries] Network error sending email:", err);
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function submitContactForm(
  _prevState: InquiryActionState | null,
  formData: FormData,
): Promise<InquiryActionState> {
  // Honeypot check
  const honeypot = (formData.get("website") as string) || "";
  if (honeypot.trim().length > 0) {
    return { success: true, message: "Thank you. Your message has been received." };
  }

  const name = ((formData.get("name") as string) || "").trim();
  const email = ((formData.get("email") as string) || "").trim();
  const phone = ((formData.get("phone") as string) || "").trim();
  const interest = ((formData.get("interest") as string) || "General Inquiry").trim();
  const message = ((formData.get("message") as string) || "").trim();

  if (name.length < 2) {
    return { error: "Please enter your full name." };
  }
  if (!isValidEmail(email)) {
    return { error: "Please enter a valid email address." };
  }
  if (message.length < 10) {
    return { error: "Please enter a message of at least 10 characters." };
  }

  const ip = await getClientIp();
  if (isRateLimited(ip)) {
    return { error: "Too many submissions from your connection. Please wait a few minutes and try again." };
  }

  try {
    const supabase = createAdminClient();
    const { error } = await supabase.from("contact_messages").insert({
      name,
      email,
      phone: phone || null,
      interest,
      message,
      ip_address: ip,
    });

    if (error) {
      console.error("[HRIX Contact] Supabase insert error:", error);
      return {
        error: "Unable to save your message right now. Please try again or email us directly.",
      };
    }
  } catch (err) {
    console.error("[HRIX Contact] Unexpected error:", err);
    return { error: "Unable to submit right now. Please try again shortly." };
  }

  const html = `
    <div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:24px;border:1px solid #e4e2dd;border-radius:8px;">
      <h2 style="margin:0 0 16px;font-size:18px;">New Contact Form Message</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Phone:</strong> ${phone ? escapeHtml(phone) : "Not provided"}</p>
      <p><strong>Interest:</strong> ${escapeHtml(interest)}</p>
      <p><strong>Message:</strong></p>
      <p style="white-space:pre-wrap;background:#faf9f6;padding:12px;border-radius:6px;">${escapeHtml(message)}</p>
    </div>
  `;

  await sendAdminNotification(`New Contact: ${name} (${interest})`, html);

  return {
    success: true,
    message: "Your message has been sent. We typically respond within 24 to 48 business hours (Monday to Saturday).",
  };
}

export async function submitBrandInquiry(
  _prevState: InquiryActionState | null,
  formData: FormData,
): Promise<InquiryActionState> {
  // Honeypot check
  const honeypot = (formData.get("website") as string) || "";
  if (honeypot.trim().length > 0) {
    return { success: true, message: "Thank you. Your brand access request has been received." };
  }

  const companyName = ((formData.get("company_name") as string) || "").trim();
  const contactPerson = ((formData.get("contact_person") as string) || "").trim();
  const email = ((formData.get("email") as string) || "").trim();
  const phone = ((formData.get("phone") as string) || "").trim();
  const category = ((formData.get("category") as string) || "").trim();
  const monthlyBudgetRange = ((formData.get("monthly_budget_range") as string) || "").trim();
  const goal = ((formData.get("goal") as string) || "").trim();
  const message = ((formData.get("message") as string) || "").trim();

  if (companyName.length < 2) {
    return { error: "Please enter your company or brand name." };
  }
  if (contactPerson.length < 2) {
    return { error: "Please enter the contact person's name." };
  }
  if (!isValidEmail(email)) {
    return { error: "Please enter a valid work email address." };
  }
  if (phone.length < 8) {
    return { error: "Please enter a valid phone number." };
  }
  if (!category) {
    return { error: "Please select your business category." };
  }
  if (!monthlyBudgetRange) {
    return { error: "Please select an estimated monthly budget range." };
  }
  if (goal.length < 3) {
    return { error: "Please briefly describe your primary goal." };
  }

  const ip = await getClientIp();
  if (isRateLimited(ip)) {
    return { error: "Too many submissions from your connection. Please wait a few minutes and try again." };
  }

  try {
    const supabase = createAdminClient();
    const { error } = await supabase.from("brand_inquiries").insert({
      company_name: companyName,
      contact_person: contactPerson,
      email,
      phone,
      category,
      monthly_budget_range: monthlyBudgetRange,
      goal,
      message: message || null,
      status: "pending",
      ip_address: ip,
    });

    if (error) {
      console.error("[HRIX Brand Inquiry] Supabase insert error:", error);
      return {
        error: "Unable to submit your request right now. Please try again shortly.",
      };
    }
  } catch (err) {
    console.error("[HRIX Brand Inquiry] Unexpected error:", err);
    return { error: "Unable to submit right now. Please try again shortly." };
  }

  const html = `
    <div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:24px;border:1px solid #e4e2dd;border-radius:8px;">
      <h2 style="margin:0 0 16px;font-size:18px;">New Brand Access Request</h2>
      <p><strong>Company:</strong> ${escapeHtml(companyName)}</p>
      <p><strong>Contact Person:</strong> ${escapeHtml(contactPerson)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
      <p><strong>Category:</strong> ${escapeHtml(category)}</p>
      <p><strong>Monthly Budget:</strong> ${escapeHtml(monthlyBudgetRange)}</p>
      <p><strong>Goal:</strong> ${escapeHtml(goal)}</p>
      ${message ? `<p><strong>Message:</strong></p><p style="white-space:pre-wrap;background:#faf9f6;padding:12px;border-radius:6px;">${escapeHtml(message)}</p>` : ""}
    </div>
  `;

  await sendAdminNotification(`Brand Access Request: ${companyName}`, html);

  return {
    success: true,
    message:
      "Thank you. Your brand access request has been submitted. Our team reviews every brand manually and will get back to you within 24 to 48 business hours.",
  };
}
