import { Badge } from "@/components/ui/Badge";
import type { StudioOutfit } from "@/types";
import { formatCurrencyExact } from "@/utils/format";

interface StudioOrderPreviewProps {
  outfit: StudioOutfit;
}

export function StudioOrderPreview({ outfit }: StudioOrderPreviewProps) {
  const slots = [
    { label: "Headwear", item: outfit.cap },
    { label: "Outerwear", item: outfit.outerwear },
    { label: "Core Top", item: outfit.top },
    { label: "Bottoms", item: outfit.bottom },
    { label: "Shoes", item: outfit.shoes ?? null },
  ];

  return (
    <div className="rounded-2xl border border-[#bd6f4d]/50 bg-[#f7f3ee] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e8e1d9] pb-3">
        <div>
          <Badge tone="gold">Custom Mannequin Studio Spec</Badge>
          <h4 className="mt-2 font-heading text-lg font-extrabold text-[#24211e]">
            {outfit.name}
          </h4>
        </div>
        <span className="font-mono text-base font-extrabold text-[#302b27]">
          {formatCurrencyExact(outfit.totalPrice)}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {slots.map((slot) => (
          <div
            key={slot.label}
            className="rounded-xl border border-[#e8e1d9] bg-white p-3"
          >
            <p className="font-mono text-[10px] font-bold text-[#756d65] uppercase">
              {slot.label}
            </p>
            {slot.item ? (
              <div className="mt-1 flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-bold text-[#24211e]">
                    {slot.item.name}
                  </p>
                  <p className="text-[11px] text-[#756d65]">
                    {slot.item.colorName} • {slot.item.fabric}
                  </p>
                </div>
                <span
                  className="h-5 w-5 rounded-full border border-[#d9d0c7]"
                  style={{ backgroundColor: slot.item.colorHex }}
                />
              </div>
            ) : (
              <p className="mt-1 text-xs text-[#756d65]">Not included</p>
            )}
          </div>
        ))}
      </div>

      {outfit.notes && (
        <p className="mt-3 rounded-xl bg-white px-3 py-2 text-xs text-[#302b27]">
          <strong>Tailoring Note:</strong> {outfit.notes}
        </p>
      )}
    </div>
  );
}
