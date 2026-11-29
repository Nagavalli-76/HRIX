import { ShieldCheck, Sparkles, Users } from "lucide-react";

const PILLARS = [
  {
    icon: Sparkles,
    title: "Built for real collaborations",
    body: "HRIX gives creators and brands a structured directory to connect directly, without follower thresholds or bidding wars.",
  },
  {
    icon: Users,
    title: "Profile-first discovery",
    body: "Every creator sets up a clear profile with their category, city, and work samples, regardless of current audience size.",
  },
  {
    icon: ShieldCheck,
    title: "No fabricated numbers",
    body: "We do not show inflated creator counts or made-up engagement stats. What you see on HRIX reflects the platform as it actually is today.",
  },
];

export function TrustMetrics() {
  return (
    <section aria-labelledby="metrics-heading" className="border-t border-line">
      <div className="container-page py-16 md:py-20">
        <h2 id="metrics-heading" className="text-headline max-w-xl">
          Honest numbers from day one
        </h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-lg border border-line bg-surface p-6"
            >
              <pillar.icon className="h-5 w-5 text-violet-soft" aria-hidden />
              <h3 className="mt-4 font-medium text-ink">{pillar.title}</h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">{pillar.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
