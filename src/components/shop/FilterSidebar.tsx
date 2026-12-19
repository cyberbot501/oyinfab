"use client";

import { Search } from "lucide-react";
import type { Category, ProductSize } from "@/types";
import type { ProductFilterCriteria } from "@/utils/filters";

interface FilterSidebarProps {
  categories: Category[];
  filters: ProductFilterCriteria;
  onChange: (next: ProductFilterCriteria) => void;
}

const SIZES: Array<ProductSize | "ALL"> = ["ALL", "XS", "S", "M", "L", "XL"];

export function FilterSidebar({
  categories,
  filters,
  onChange,
}: FilterSidebarProps) {
  return (
    <aside className="space-y-6 rounded-2xl border border-[#e8e1d9] bg-white p-5">
      <div>
        <label className="mb-2 block font-mono text-[11px] font-bold tracking-[0.18em] text-[#302b27] uppercase">
          Search
        </label>
        <div className="relative">
          <Search className="absolute top-3 left-3 h-4 w-4 text-[#756d65]" />
          <input
            type="search"
            value={filters.query ?? ""}
            onChange={(e) => onChange({ ...filters, query: e.target.value })}
            placeholder="Name or SKU..."
            className="h-10 w-full rounded-xl border border-[#e2d9d0] bg-[#f7f3ee] pr-3 pl-9 text-sm focus:border-[#302b27] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div>
        <p className="mb-2.5 font-mono text-[11px] font-bold tracking-[0.18em] text-[#302b27] uppercase">
          Category
        </p>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => onChange({ ...filters, categoryId: "ALL" })}
            className={`w-full cursor-pointer rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors ${
              !filters.categoryId || filters.categoryId === "ALL"
                ? "bg-[#302b27] text-[#f4efe8]"
                : "text-[#24211e] hover:bg-[#f4efe8]"
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onChange({ ...filters, categoryId: cat.id })}
              className={`w-full cursor-pointer rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors ${
                filters.categoryId === cat.id
                  ? "bg-[#302b27] text-[#f4efe8]"
                  : "text-[#24211e] hover:bg-[#f4efe8]"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2.5 font-mono text-[11px] font-bold tracking-[0.18em] text-[#302b27] uppercase">
          Size
        </p>
        <div className="flex flex-wrap gap-1.5">
          {SIZES.map((size) => {
            const active = (filters.size ?? "ALL") === size;
            return (
              <button
                key={size}
                type="button"
                onClick={() => onChange({ ...filters, size })}
                className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-xs font-bold transition-colors ${
                  active
                    ? "border-[#bd6f4d] bg-[#302b27] text-[#f4efe8]"
                    : "border-[#e2d9d0] bg-[#f7f3ee] text-[#24211e] hover:border-[#302b27]"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="mb-2 font-mono text-[11px] font-bold tracking-[0.18em] text-[#302b27] uppercase">
          Sort By
        </p>
        <select
          value={filters.sortBy ?? "featured"}
          onChange={(e) =>
            onChange({
              ...filters,
              sortBy: e.target.value as ProductFilterCriteria["sortBy"],
            })
          }
          className="h-10 w-full rounded-xl border border-[#e2d9d0] bg-[#f7f3ee] px-3 text-xs font-semibold text-[#24211e] focus:border-[#302b27] focus:outline-none"
        >
          <option value="featured">Featured First</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>
    </aside>
  );
}
