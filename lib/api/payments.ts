import type { Invoice, Subscription } from "@/types";
import { createClient } from "@/lib/supabase/server";

export async function getSubscription(): Promise<Subscription> {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) return { status: "none", planName: "HRIX Entry", priceInr: 99 };

  const { data, error } = await supabase
    .from("user_subscriptions")
    .select("status, renews_on, subscription_plans(name, price)")
    .eq("user_id", userData.user.id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) throw new Error(`Unable to load subscription: ${error.message}`);
  if (!data) return { status: "none", planName: "HRIX Entry", priceInr: 99 };

  const plan = (data as any).subscription_plans;
  const planName = plan?.name === "Profile Audit" || plan?.name === "Creator Growth"
    ? plan.name
    : "HRIX Entry";
  return {
    status: data.status,
    planName,
    priceInr: Number(plan?.price ?? 99),
    renewsOn: data.renews_on ?? undefined,
  };
}

export async function listInvoices(): Promise<Invoice[]> {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) return [];

  const { data, error } = await supabase
    .from("invoices")
    .select("id, description, amount_inr, issued_on, status")
    .eq("user_id", userData.user.id)
    .order("issued_on", { ascending: false });
  if (error) throw new Error(`Unable to load invoices: ${error.message}`);
  return (data ?? []).map((invoice) => ({
    id: invoice.id,
    description: invoice.description,
    amountInr: Number(invoice.amount_inr),
    issuedOn: invoice.issued_on,
    status: invoice.status,
  }));
}

export async function listAllInvoicesForAdmin(): Promise<Invoice[]> {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) throw new Error("Authentication required");

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userData.user.id)
    .single();
  if (profileError || profile?.role !== "admin") throw new Error("Admin authorization required");

  const { data, error } = await supabase
    .from("invoices")
    .select("id, description, amount_inr, issued_on, status")
    .order("issued_on", { ascending: false });
  if (error) throw new Error(`Unable to load payment activity: ${error.message}`);
  return (data ?? []).map((invoice) => ({
    id: invoice.id,
    description: invoice.description,
    amountInr: Number(invoice.amount_inr),
    issuedOn: invoice.issued_on,
    status: invoice.status,
  }));
}
