import "server-only";
import { createHmac } from "node:crypto";
import type { NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function consumeLeadRateLimit(request: NextRequest): Promise<boolean> {
  const ip =
    request.headers.get("x-real-ip")?.trim() ||
    request.headers.get("cf-connecting-ip")?.trim() ||
    request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() ||
    "unknown";
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceRoleKey) throw new Error("Supabase admin configuration is missing.");

  const ipHash = createHmac("sha256", serviceRoleKey).update(ip).digest("hex");
  const supabase = createAdminClient();
  const { data, error } = await supabase.rpc("consume_lead_rate_limit", {
    p_ip_hash: ipHash,
  });

  if (error) {
    console.error("Unable to apply lead rate limit.", error.message);
    throw new Error("Unable to apply lead rate limit.");
  }
  return data === true;
}
