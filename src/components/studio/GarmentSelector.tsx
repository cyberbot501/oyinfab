"use client";

import { STUDIO_FABRICS, STUDIO_GARMENTS, STUDIO_SWATCHES } from "@/data/studio";
import type { StudioFabric, StudioSelectionItem, StudioSlot } from "@/types";
import { formatCurrency } from "@/utils/format";

interface GarmentSelectorProps {
  cap: StudioSelectionItem | null;
  outerwear: StudioSelectionItem | null;
  top: StudioSelectionItem;
  bottom: StudioSelectionItem;
  shoes: StudioSelectionItem;
  onSelectCap: (item: StudioSelectionItem | null) => void;
  onSelectOuterwear: (item: StudioSelectionItem | null) => void;
  onSelectTop: (item: StudioSelectionItem) => void;
  onSelectBottom: (item: StudioSelectionItem) => void;
  onSelectShoes: (item: StudioSelectionItem) => void;
  onChangeFabric: (slot: StudioSlot, fabric: StudioFabric) => void;
}

export function GarmentSelector({
  cap,
  outerwear,
  top,
  bottom,
  shoes,
  onSelectCap,
  onSelectOuterwear,
  onSelectTop,
  onSelectBottom,
  onSelectShoes,
  onChangeFabric,
}: GarmentSelectorProps) {
  function renderSlotSection(
    slot: StudioSlot,
    title: string,
    current: StudioSelectionItem | null,
    nullable: boolean,
    onUpdate: (next: StudioSelectionItem | null) => void
  ) {
    const options = STUDIO_GARMENTS.filter((g) => g.slot === slot);

    return (
      <div className="rounded-2xl border border-[#e8e1d9] bg-white p-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-heading text-sm font-extrabold text-[#24211e]">
            {title}
          </h3>
          {nullable && (
            <button
              type="button"
              onClick={() => onUpdate(null)}
              className={`cursor-pointer rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                current === null
                  ? "bg-[#24211e] text-[#f4efe8]"
                  : "bg-[#f4efe8] text-[#756d65]"
              }`}
            >
              No Layer
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {options.map((opt) => {
            const active = current?.optionId === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() =>
                  onUpdate({
                    optionId: opt.id,
                    name: opt.name,
                    colorHex: current?.colorHex ?? STUDIO_SWATCHES[1].hex,
                    colorName: current?.colorName ?? STUDIO_SWATCHES[1].name,
                    fabric: current?.fabric ?? STUDIO_FABRICS[0],
                    price: opt.price,
                  })
                }
                className={`cursor-pointer overflow-hidden rounded-xl border p-0 text-left transition-all ${
                  active
                    ? "border-[#bd6f4d] bg-[#302b27] text-white"
                    : "border-[#e8e1d9] bg-[#f7f3ee] text-[#24211e] hover:border-[#302b27]"
                }`}
              >
                <span className="relative block">
                  <img src={opt.image} alt={opt.name} className="h-36 w-full bg-[#f4efe8] object-contain" />
                  <span className="absolute right-0 bottom-0 left-0 flex items-end justify-between gap-2 bg-gradient-to-t from-[#24211e]/90 to-transparent px-2.5 pt-7 pb-2 text-white">
                    <span className="truncate text-[11px] font-semibold">{opt.name}</span>
                    <span className="shrink-0 text-[11px] font-bold">{formatCurrency(opt.price)}</span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {current && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#eee8e1] pt-3">
            <div className="flex items-center gap-2">
              {STUDIO_SWATCHES.map((sw) => (
                <button
                  key={sw.name}
                  type="button"
                  title={sw.name}
                  onClick={() =>
                    onUpdate({
                      ...current,
                      colorHex: sw.hex,
                      colorName: sw.name,
                    })
                  }
                  className={`h-5 w-5 cursor-pointer rounded-full border ${
                    current.colorHex === sw.hex
                      ? "scale-110 border-[#bd6f4d] ring-2 ring-[#302b27]"
                      : "border-[#d9d0c7]"
                  }`}
                  style={{ backgroundColor: sw.hex }}
                />
              ))}
            </div>

            <select
              value={current.fabric}
              onChange={(e) =>
                onChangeFabric(slot, e.target.value as StudioFabric)
              }
              className="h-8 rounded-lg border border-[#e2d9d0] bg-[#f7f3ee] px-2 text-[11px] font-semibold text-[#302b27]"
            >
              {STUDIO_FABRICS.map((fab) => (
                <option key={fab} value={fab}>
                  {fab}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {renderSlotSection("cap", "1. Headwear", cap, true, onSelectCap)}
      {renderSlotSection(
        "outerwear",
        "2. Outerwear Armor",
        outerwear,
        true,
        onSelectOuterwear
      )}
      {renderSlotSection("top", "3. Core Top", top, false, (val) => {
        if (val) onSelectTop(val);
      })}
      {renderSlotSection("bottom", "4. Tailored Bottoms", bottom, false, (val) => {
        if (val) onSelectBottom(val);
      })}
      {renderSlotSection("shoes", "5. Footwear", shoes, false, (val) => {
        if (val) onSelectShoes(val);
      })}
    </div>
  );
}
