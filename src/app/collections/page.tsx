"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/ui/ProductCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EDITORIAL_COLLECTIONS } from "@/data/users";
import { useCart } from "@/hooks/useCart";
import { useProducts } from "@/hooks/useProducts";
import type { Product } from "@/types";

export default function CollectionsPage() {
  const { products } = useProducts();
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
      size: product.sizes[1] ?? "M",
      colorName: color.name,
      colorHex: color.hex,
      accentHex: color.accentHex,
      garmentType: product.garmentType,
      image: color.image ?? product.image,
      quantity: 1,
    });
  }

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-6 py-10 lg:px-10">
      <SectionHeader
        title="Editorial Collections"
        subtitle="Seasonal capsules anchored in crisp white, samurai blue, obsidian, and gold."
        ctaLabel="Browse All Pieces"
        ctaHref="/shop"
      />

      {EDITORIAL_COLLECTIONS.map((col) => {
        const pieces = col.productIds
          ? col.productIds
              .map((id) => products.find((product) => product.id === id))
              .filter((product): product is Product => Boolean(product))
          : products.filter((p) => p.collectionSlug === col.slug);
        return (
          <section
            key={col.id}
            id={col.slug}
            className="rounded-3xl border border-[#dce4f2] bg-[#f7f3ee] p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#e8e1d9] pb-5">
              <div>
                <Badge tone="blue">{col.season}</Badge>
                <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#24211e] sm:text-3xl">
                  {col.title}
                </h2>
                <p className="mt-1 max-w-2xl text-sm text-[#756d65]">
                  {col.description}
                </p>
              </div>
              <Link href="/shop">
                <Button variant="outline" size="sm">
                  Shop Capsule <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {pieces.slice(0, 4).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onToggleWishlist={toggleWishlist}
                  onQuickAdd={handleQuickAdd}
                />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
