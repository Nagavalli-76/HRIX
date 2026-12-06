import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { consumeLeadRateLimit } from "@/lib/leads/rate-limit";
import {
  brandLeadSchema,
  creatorLeadSchema,
  sanitizeLeadInput,
  type LeadType,
} from "@/lib/leads/schema";
import { sendLeadToWhatsApp } from "@/lib/whatsapp-server";

export async function submitLead(request: NextRequest, type: LeadType) {
  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return NextResponse.json({ error: "Please submit a valid form." }, { status: 400 });
  }

  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return NextResponse.json({ error: "Please submit a valid form." }, { status: 400 });
  }

  const body = input as Record<string, unknown>;
  if (typeof body.companyFax === "string" && body.companyFax.length > 0) {
    return NextResponse.json({ success: true });
  }

  const leadFields = Object.fromEntries(
    Object.entries(body).filter(([key]) => key !== "companyFax"),
  );
  const schema = type === "creator" ? creatorLeadSchema : brandLeadSchema;
  const parsed = schema.safeParse(sanitizeLeadInput(leadFields));
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the highlighted fields and try again." },
      { status: 400 },
    );
  }

  let supabase: ReturnType<typeof createAdminClient>;
  let leadId: string;
  try {
    const allowed = await consumeLeadRateLimit(request);
    if (!allowed) {
      return NextResponse.json(
        { error: "Too many submissions. Please try again later." },
        { status: 429 },
      );
    }

    supabase = createAdminClient();
    const { data: lead, error: insertError } = await supabase
      .from("leads")
      .insert({
        type,
        payload: parsed.data,
      })
      .select("id")
      .single();

    if (insertError || !lead) {
      console.error("Unable to save lead to Supabase.", insertError?.message ?? "No lead returned.");
      return NextResponse.json(
        { error: "We couldn’t save your details. Please try again." },
        { status: 500 },
      );
    }
    leadId = lead.id;
  } catch (error) {
    console.error(
      "Lead submission could not be completed.",
      error instanceof Error ? error.message : "Unknown server error.",
    );
    return NextResponse.json(
      { error: "We couldn’t save your details. Please try again." },
      { status: 503 },
    );
  }

  let whatsapp: Awaited<ReturnType<typeof sendLeadToWhatsApp>>;
  try {
    whatsapp = await sendLeadToWhatsApp(type, parsed.data);
  } catch {
    whatsapp = { status: "failed", error: "WhatsApp request failed." };
  }

  try {
    const { error: updateError } = await supabase
      .from("leads")
      .update({
        whatsapp_status: whatsapp.status,
        whatsapp_error: whatsapp.error,
      })
      .eq("id", leadId);

    if (updateError) console.error("Unable to update lead delivery status.");
  } catch {
    console.error("Unable to update lead delivery status.");
  }

  return NextResponse.json({ success: true });
}
