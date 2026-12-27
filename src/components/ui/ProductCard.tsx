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
  const outOfStock = product.stock <= 0;

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#e8e1d9] bg-white transition-shadow hover:border-[#bd6f4d] hover:shadow-[0_14px_34px_rgba(44,36,29,0.08)]"
    >
      {/* Edge-to-edge photo area fills the card width and height. */}
      <div className="absolute top-3 right-3 left-3 z-10 flex items-center justify-between">
        {outOfStock ? (
          <Badge tone="danger" className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[10px] font-bold">
            <span className="h-1.5 w-1.5 rounded-full bg-red-600" aria-hidden="true" />
            Out of stock
          </Badge>
        ) : product.badge ? (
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

      <Link href={`/product/${product.id}`} className={cn("relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[#f7f3ee]", compact && "aspect-square")}>
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <span className="flex flex-col items-center gap-2 text-[#8a8178]">
            <ImageOff className="h-5 w-5" aria-hidden="true" />
            <span className="text-[10px] font-medium">Product photo coming soon</span>
          </span>
        )}
      </Link>

      {/* Bottom Meta + Action */}
      <div className={cn("space-y-2 p-2 sm:p-4", compact && "sm:p-3")}>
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
              variant={outOfStock ? "outline" : "primary"}
              disabled={outOfStock}
              onClick={() => onQuickAdd(product)}
              className="gap-0.5 px-2 text-[10px] sm:px-2.5 sm:text-[11px]"
            >
              {outOfStock ? <span>Sold out</span> : <><span className="sm:hidden">Add</span><span className="hidden sm:inline">Add to Cart</span><ChevronRight className="h-3 w-3 text-[#f4efe8]" /></>}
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
