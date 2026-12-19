"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useCategories } from "@/hooks/useCategories";
import { useProducts } from "@/hooks/useProducts";

export default function CategoriesOverviewPage() {
  const { categories } = useCategories();
  const { products } = useProducts();

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
      <SectionHeader
        title="All Categories"
        subtitle="Explore Oyinfab garment silhouettes by category."
        ctaLabel="View Full Shop"
        ctaHref="/shop"
      />

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => {
          const count = products.filter((p) => p.categoryId === cat.id).length;
          const representative = products.find((p) => p.categoryId === cat.id && p.image);
          return (
            <Link
              key={cat.id}
              href={`/category/${cat.id}`}
              className="group flex flex-col justify-between rounded-3xl border border-[#dce4f2] bg-[#f7f3ee] p-6 transition-all hover:border-[#bd6f4d] hover:bg-white hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#302b27] px-3 py-1 font-mono text-[10px] font-bold text-[#f4efe8] uppercase">
                  {count} Piece(s)
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#302b27] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>

              <div className="my-6 h-56 overflow-hidden rounded-2xl bg-neutral-300">
                {representative?.image ? (
                  <img src={representative.image} alt={representative.name} className="h-full w-full bg-[#f4efe8] object-contain p-4 transition-transform group-hover:scale-105" />
                ) : (
                  <div className="flex h-full items-center justify-center bg-[#f4efe8] px-4 text-center text-sm text-[#756d65]">
                    Product photos coming soon
                  </div>
                )}
              </div>

              <div>
                <h3 className="font-heading text-xl font-extrabold text-[#24211e]">
                  {cat.name}
                </h3>
                <p className="mt-1 text-xs text-[#756d65]">{cat.description}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
