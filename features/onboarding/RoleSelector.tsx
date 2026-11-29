"use client";

import { useState, useActionState } from "react";
import Link from "next/link";
import { Megaphone, Sparkles, Check, ArrowRight } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";
import { signUpAction } from "@/lib/actions/auth";
import { creatorPlans } from "@/data/pricing";

type Role = "creator" | "brand";
type PlanId = "entry" | "profile-audit" | "creator-growth";

export function RoleSelector({
  initialRole = "creator",
  initialPlan,
}: {
  initialRole?: Role;
  initialPlan?: PlanId;
}) {
  const [role, setRole] = useState<Role | undefined>(initialRole);
  const [selectedPlan, setSelectedPlan] = useState<PlanId>(
    initialPlan && ["entry", "profile-audit", "creator-growth"].includes(initialPlan)
      ? initialPlan
      : "entry"
  );
  const [state, formAction, isPending] = useActionState(signUpAction, null);

  const activePlanData =
    creatorPlans.find((p) => p.id === selectedPlan) || creatorPlans[0];

  return (
    <GlassCard tone="raised" className="max-w-xl mx-auto">
      <h1 className="text-title">Join HRIX</h1>
      <p className="mt-1 text-sm text-muted">
        Choose how you&apos;ll use the platform.
      </p>

      {/* Role Picker */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        <RoleOption
          active={role === "creator"}
          icon={<Sparkles className="h-5 w-5" aria-hidden />}
          label="Creator"
          subtitle="Build profile & earn"
          onClick={() => setRole("creator")}
        />
        <RoleOption
          active={role === "brand"}
          icon={<Megaphone className="h-5 w-5" aria-hidden />}
          label="Brand"
          subtitle="By Request"
          onClick={() => setRole("brand")}
        />
      </div>

      {/* Brand Flow: Route to Request Brand Access */}
      {role === "brand" ? (
        <div className="mt-6 space-y-5 border-t border-line pt-6">
          <div className="rounded-xl border border-violet/30 bg-violet/5 p-4 sm:p-5">
            <div className="flex items-center gap-2">
              <Badge tone="violet">Manual Onboarding</Badge>
              <span className="text-xs text-muted">Managed Directory Access</span>
            </div>
            <h2 className="mt-3 text-lg font-semibold text-ink">
              Brand Account Inquiries
            </h2>
            <p className="mt-1.5 text-sm text-muted leading-relaxed">
              We review and onboard brand partners individually to maintain verified collaborations,
              curated creator discovery, and guaranteed escrow protections.
            </p>
          </div>

          <Button
            href="/request-brand-access"
            size="lg"
            className="w-full flex items-center justify-center gap-2"
          >
            <span>Request Brand Access</span>
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Button>

          <p className="text-center text-xs text-muted">
            Looking to browse creator previews first?{" "}
            <Link href="/creators" className="text-ink underline underline-offset-4">
              Explore Creator Directory
            </Link>
          </p>
        </div>
      ) : null}

      {/* Creator Flow: Membership Plan Selector + Signup */}
      {role === "creator" ? (
        <div className="mt-6 space-y-6 border-t border-line pt-6">
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted">
                Select Your Plan
              </label>
              <Link
                href="/pricing"
                target="_blank"
                className="text-xs text-violet hover:underline"
              >
                Compare details
              </Link>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-3">
              {creatorPlans.map((plan) => {
                const isSelected = selectedPlan === plan.id;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setSelectedPlan(plan.id)}
                    className={cn(
                      "flex flex-col justify-between rounded-lg border p-3 text-left transition-all",
                      isSelected
                        ? "border-violet bg-violet/10 ring-1 ring-violet shadow-sm"
                        : "border-line bg-card/40 hover:border-line-strong text-muted"
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-ink">
                          {plan.name}
                        </span>
                        {isSelected ? (
                          <Check className="h-4 w-4 text-violet shrink-0" />
                        ) : null}
                      </div>
                      <p className="mt-1 font-display text-lg font-bold text-ink">
                        ₹{plan.price}
                        <span className="text-xs font-normal text-muted">
                          {plan.billingPeriod}
                        </span>
                      </p>
                    </div>
                    <p className="mt-2 text-xs text-muted line-clamp-2">
                      {plan.tagline}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex items-center gap-2 text-xs text-muted bg-surface/50 rounded-md px-3 py-2 border border-line">
              <span className="font-medium text-ink">Selected:</span>
              <span>{activePlanData.name} (₹{activePlanData.price}{activePlanData.billingPeriod})</span>
              <span className="text-faint">·</span>
              <span className="text-violet">{activePlanData.validityDuration} validity</span>
            </div>
          </div>

          {state?.error ? (
            <div
              role="alert"
              className="rounded-md border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-600 dark:text-red-300"
            >
              {state.error}
            </div>
          ) : null}
          {state?.message ? (
            <div
              role="status"
              className="rounded-md border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-600 dark:text-emerald-300"
            >
              {state.message}
            </div>
          ) : null}

          <form action={formAction} className="space-y-4">
            <input type="hidden" name="role" value="creator" />
            <input type="hidden" name="plan" value={selectedPlan} />

            <Input
              label="Full name"
              name="name"
              autoComplete="name"
              placeholder="e.g. Priya Sharma"
              required
            />
            <Input
              label="Email address"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="priya@example.com"
              required
            />
            <Input
              label="Password"
              type="password"
              name="password"
              autoComplete="new-password"
              placeholder="At least 6 characters"
              required
            />

            <Button
              type="submit"
              size="lg"
              className="w-full mt-2"
              disabled={isPending}
            >
              {isPending
                ? "Creating account..."
                : `Continue to creator onboarding (${activePlanData.name})`}
            </Button>
          </form>

          {/* Legal Compliance Links */}
          <p className="text-center text-xs text-muted leading-relaxed pt-2">
            By creating an account, you agree to our{" "}
            <Link
              href="/terms"
              className="text-ink underline underline-offset-2 hover:text-violet"
            >
              Terms of Service
            </Link>
            ,{" "}
            <Link
              href="/privacy"
              className="text-ink underline underline-offset-2 hover:text-violet"
            >
              Privacy Policy
            </Link>
            , and{" "}
            <Link
              href="/refund-policy"
              className="text-ink underline underline-offset-2 hover:text-violet"
            >
              Refund Policy
            </Link>
            .
          </p>
        </div>
      ) : null}

      {/* Login link */}
      <p className="mt-6 text-center text-sm text-muted border-t border-line pt-4">
        Already have an account?{" "}
        <Link href="/login" className="text-ink font-medium underline underline-offset-4 hover:text-violet">
          Log in
        </Link>
      </p>
    </GlassCard>
  );
}

function RoleOption({
  active,
  icon,
  label,
  subtitle,
  onClick,
}: {
  active: boolean;
  icon: React.ReactNode;
  label: string;
  subtitle?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "flex flex-col items-center justify-center gap-1.5 rounded-lg border px-4 py-4 text-center transition-all",
        active
          ? "border-violet bg-violet/10 text-ink shadow-sm"
          : "border-line bg-card/30 text-muted hover:border-line-strong hover:bg-violet/5"
      )}
    >
      <div className={cn(active ? "text-violet" : "text-muted")}>{icon}</div>
      <span className="text-sm font-semibold text-ink">{label}</span>
      {subtitle ? (
        <span className="text-xs text-muted">{subtitle}</span>
      ) : null}
    </button>
  );
}
