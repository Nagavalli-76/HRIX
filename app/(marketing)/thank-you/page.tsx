import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Thank You" };

export default function ThankYouPage() {
  return (
    <div className="container-page py-20 md:py-28">
      <section
        aria-live="polite"
        className="mx-auto max-w-2xl rounded-xl border border-line-strong bg-surface/70 p-8 text-center shadow-card sm:p-12"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-violet/40 bg-violet/10 text-violet-soft">
          <span aria-hidden="true" className="text-xl">✓</span>
        </div>
        <h1 className="text-headline mt-5">Thank you for contacting HRIX.</h1>
        <p className="mt-4 text-muted">
          We&apos;ve received your inquiry. Our team will review your details and get back to you soon.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/">Back to home</Button>
          <Button href="/brand-inquiry" variant="secondary">
            Send another inquiry
          </Button>
        </div>
      </section>
    </div>
  );
}
