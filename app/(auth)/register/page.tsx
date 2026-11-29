import type { Metadata } from "next";
import { RoleSelector } from "@/features/onboarding/RoleSelector";

export const metadata: Metadata = {
  title: "Join HRIX",
  description:
    "Create an account on HRIX to join as a creator or request brand access.",
};

interface Props {
  searchParams: Promise<{ role?: string; plan?: string }>;
}

export default async function RegisterPage({ searchParams }: Props) {
  const { role, plan } = await searchParams;
  const initialRole = role === "brand" ? "brand" : role === "creator" ? "creator" : undefined;
  const initialPlan =
    plan === "entry" || plan === "profile-audit" || plan === "creator-growth"
      ? plan
      : undefined;

  return <RoleSelector initialRole={initialRole} initialPlan={initialPlan} />;
}

