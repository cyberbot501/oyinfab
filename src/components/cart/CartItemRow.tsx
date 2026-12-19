"use client";

import { ImageOff, Trash2 } from "lucide-react";
import { QuantityControl } from "@/components/product/QuantityControl";
import { GarmentVisual } from "@/components/ui/GarmentVisual";
import type { CartItem } from "@/types";
import { formatCurrencyExact } from "@/utils/format";

interface CartItemRowProps {
  item: CartItem;
  onUpdateQty: (id: string, qty: number) => void;
  onRemove: (id: string) => void;
}

export function CartItemRow({
  item,
  onUpdateQty,
  onRemove,
}: CartItemRowProps) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#e8e1d9] bg-[#f7f3ee] p-3.5">
      <div className="flex items-center gap-3">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-[#e2d9d0] bg-white">
          {item.image ? (
            <img src={item.image} alt={item.name} className="h-full w-full rounded-xl object-contain p-1" />
          ) : item.customOutfit ? (
            <GarmentVisual
              type={item.garmentType}
              colorHex={item.colorHex}
              accentHex={item.accentHex}
              className="h-12 w-12"
            />
          ) : (
            <ImageOff className="h-5 w-5 text-[#a69e95]" aria-label="Product photo coming soon" />
          )}
        </div>
        <div>
          <p className="font-heading text-sm font-bold text-[#24211e]">
            {item.name}
          </p>
          <p className="font-mono text-[11px] text-[#756d65]">
            {item.colorName} • Size {item.size}
          </p>
          <p className="mt-1 font-mono text-xs font-extrabold text-[#302b27]">
            {formatCurrencyExact(item.price * item.quantity)}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <QuantityControl
          value={item.quantity}
          onChange={(qty) => onUpdateQty(item.id, qty)}
        />
        <button
          type="button"
          onClick={() => onRemove(item.id)}
          aria-label={`Remove ${item.name}`}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#756d65] hover:bg-red-50 hover:text-red-600"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
