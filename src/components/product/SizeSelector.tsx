"use client";

import type { ProductSize } from "@/types";
import { cn } from "@/utils/cn";

interface SizeSelectorProps {
  sizes: ProductSize[];
  selected: ProductSize;
  onSelect: (size: ProductSize) => void;
}

export function SizeSelector({ sizes, selected, onSelect }: SizeSelectorProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {sizes.map((size) => {
        const active = size === selected;
        return (
          <button
            key={size}
            type="button"
            onClick={() => onSelect(size)}
            className={cn(
              "flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border font-mono text-xs font-extrabold transition-all",
              active
                ? "scale-105 border-[#bd6f4d] bg-[#302b27] text-[#f4efe8] shadow-md"
                : "border-[#e2d9d0] bg-[#f7f3ee] text-[#24211e] hover:border-[#302b27]"
            )}
          >
            {size}
          </button>
        );
      })}
    </div>
  );
}
