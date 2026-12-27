"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import type { OrderStatus } from "@/types";

interface OrderStatusUpdaterProps {
  currentStatus: OrderStatus;
  currentTrackingNumber?: string;
  currentTrackingUrl?: string;
  onUpdate: (status: OrderStatus, tracking: { trackingNumber: string; trackingUrl: string }) => Promise<void>;
}

const STATUSES: OrderStatus[] = [
  "Pending",
  "Processing",
  "Shipped",
  "In Transit",
  "Out for Delivery",
  "Delivered",
  "Completed",
  "Cancelled",
];

export function OrderStatusUpdater({
  currentStatus,
  currentTrackingNumber = "",
  currentTrackingUrl = "",
  onUpdate,
}: OrderStatusUpdaterProps) {
  const [selected, setSelected] = useState<OrderStatus>(currentStatus);
  const [trackingNumber, setTrackingNumber] = useState(currentTrackingNumber);
  const [trackingUrl, setTrackingUrl] = useState(currentTrackingUrl);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSave() {
    if (trackingUrl.trim()) {
      try {
        const url = new URL(trackingUrl);
        if (url.protocol !== "https:") throw new Error();
      } catch {
        setError("Enter a valid HTTPS tracking link.");
        return;
      }
    }
    setSaving(true);
    setError("");
    try {
      await onUpdate(selected, { trackingNumber, trackingUrl });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not update this order.");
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

      <div className="grid w-full gap-3 sm:grid-cols-2">
        <label className="text-xs font-semibold text-[#514941]">Tracking number<input value={trackingNumber} onChange={(event) => setTrackingNumber(event.target.value)} placeholder="Carrier tracking number" className="mt-1 h-10 w-full rounded-xl border border-[#e2d9d0] bg-white px-3 text-sm" /></label>
        <label className="text-xs font-semibold text-[#514941]">Tracking link<input type="url" value={trackingUrl} onChange={(event) => setTrackingUrl(event.target.value)} placeholder="https://carrier.example/track/..." className="mt-1 h-10 w-full rounded-xl border border-[#e2d9d0] bg-white px-3 text-sm" /></label>
      </div>

      {error && <p role="alert" className="w-full text-xs text-red-700">{error}</p>}

      <Button
        type="button"
        size="sm"
        disabled={saving || (selected === currentStatus && trackingNumber === currentTrackingNumber && trackingUrl === currentTrackingUrl)}
        onClick={() => void handleSave()}
      >
        {saving ? "Updating..." : "Update Status"}
      </Button>
    </div>
  );
}
