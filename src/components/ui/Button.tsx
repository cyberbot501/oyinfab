import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/utils/cn";

export type ButtonVariant =
  | "primary"
  | "gold"
  | "black"
  | "outline"
  | "ghost"
  | "danger";

export type ButtonSize = "xs" | "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  pill?: boolean;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[#302b27] text-white border border-[#302b27] hover:bg-[#7d8971] hover:border-[#7d8971]",
  gold:
    "bg-[#bd6f4d] text-white border border-[#bd6f4d] hover:bg-[#a85d3d] hover:border-[#a85d3d]",
  black:
    "bg-[#24211e] text-white border border-[#24211e] hover:bg-[#7d8971] hover:border-[#7d8971]",
  outline:
    "bg-white text-[#302b27] border border-[#e2d9d0] hover:border-[#bd6f4d] hover:text-[#8b4a33]",
  ghost:
    "bg-transparent text-[#302b27] border border-transparent hover:bg-[#f1ece5] hover:text-[#8b4a33]",
  danger:
    "bg-red-50 text-red-700 border border-red-200 hover:bg-red-600 hover:text-white",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  xs: "h-7 px-3 text-[11px] gap-1",
  sm: "h-9 px-4 text-xs gap-1.5",
  md: "h-11 px-5 text-sm gap-2",
  lg: "h-12 px-7 text-sm gap-2",
};

export function Button({
  variant = "primary",
  size = "md",
  pill = true,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center justify-center font-semibold tracking-tight transition-all duration-200 disabled:pointer-events-none disabled:opacity-50",
        pill ? "rounded-full" : "rounded-xl",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
