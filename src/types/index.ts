export * from "@/types/auth";
export * from "@/types/category";
export * from "@/types/product";
export * from "@/types/studio";
export * from "@/types/order";
export * from "@/types/wallet";

export interface Collection {
  id: string;
  slug: string;
  title: string;
  season: string;
  description: string;
  accentHex: string;
  displayOrder: number;
  active: boolean;
}

export type CollectionInput = Omit<Collection, "id">;
