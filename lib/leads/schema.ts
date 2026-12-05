import { z } from "zod";

const requiredText = (max: number) =>
  z.string().trim().min(1, "This field is required").max(max);

const phone = z
  .string()
  .trim()
  .regex(/^\+[1-9]\d{7,14}$/, "Enter + followed by 8–15 digits, including your country code");

export const creatorLeadSchema = z
  .object({
    fullName: requiredText(120),
    whatsappNumber: phone,
    socialHandle: requiredText(200),
    niche: requiredText(100),
    followerRange: z.enum(
      ["Under 1,000", "1,000–10,000", "10,001–50,000", "50,001–100,000", "100,001–500,000", "500,000+"],
      { error: "This field is required" },
    ),
    location: requiredText(150),
    planInterest: z.enum(["", "Basic ₹99", "Creator ₹499", "Premium ₹999", "Not sure"]),
    message: z.string().trim().max(1000),
  })
  .strict();

export const brandLeadSchema = z
  .object({
    brandName: requiredText(160),
    contactPerson: requiredText(120),
    whatsappNumber: phone,
    businessEmail: z.string().trim().email("Enter a valid email address").max(254),
    websiteInstagram: z.string().trim().max(200),
    monthlyBudget: z.enum(
      ["Under $1,000", "$1,000–$5,000", "$5,001–$10,000", "$10,001–$25,000", "$25,000+"],
      { error: "This field is required" },
    ),
    campaignGoal: requiredText(300),
    message: z.string().trim().max(1000),
  })
  .strict();

export type CreatorLeadPayload = z.infer<typeof creatorLeadSchema>;
export type BrandLeadPayload = z.infer<typeof brandLeadSchema>;
export type LeadType = "creator" | "brand";
export type LeadPayload = CreatorLeadPayload | BrandLeadPayload;

export function sanitizeLeadInput(value: unknown): unknown {
  if (!value || typeof value !== "object" || Array.isArray(value)) return value;

  return Object.fromEntries(
    Object.entries(value).map(([key, entry]) => [
      key,
      typeof entry === "string"
        ? entry.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim()
        : entry,
    ]),
  );
}
