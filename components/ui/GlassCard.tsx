import type { ElementType, HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type GlassCardTone = "default" | "raised" | "accent";

export interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  tone?: GlassCardTone;
  /** Adds standard inner padding. Turn off for cards that manage their own layout. */
  padded?: boolean;
  /** Render as a different element, e.g. "article" for a card in a list. */
  as?: ElementType;
  /** Adds a subtle lift + border glow on hover, for cards meant to feel clickable/premium. */
  interactive?: boolean;
}

const TONES: Record<GlassCardTone, string> = {
  default: "border-line bg-surface",
  raised: "border-line-strong bg-surface-raised",
  accent: "border-violet/40 bg-surface",
};

export function GlassCard({
  tone = "default",
  padded = true,
  as,
  interactive = false,
  className,
  ...props
}: GlassCardProps) {
  const Component = as ?? "div";
  return (
    <Component
      className={cn(
        "relative rounded-lg border shadow-panel",
        TONES[tone],
        padded && "p-5 md:p-6",
        interactive &&
          "transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-violet/50",
        className,
      )}
      {...props}
    />
  );
}
