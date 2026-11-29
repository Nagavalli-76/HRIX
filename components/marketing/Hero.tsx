import Link from "next/link";
import { HrixLogo } from "@/components/brand/HrixLogo";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="bg-canvas">
      <div className="container-page pt-12 pb-16 md:pt-16 md:pb-24">
        <HrixLogo variant="hero" priority />

        <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-violet-soft">
          Creator &amp; Brand Platform
        </p>

        <h1 id="hero-heading" className="text-display mt-3 max-w-4xl">
          Where Indian creators and businesses work together
        </h1>

        <p className="mt-5 max-w-2xl text-lg text-muted md:text-xl">
          HRIX helps creators build clear profiles for brand collaborations, and helps businesses find local creators or book practical digital work.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button href="/register?role=creator" size="lg">
            Join as a Creator
          </Button>
          <Link
            href="/request-brand-access"
            className="text-sm font-medium text-muted underline underline-offset-4 transition-colors hover:text-ink"
          >
            Looking to hire creators? Request brand access
          </Link>
        </div>

        <p className="mt-4 text-sm text-faint">
          Creator membership starts at ₹99/month. No guaranteed campaigns or income.
        </p>
      </div>
    </section>
  );
}
