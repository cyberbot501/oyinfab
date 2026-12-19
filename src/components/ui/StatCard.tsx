import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

export interface StatCardProps {
  label: string;
  value: string;
  hint?: string;
  icon?: ReactNode;
  accent?: "blue" | "gold" | "dark";
}

export function StatCard({
  label,
  value,
  hint,
  icon,
  accent = "blue",
}: StatCardProps) {
  const accentRing =
    accent === "gold"
      ? "border-l-4 border-l-[#bd6f4d]"
      : accent === "dark"
        ? "border-l-4 border-l-[#24211e]"
        : "border-l-4 border-l-[#302b27]";

  return (
    <div
      className={cn(
        "rounded-2xl border border-[#e8e1d9] bg-white p-5 shadow-xs",
        accentRing
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#756d65] uppercase">
          {label}
        </p>
        {icon && (
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f4efe8] text-[#302b27]">
            {icon}
          </span>
        )}
      </div>
      <p className="mt-2 font-heading text-2xl font-extrabold text-[#24211e]">
        {value}
      </p>
      {hint && <p className="mt-1 text-xs text-[#756d65]">{hint}</p>}
    </div>
  );
}
