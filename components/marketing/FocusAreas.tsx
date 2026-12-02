import {
  Palette,
  Megaphone,
  Users,
  Globe,
  TrendingUp,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";

const AREAS = [
  {
    icon: Palette,
    title: "Brand Development & Digital Presence",
    description:
      "Build a clear, consistent brand identity that communicates your value and stands out in the market.",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing & Creative Solutions",
    description:
      "Manage social media, run advertising campaigns and produce creative content that reaches the right audience.",
  },
  {
    icon: Users,
    title: "Lead Generation & Customer Acquisition",
    description:
      "Build systems that capture enquiries from potential customers and turn digital attention into business opportunities.",
  },
  {
    icon: Globe,
    title: "Website Development & Technology",
    description:
      "Design and develop websites and landing pages that represent your business and support your marketing goals.",
  },
  {
    icon: TrendingUp,
    title: "Business Growth & Automation",
    description:
      "Set up CRM workflows, communication tools and reporting systems that support scalable business operations.",
  },
] as const;

export function FocusAreas() {
  return (
    <section aria-labelledby="focus-heading" className="border-t border-line/70">
      <div className="container-page py-16 md:py-24">
        <div className="mx-auto max-w-xl">
          <h2 id="focus-heading" className="text-headline">
            Primary focus areas
          </h2>
          <p className="mt-4 text-muted">
            Five areas where HRIX delivers structured digital solutions for
            growing businesses.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AREAS.map((area) => (
            <GlassCard key={area.title} interactive>
              <area.icon
                className="h-6 w-6 text-violet-soft"
                aria-hidden
              />
              <h3 className="mt-4 font-medium text-ink">{area.title}</h3>
              <p className="mt-2 text-sm text-muted">{area.description}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
