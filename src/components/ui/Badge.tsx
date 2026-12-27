import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

export type BadgeTone = "blue" | "gold" | "dark" | "outline" | "success" | "warn" | "danger";

export interface BadgeProps {
  tone?: BadgeTone;
  className?: string;
  children: ReactNode;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  blue: "bg-[#302b27] text-[#f4efe8] border-[#302b27]",
  gold: "bg-[#bd6f4d] text-[#24211e] border-[#bd6f4d]",
  dark: "bg-[#24211e] text-white border-[#24211e]",
  outline: "bg-white text-[#302b27] border-[#e2d9d0]",
  success: "bg-emerald-50 text-emerald-700 border-emerald-200",
  warn: "bg-amber-50 text-amber-800 border-amber-200",
  danger: "bg-red-50 text-red-700 border-red-200",
};

export function Badge({ tone = "blue", className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide",
        TONE_CLASSES[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
