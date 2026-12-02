import {
  Building2,
  GraduationCap,
  HeartPulse,
  UtensilsCrossed,
  ShoppingBag,
  Briefcase,
  Rocket,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";

const INDUSTRIES = [
  {
    icon: Building2,
    title: "Real Estate & Property Development",
    description:
      "Project branding, lead generation, property website development and buyer acquisition campaigns.",
  },
  {
    icon: GraduationCap,
    title: "Education & Institutions",
    description:
      "Admissions marketing, social media management and performance campaigns for schools and colleges.",
  },
  {
    icon: HeartPulse,
    title: "Healthcare & Clinics",
    description:
      "Digital presence, appointment enquiry systems and content that builds patient trust.",
  },
  {
    icon: UtensilsCrossed,
    title: "Hospitality & Restaurants",
    description:
      "Brand positioning, social media content, promotions and reservation enquiry campaigns.",
  },
  {
    icon: ShoppingBag,
    title: "Retail & E-commerce",
    description:
      "Product marketing, performance advertising, influencer collaborations and sales funnel support.",
  },
  {
    icon: Briefcase,
    title: "Professional Services",
    description:
      "Brand identity, website development, lead capture and digital visibility for service-based businesses.",
  },
  {
    icon: Rocket,
    title: "Startups & Growing Businesses",
    description:
      "End-to-end digital presence, go-to-market strategy and scalable marketing infrastructure.",
  },
] as const;

export function IndustriesSection() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="border-t border-line/70"
    >
      <div className="container-page py-16 md:py-24">
        <div className="mx-auto max-w-xl">
          <h2 id="industries-heading" className="text-headline">
            Industries we serve
          </h2>
          <p className="mt-4 text-muted">
            HRIX works with businesses across sectors, bringing the same
            structured approach to digital growth regardless of industry.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {INDUSTRIES.map((industry) => (
            <GlassCard key={industry.title} interactive>
              <industry.icon
                className="h-6 w-6 text-blue-soft"
                aria-hidden
              />
              <h3 className="mt-4 font-medium text-ink">{industry.title}</h3>
              <p className="mt-2 text-sm text-muted">{industry.description}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
