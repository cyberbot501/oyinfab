"use client";

import { Crown, Footprints, Shirt, Sparkles } from "lucide-react";
import type { CategoryIconName } from "@/types";
import { cn } from "@/utils/cn";

export interface CategoryPillProps {
  label: string;
  icon: CategoryIconName;
  active?: boolean;
  onClick?: () => void;
}

function renderCategoryIcon(icon: CategoryIconName, active: boolean) {
  const strokeColor = active ? "#302b27" : "#302b27";

  switch (icon) {
    case "hoodie":
      return (
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
          <path
            d="M10 9 C11 5 21 5 22 9 L26 13 L24 23 L21 23 L21 15 L21 25 L11 25 L11 15 L11 23 L8 23 L6 13 Z"
            stroke={strokeColor}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M13 10 C15 13 17 13 19 10" stroke="#bd6f4d" strokeWidth="1.8" />
        </svg>
      );
    case "cap":
      return (
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
          <path
            d="M7 18 C7 11 23 11 23 18 Z"
            stroke={strokeColor}
            strokeWidth="1.8"
          />
          <path
            d="M6 18 C12 17 20 18 27 21 C21 22 12 21 6 18 Z"
            stroke="#bd6f4d"
            strokeWidth="1.8"
          />
        </svg>
      );
    case "dress":
      return <Sparkles className="h-5 w-5 text-[#302b27]" />;
    case "shoe":
      return <Footprints className="h-5 w-5 text-[#302b27]" />;
    case "jacket":
      return <Crown className="h-5 w-5 text-[#302b27]" />;
    case "tshirt":
    case "shirt":
    default:
      return <Shirt className="h-5 w-5 text-[#302b27]" />;
  }
}

export function CategoryPill({
  label,
  icon,
  active = false,
  onClick,
}: CategoryPillProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex cursor-pointer flex-col items-center gap-2 focus:outline-none"
    >
      <span
        className={cn(
          "flex h-14 w-14 items-center justify-center rounded-full border-2 transition-all duration-200",
          active
            ? "scale-105 border-[#bd6f4d] bg-white shadow-[0_10px_24px_rgba(11,37,89,0.16)] ring-2 ring-[#302b27]"
            : "border-[#e2d9d0] bg-[#f7f3ee] group-hover:border-[#302b27] group-hover:bg-white"
        )}
      >
        {renderCategoryIcon(icon, active)}
      </span>
      <span
        className={cn(
          "text-xs font-semibold transition-colors",
          active ? "text-[#302b27]" : "text-[#756d65] group-hover:text-[#24211e]"
        )}
      >
        {label}
      </span>
    </button>
  );
}
