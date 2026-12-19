"use client";

import { ProductCard } from "@/components/ui/ProductCard";
import { useCart } from "@/hooks/useCart";
import type { Product } from "@/types";

interface ProductGridProps {
  products: Product[];
  emptyTitle?: string;
  emptyDescription?: string;
}

export function ProductGrid({
  products,
  emptyTitle = "No garments match your filters",
  emptyDescription = "Try clearing your search or selecting another size.",
}: ProductGridProps) {
  const { addItem, wishlistIds, toggleWishlist } = useCart();

  function handleQuickAdd(product: Product) {
    const color = product.colors[0] ?? {
      name: "Samurai Blue",
      hex: "#302b27",
      accentHex: "#bd6f4d",
    };
    addItem({
      productId: product.id,
      name: product.name,
      subtitle: product.subtitle,
      price: product.price,
      size: product.sizes[1] ?? product.sizes[0] ?? "M",
      colorName: color.name,
      colorHex: color.hex,
      accentHex: color.accentHex,
      garmentType: product.garmentType,
      image: color.image ?? product.image,
      quantity: 1,
    });
  }

  if (products.length === 0) {
    return (
      <div className="rounded-3xl border border-[#e8e1d9] bg-[#f7f3ee] p-12 text-center">
        <p className="font-heading text-lg font-bold text-[#24211e]">
          {emptyTitle}
        </p>
        <p className="mt-1 text-sm text-[#756d65]">
          {emptyDescription}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isWishlisted={wishlistIds.includes(product.id)}
          onToggleWishlist={toggleWishlist}
          onQuickAdd={handleQuickAdd}
        />
      ))}
    </div>
  );
}
