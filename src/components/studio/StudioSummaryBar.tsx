"use client";

import { useState } from "react";
import { BookmarkPlus, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { studioOutfitSchema } from "@/lib/validations/studio";
import { formatCurrencyExact } from "@/utils/format";
import type { StudioSelectionItem } from "@/types";

interface StudioSummaryBarProps {
  totalPrice: number;
  items: (StudioSelectionItem | null)[];
  onSaveLook: (name: string, notes?: string) => Promise<void>;
  onAddLookToCart: (name: string, notes?: string) => void;
}

export function StudioSummaryBar({
  totalPrice,
  items,
  onSaveLook,
  onAddLookToCart,
}: StudioSummaryBarProps) {
  const [lookName, setLookName] = useState("Oyin Gold Samurai Kit");
  const [notes, setNotes] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  async function handleSave() {
    const parsed = studioOutfitSchema.safeParse({ name: lookName, notes });
    if (!parsed.success) {
      setFeedback(parsed.error.issues[0]?.message ?? "Enter a look name");
      return;
    }
    await onSaveLook(parsed.data.name, parsed.data.notes);
    setFeedback("Saved to your Account Studio Archive!");
  }

  function handleAddToCart() {
    const parsed = studioOutfitSchema.safeParse({ name: lookName, notes });
    if (!parsed.success) {
      setFeedback(parsed.error.issues[0]?.message ?? "Enter a look name");
      return;
    }
    onAddLookToCart(parsed.data.name, parsed.data.notes);
    setFeedback("Custom look added to your shopping bag.");
  }

  return (
    <div className="rounded-3xl border border-[#bd6f4d]/50 bg-[#302b27] p-5 text-white shadow-lg">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
        <div className="md:col-span-4">
          <label className="mb-1 block font-mono text-[10px] font-bold tracking-[0.2em] text-[#f4efe8] uppercase">
            Look Name
          </label>
          <input
            type="text"
            value={lookName}
            onChange={(e) => setLookName(e.target.value)}
            className="h-10 w-full rounded-xl border border-white/20 bg-white/10 px-3 text-sm text-white placeholder:text-white/50 focus:border-[#bd6f4d] focus:outline-none"
          />
        </div>

        <div className="md:col-span-4">
          <label className="mb-1 block font-mono text-[10px] font-bold tracking-[0.2em] text-[#f4efe8] uppercase">
            Tailoring Notes (Optional)
          </label>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g. Gold cuff stitching"
            className="h-10 w-full rounded-xl border border-white/20 bg-white/10 px-3 text-sm text-white placeholder:text-white/50 focus:border-[#bd6f4d] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 md:col-span-4 md:justify-end">
          <div>
            <p className="text-[10px] text-white/70">{items.filter(Boolean).map((item)=>`${item!.name} ${formatCurrencyExact(item!.price)}`).join(" · ")}</p>
            <p className="mt-1 text-[10px] text-white/70 uppercase">Outfit Total</p>
            <p className="font-mono text-xl font-extrabold text-[#f4efe8]">
              {formatCurrencyExact(totalPrice)}
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={() => void handleSave()}>
            <BookmarkPlus className="h-3.5 w-3.5" />
            Save
          </Button>
          <Button variant="gold" size="sm" onClick={handleAddToCart}>
            <ShoppingBag className="h-3.5 w-3.5" />
            Add Look
          </Button>
        </div>
      </div>

      {feedback && (
        <p className="mt-3 font-mono text-xs text-[#f4efe8]">{feedback}</p>
      )}
    </div>
  );
}
