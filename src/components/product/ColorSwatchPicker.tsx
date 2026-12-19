"use client";

import { Check } from "lucide-react";
import type { ProductColor } from "@/types";
import { cn } from "@/utils/cn";

interface ColorSwatchPickerProps {
  colors: ProductColor[];
  selected: ProductColor;
  onSelect: (color: ProductColor) => void;
}

export function ColorSwatchPicker({
  colors,
  selected,
  onSelect,
}: ColorSwatchPickerProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {colors.map((color) => {
        const active = color.name === selected.name;
        const isWhite = color.hex.toLowerCase() === "#ffffff";
        return (
          <button
            key={color.name}
            type="button"
            title={color.name}
            onClick={() => onSelect(color)}
            className={cn(
              "flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-2 transition-transform",
              active
                ? "scale-110 border-[#bd6f4d] ring-2 ring-[#302b27]"
                : "border-[#d9d0c7] hover:scale-105"
            )}
            style={{ backgroundColor: color.hex }}
          >
            {active && (
              <Check
                className={cn(
                  "h-3.5 w-3.5",
                  isWhite ? "text-[#302b27]" : "text-[#f4efe8]"
                )}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
