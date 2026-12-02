import { GlassCard } from "@/components/ui/GlassCard";

export function IntroPhilosophy() {
  return (
    <section aria-labelledby="intro-heading" className="border-t border-line/70">
      <div className="container-page py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <div className="max-w-2xl space-y-5">
            <h2 id="intro-heading" className="text-headline">
              What HRIX does
            </h2>
            <p className="text-muted">
              HRIX helps businesses establish their digital presence, connect
              with potential customers and generate business opportunities.
            </p>
            <p className="text-muted">
              We combine creative strategy, digital marketing, technology and
              performance-driven solutions to help businesses grow in a
              competitive marketplace.
            </p>
            <p className="text-muted">
              From building a brand identity to developing websites, managing
              digital campaigns and generating customer enquiries, HRIX brings
              multiple business growth solutions under one roof.
            </p>
          </div>

          <GlassCard tone="accent" className="flex flex-col justify-center">
            <p className="text-label uppercase tracking-widest text-faint">
              Our Philosophy
            </p>
            <p className="mt-4 text-title text-ink leading-snug">
              One business. One growth strategy.{" "}
              <span className="text-violet-soft">
                Multiple digital solutions.
              </span>
            </p>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
