import { Check } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";

const REASONS = [
  "Multiple digital services under one partnership.",
  "Customized strategies for different industries.",
  "Creative and technology-driven execution.",
  "Performance-focused marketing.",
  "Transparent communication and reporting.",
  "Scalable solutions as your business grows.",
] as const;

export function WhyHrix() {
  return (
    <section aria-labelledby="why-heading" className="border-t border-line/70">
      <div className="container-page py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="why-heading" className="text-headline max-w-lg">
              Why HRIX?
            </h2>
            <p className="mt-4 max-w-md text-muted">
              A single partnership that covers every dimension of your digital
              growth, from brand to leads.
            </p>
          </div>

          <GlassCard tone="raised">
            <ul className="space-y-4">
              {REASONS.map((reason) => (
                <li key={reason} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet/15">
                    <Check
                      className="h-3 w-3 text-violet-soft"
                      aria-hidden
                    />
                  </span>
                  <span className="text-sm text-muted">{reason}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
