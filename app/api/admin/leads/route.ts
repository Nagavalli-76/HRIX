import { NextResponse, type NextRequest } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  verifyAdminSessionToken,
} from "@/lib/leads/admin-auth";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET(request: NextRequest) {
  const password = process.env.ADMIN_PASSWORD;
  const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  if (!password || !token || !verifyAdminSessionToken(token, password)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const supabase = createAdminClient();
    const rows: unknown[] = [];
    const pageSize = 500;

    for (let offset = 0; ; offset += pageSize) {
      const { data, error } = await supabase
        .from("leads")
        .select("id, type, payload, whatsapp_status, created_at")
        .order("created_at", { ascending: false })
        .range(offset, offset + pageSize - 1);
      if (error) {
        console.error("Unable to load admin leads.");
        return NextResponse.json({ error: "Unable to load leads." }, { status: 500 });
      }

      rows.push(...(data ?? []));
      if (!data || data.length < pageSize) break;
    }

    return NextResponse.json({ leads: rows });
  } catch {
    console.error("Unable to load admin leads.");
    return NextResponse.json({ error: "Unable to load leads." }, { status: 503 });
  }
}
