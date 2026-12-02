"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

const STEPS = [
  {
    title: "Understand",
    description:
      "Study your business, market, competitors and target audience.",
  },
  {
    title: "Strategize",
    description:
      "Develop a customized branding and marketing strategy.",
  },
  {
    title: "Create",
    description:
      "Produce professional designs, videos, websites and campaigns.",
  },
  {
    title: "Promote",
    description:
      "Reach the right audience through digital platforms and advertising.",
  },
  {
    title: "Generate",
    description:
      "Build systems that capture customer enquiries and potential leads.",
  },
  {
    title: "Connect",
    description:
      "Organize communication, follow-ups and customer engagement.",
  },
  {
    title: "Optimize",
    description:
      "Analyze results and continuously improve marketing performance.",
  },
] as const;

export function GrowthProcess() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-t border-line/70"
    >
      <div className="container-page py-16 md:py-24">
        <div className="mx-auto max-w-xl">
          <h2 id="process-heading" className="text-headline">
            How we grow your business
          </h2>
          <p className="mt-4 text-muted">
            A seven-step process from understanding your market to continuous
            performance improvement.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {STEPS.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="relative flex gap-4"
            >
              <span
                aria-hidden
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-canvas ring-4 ring-canvas",
                  "bg-violet",
                )}
              >
                {index + 1}
              </span>
              <div className="pt-1">
                <p className="font-medium text-ink">{step.title}</p>
                <p className="mt-1 text-sm text-muted">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
