import "server-only";
import type { BrandLeadPayload, CreatorLeadPayload, LeadPayload, LeadType } from "@/lib/leads/schema";

type WhatsAppResult = {
  status: "not_configured" | "sent" | "failed";
  error: string | null;
};

const CREATOR_FIELDS: (keyof CreatorLeadPayload)[] = [
  "fullName",
  "whatsappNumber",
  "socialHandle",
  "niche",
  "followerRange",
  "location",
  "planInterest",
  "message",
];

const BRAND_FIELDS: (keyof BrandLeadPayload)[] = [
  "brandName",
  "contactPerson",
  "whatsappNumber",
  "businessEmail",
  "websiteInstagram",
  "monthlyBudget",
  "campaignGoal",
  "message",
];

function templateValue(value: unknown): string {
  const line = String(value ?? "")
    .replace(/[\r\n\t]+/g, " ")
    .replace(/ {4,}/g, " ")
    .trim()
    .slice(0, 200);
  return line || "-";
}

function safeError(value: string, token: string): string {
  return value
    .replaceAll(token, "[redacted]")
    .replace(/\+?\d[\d\s().-]{7,}\d/g, "[redacted phone]")
    .slice(0, 1000);
}

export function sendLeadToWhatsApp(
  type: "creator",
  payload: CreatorLeadPayload,
): Promise<WhatsAppResult>;
export function sendLeadToWhatsApp(
  type: "brand",
  payload: BrandLeadPayload,
): Promise<WhatsAppResult>;
export function sendLeadToWhatsApp(
  type: LeadType,
  payload: LeadPayload,
): Promise<WhatsAppResult>;
export async function sendLeadToWhatsApp(
  type: LeadType,
  payload: LeadPayload,
): Promise<WhatsAppResult> {
  const token = process.env.WHATSAPP_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const adminNumber = process.env.WHATSAPP_ADMIN_NUMBER;
  if (!token || !phoneNumberId || !adminNumber) {
    return { status: "not_configured", error: null };
  }

  const version = process.env.WHATSAPP_API_VERSION || "v21.0";
  const template = type === "creator" ? "hrix_creator_lead" : "hrix_brand_lead";
  const values =
    type === "creator"
      ? CREATOR_FIELDS.map((field) =>
          templateValue((payload as CreatorLeadPayload)[field]),
        )
      : BRAND_FIELDS.map((field) =>
          templateValue((payload as BrandLeadPayload)[field]),
        );
  const parameters = values.map((text) => ({ type: "text", text }));

  try {
    const response = await fetch(
      `https://graph.facebook.com/${version}/${encodeURIComponent(phoneNumberId)}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to: adminNumber,
          type: "template",
          template: {
            name: template,
            language: { code: "en" },
            components: [{ type: "body", parameters }],
          },
        }),
      },
    );

    if (response.ok) return { status: "sent", error: null };

    const result = (await response.json().catch(() => null)) as
      | { error?: { message?: string } }
      | null;
    const message = result?.error?.message || `WhatsApp API returned HTTP ${response.status}.`;
    return { status: "failed", error: safeError(message, token) };
  } catch (error) {
    const message = error instanceof Error ? error.message : "WhatsApp request failed.";
    return { status: "failed", error: safeError(message, token) };
  }
}
