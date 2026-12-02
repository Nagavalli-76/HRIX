import { Button } from "@/components/ui/Button";

export function ClosingCTA() {
  return (
    <section aria-labelledby="closing-heading" className="border-t border-line/70">
      <div className="container-page py-20 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="closing-heading" className="text-headline">
            Let&apos;s Build Something That Grows.
          </h2>
          <p className="mt-4 text-title text-muted">
            HRIX — Digital Growth &amp; Technology Solutions
          </p>
          <p className="mt-3 text-muted">
            Your Business. Our Strategy. Shared Growth.
          </p>
          <Button href="/brand-inquiry" size="lg" className="mt-10">
            Let&apos;s Grow Together with HRIX
          </Button>
        </div>
      </div>
    </section>
  );
}
