export * from "@/types/auth";
export * from "@/types/category";
export * from "@/types/product";
export * from "@/types/studio";
export * from "@/types/order";
export * from "@/types/wallet";

export interface EditorialCollection {
  id: string;
  slug: string;
  title: string;
  season: string;
  description: string;
  accentHex: string;
  pieceCount: number;
  productIds?: string[];
}
