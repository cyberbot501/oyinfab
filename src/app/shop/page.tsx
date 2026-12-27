"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { FilterSidebar } from "@/components/shop/FilterSidebar";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useCategories } from "@/hooks/useCategories";
import { useProducts } from "@/hooks/useProducts";
import {
  filterAndSortProducts,
  type ProductFilterCriteria,
} from "@/utils/filters";

function ShopCatalogView() {
  const searchParams = useSearchParams();
  const { categories } = useCategories();
  const { products } = useProducts();

  const [filters, setFilters] = useState<ProductFilterCriteria>({
    query: searchParams.get("q") ?? "",
    collectionSlug: searchParams.get("collection") ?? undefined,
    categoryId: "ALL",
    size: "ALL",
    sortBy: "featured",
  });

  const filtered = useMemo(
    () => filterAndSortProducts(products, filters),
    [products, filters]
  );

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
      <SectionHeader
        title="Shopping Spree"
        subtitle={`Showing ${filtered.length} engineered Oyinfab garment(s).`}
        ctaLabel="Open Studio"
        ctaHref="/studio"
      />

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <FilterSidebar
            categories={categories}
            filters={filters}
            onChange={setFilters}
          />
        </div>
        <div className="lg:col-span-9">
          <ProductGrid products={filtered} />
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-6 py-16 font-mono text-xs text-[#302b27]">
          Loading catalog...
        </div>
      }
    >
      <ShopCatalogView />
    </Suspense>
  );
}
