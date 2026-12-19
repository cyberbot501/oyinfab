"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CategoryPill } from "@/components/ui/CategoryPill";
import { ProductCard } from "@/components/ui/ProductCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useCart } from "@/hooks/useCart";
import { useCategories } from "@/hooks/useCategories";
import { useProducts } from "@/hooks/useProducts";
import type { Product } from "@/types";

export function CategoryShowcase() {
  const { categories } = useCategories();
  const { products } = useProducts();
  const { addItem, wishlistIds, toggleWishlist } = useCart();

  const [selectedId, setSelectedId] = useState<string>("hoodie");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  const activeCategory = useMemo(
    () =>
      categories.find((c) => c.id === selectedId) ??
      categories[0],
    [categories, selectedId]
  );

  const showcaseProducts = useMemo(() => {
    if (!activeCategory) return [];
    const matching = products.filter(
      (p) => p.categoryId === activeCategory.id
    );
    return matching.slice(0, 4);
  }, [products, activeCategory]);

  function handleQuickAdd(product: Product) {
    const firstColor = product.colors[0] ?? {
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
      colorName: firstColor.name,
      colorHex: firstColor.hex,
      accentHex: firstColor.accentHex,
      garmentType: product.garmentType,
      image: firstColor.image ?? product.image,
      quantity: 1,
    });
  }

  if (!hydrated || !activeCategory) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 py-10 pb-16 lg:px-10">
      <SectionHeader
        title="Categories"
        subtitle="Easy layers and everyday pieces, selected for the season."
        ctaLabel="View Collection"
        ctaHref={`/category/${activeCategory.id}`}
      />

      {/* Circular Category Icon Selector */}
      <div className="mt-6 flex flex-wrap items-center gap-5 sm:gap-7">
        {categories.map((cat) => (
          <CategoryPill
            key={cat.id}
            label={cat.name}
            icon={cat.icon}
            active={cat.id === activeCategory.id}
            onClick={() => setSelectedId(cat.id)}
          />
        ))}
      </div>

      {/* Split Editorial Showcase: Large Feature Left + 2x2 Grid Right */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Feature Model Card */}
        <Link
          href={`/category/${activeCategory.id}`}
          className="group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-3xl border border-neutral-300 bg-neutral-300 p-7 transition-all hover:border-[#bd6f4d] lg:col-span-5"
        >
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-[#302b27] px-3 py-1 font-mono text-[10px] font-bold tracking-[0.2em] text-[#f4efe8] uppercase">
              {activeCategory.name}
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e2d9d0] bg-white text-[#302b27] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>

          <div className="my-6 flex h-[280px] items-center justify-center overflow-hidden rounded-2xl bg-[#f4efe8]">
            {showcaseProducts[0]?.image ? (
              <img src={showcaseProducts[0].image} alt={showcaseProducts[0].name} className="h-full w-full object-contain p-4 transition-transform duration-300 group-hover:scale-105" />
            ) : (
              <span className="px-6 text-center text-sm text-[#756d65]">
                Product photography coming soon.
              </span>
            )}
          </div>

          <div>
            <h3 className="font-heading text-2xl font-extrabold text-[#24211e]">
              {activeCategory.featuredTitle}
            </h3>
            <p className="mt-1 text-sm text-[#756d65]">
              {activeCategory.featuredSubtitle}
            </p>
          </div>
        </Link>

        {/* Right 2x2 Product Grid Container */}
        <div className="rounded-3xl border border-[#dce4f2] bg-white p-4 sm:p-5 lg:col-span-7">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {showcaseProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                compact
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={toggleWishlist}
                onQuickAdd={handleQuickAdd}
              />
            ))}
            {showcaseProducts.length === 0 && (
              <p className="col-span-full rounded-xl bg-[#f7f3ee] p-6 text-center text-sm text-[#756d65]">
                Footwear styles will appear here once their product photos are ready.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
