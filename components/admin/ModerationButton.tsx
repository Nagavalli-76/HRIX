"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { moderateRecord } from "@/lib/actions/moderation";
import { Button } from "@/components/ui/Button";

export function ModerationButton({ targetType, targetId, value, label, variant = "secondary" }: { targetType: "creator" | "brand" | "campaign" | "application"; targetId: string; value: string; label: string; variant?: "primary" | "secondary" | "ghost" | "danger" }) {
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  function moderate() {
    if (!window.confirm(`${label}?`)) return;
    setError("");
    startTransition(async () => {
      const result = await moderateRecord(targetType, targetId, value);
      if ("error" in result) setError(result.error ?? "Unable to update moderation state.");
      else router.refresh();
    });
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <Button type="button" variant={variant} size="sm" loading={isPending} onClick={moderate}>{label}</Button>
      {error ? <p role="alert" className="text-xs text-danger">{error}</p> : null}
    </div>
  );
}
