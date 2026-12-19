"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import type { OrderStatus } from "@/types";

interface OrderStatusUpdaterProps {
  currentStatus: OrderStatus;
  onUpdate: (status: OrderStatus) => Promise<void>;
}

const STATUSES: OrderStatus[] = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
];

export function OrderStatusUpdater({
  currentStatus,
  onUpdate,
}: OrderStatusUpdaterProps) {
  const [selected, setSelected] = useState<OrderStatus>(currentStatus);
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    setSaving(true);
    try {
      await onUpdate(selected);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#e8e1d9] bg-[#f7f3ee] p-4">
      <div className="flex-1">
        <p className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#302b27] uppercase">
          Fulfillment Stage
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {STATUSES.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setSelected(st)}
              className={`cursor-pointer rounded-full border px-3.5 py-1 text-xs font-semibold transition-colors ${
                selected === st
                  ? "border-[#bd6f4d] bg-[#302b27] text-[#f4efe8]"
                  : "border-[#e2d9d0] bg-white text-[#24211e]"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      <Button
        type="button"
        size="sm"
        disabled={saving || selected === currentStatus}
        onClick={() => void handleSave()}
      >
        {saving ? "Updating..." : "Update Status"}
      </Button>
    </div>
  );
}
