import type { Product, ProductSize } from "@/types";

export interface ProductFilterCriteria {
  query?: string;
  categoryId?: string;
  collectionSlug?: string;
  size?: ProductSize | "ALL";
  maxPrice?: number;
  sortBy?: "featured" | "price-asc" | "price-desc" | "newest";
}

export function filterAndSortProducts(
  products: Product[],
  criteria: ProductFilterCriteria
): Product[] {
  const q = criteria.query?.trim().toLowerCase() ?? "";
  const filtered = products.filter((item) => {
    if (criteria.categoryId && criteria.categoryId !== "ALL") {
      if (item.categoryId !== criteria.categoryId) return false;
    }
    if (criteria.collectionSlug && item.collectionSlug !== criteria.collectionSlug) return false;
    if (criteria.size && criteria.size !== "ALL") {
      if (!item.sizes.includes(criteria.size)) return false;
    }
    if (typeof criteria.maxPrice === "number" && item.price > criteria.maxPrice) {
      return false;
    }
    if (q) {
      const match =
        item.name.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  const sorted = [...filtered];
  switch (criteria.sortBy) {
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "featured":
    default:
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
      break;
  }
  return sorted;
}
