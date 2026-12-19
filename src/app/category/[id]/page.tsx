"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { CategoryPill } from "@/components/ui/CategoryPill";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useCategories } from "@/hooks/useCategories";
import { useProducts } from "@/hooks/useProducts";

export default function DynamicCategoryPage() {
  const params = useParams<{ id: string }>();
  const { categories } = useCategories();
  const { products } = useProducts();

  const category = useMemo(
    () => categories.find((c) => c.id === params.id || c.slug === params.id),
    [categories, params.id]
  );

  const items = useMemo(
    () =>
      category
        ? products.filter((p) => p.categoryId === category.id)
        : products,
    [products, category]
  );

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
      <SectionHeader
        title={category ? category.name : "Category"}
        subtitle={
          category
            ? category.description
            : "Browse Oyinfab garments by silhouette."
        }
        ctaLabel="All Products"
        ctaHref="/shop"
      />

      <div className="mt-6 flex flex-wrap gap-5">
        {categories.map((cat) => (
          <Link key={cat.id} href={`/category/${cat.id}`}>
            <CategoryPill
              label={cat.name}
              icon={cat.icon}
              active={cat.id === category?.id}
            />
          </Link>
        ))}
      </div>

      <div className="mt-8">
        <ProductGrid
          products={items}
        />
      </div>
    </div>
  );
}
