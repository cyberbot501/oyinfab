"use client";

import { Minus, Plus } from "lucide-react";

interface QuantityControlProps {
  value: number;
  onChange: (next: number) => void;
  min?: number;
}

export function QuantityControl({
  value,
  onChange,
  min = 1,
}: QuantityControlProps) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-[#e2d9d0] bg-[#f7f3ee] px-2 py-1">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        aria-label="Decrease quantity"
        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white text-[#24211e] shadow-xs hover:text-[#302b27]"
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="w-6 text-center font-mono text-xs font-bold text-[#24211e]">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        aria-label="Increase quantity"
        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white text-[#24211e] shadow-xs hover:text-[#302b27]"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
