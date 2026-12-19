import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/utils/cn";

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-end justify-between gap-4",
        className
      )}
    >
      <div>
        <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#24211e] sm:text-3xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1 text-sm text-[#756d65]">{subtitle}</p>
        )}
      </div>

      {ctaLabel && ctaHref && (
        <Link
          href={ctaHref}
          className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#bd6f4d] bg-[#302b27] px-5 text-xs font-bold tracking-wide text-[#f4efe8] transition-colors hover:bg-[#514840] hover:text-white"
        >
          <span>{ctaLabel}</span>
          <ChevronRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}
