"use client";

import Link from "next/link";
import { ChevronRight, Heart, ImageOff } from "lucide-react";
import { motion } from "motion/react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { Product } from "@/types";
import { cn } from "@/utils/cn";
import { formatCurrency } from "@/utils/format";

export interface ProductCardProps {
  product: Product;
  isWishlisted?: boolean;
  onToggleWishlist?: (productId: string) => void;
  onQuickAdd?: (product: Product) => void;
  compact?: boolean;
}

export function ProductCard({
  product,
  isWishlisted = false,
  onToggleWishlist,
  onQuickAdd,
  compact = false,
}: ProductCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e8e1d9] bg-white p-3.5 transition-shadow hover:border-[#bd6f4d] hover:shadow-[0_14px_34px_rgba(44,36,29,0.08)]",
        compact ? "p-3" : "p-4"
      )}
    >
      {/* Top Row: Badge + Wishlist */}
      <div className="relative z-10 flex items-center justify-between">
        {product.badge ? (
          <Badge tone="gold" className="px-2.5 py-0.5 text-[10px] font-bold">
            {product.badge}
          </Badge>
        ) : (
          <span />
        )}

        {onToggleWishlist && (
          <button
            type="button"
            onClick={() => onToggleWishlist(product.id)}
            aria-label={`Favorite ${product.name}`}
            className={cn(
              "flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border bg-white/90 transition-colors",
              isWishlisted
                ? "border-[#bd6f4d] text-[#bd6f4d]"
                : "border-[#e2d9d0] text-[#756d65] hover:border-[#302b27] hover:text-[#302b27]"
            )}
          >
            <Heart
              className={cn("h-3.5 w-3.5", isWishlisted && "fill-current")}
            />
          </button>
        )}
      </div>

      {/* Studio Garment Preview */}
      <Link href={`/product/${product.id}`} className={cn("relative my-2 flex items-center justify-center overflow-hidden rounded-xl bg-[#f4efe8]", compact ? "h-36" : "h-48")}>
        {product.image ? (
          <motion.img
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 280, damping: 20 }}
            src={product.image}
            alt={product.name}
            className="h-full w-full object-contain p-2"
          />
        ) : (
          <span className="flex flex-col items-center gap-2 text-[#8a8178]">
            <ImageOff className="h-5 w-5" aria-hidden="true" />
            <span className="text-[10px] font-medium">Product photo coming soon</span>
          </span>
        )}
      </Link>

      {/* Bottom Meta + Action */}
      <div className="mt-1 space-y-2">
        <div>
          <Link
            href={`/product/${product.id}`}
            className="block truncate font-heading text-sm font-bold text-[#24211e] transition-colors hover:text-[#302b27]"
          >
            {product.name}
          </Link>
          <p className="truncate text-[11px] text-[#756d65]">
            {product.subtitle}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-0.5">
          <div className="flex items-baseline gap-1.5">
            <span className="font-mono text-sm font-extrabold text-[#24211e]">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice && (
              <span className="font-mono text-[11px] text-[#756d65] line-through">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
          </div>

          {onQuickAdd ? (
            <Button
              type="button"
              size="xs"
              variant="primary"
              onClick={() => onQuickAdd(product)}
              className="gap-0.5 px-2.5 text-[11px]"
            >
              Add to Cart
              <ChevronRight className="h-3 w-3 text-[#f4efe8]" />
            </Button>
          ) : (
            <Link
              href={`/product/${product.id}`}
              className="inline-flex h-7 items-center gap-0.5 rounded-full bg-[#302b27] px-3 text-[11px] font-semibold text-white hover:bg-[#514840]"
            >
              View
              <ChevronRight className="h-3 w-3 text-[#f4efe8]" />
            </Link>
          )}
        </div>
      </div>
    </motion.article>
  );
}
