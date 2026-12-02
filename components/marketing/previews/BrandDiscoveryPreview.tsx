import { Filter } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";

/**
 * Illustrative mockup of the creator discovery/filter UI for the "Why
 * brands join" section. Intentionally not sourced from live creator data —
 * this shows the filtering layout, not real HRIX creators.
 */
export function BrandDiscoveryPreview() {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        <Filter className="h-4 w-4 text-faint" aria-hidden />
        <Badge tone="violet">Category</Badge>
        <Badge>Location</Badge>
        <Badge>Platform</Badge>
        <Badge>Audience size</Badge>
      </div>

      <GlassCard tone="raised" className="text-center">
        <p className="font-medium text-ink">Creator discovery</p>
        <p className="mx-auto mt-2 max-w-xs text-sm text-muted">
          Once your workspace is connected, matching creators will appear
          here — filtered by the criteria that matter to your campaign.
        </p>
      </GlassCard>
    </div>
  );
}
