export type ProductSize =
  | "XS" | "S" | "M" | "L" | "XL"
  | "38" | "39" | "40" | "41" | "42" | "43" | "44" | "45" | "46";

export type GarmentType =
  | "hoodie"
  | "shirt"
  | "tshirt"
  | "cap"
  | "dress"
  | "jacket"
  | "cargo"
  | "shoe";

export interface ProductColor {
  name: string;
  hex: string;
  accentHex: string;
  image?: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  description: string;
  image?: string;
  categoryId: string;
  collectionSlug?: string;
  price: number;
  originalPrice?: number;
  badge?: string;
  garmentType: GarmentType;
  sizes: ProductSize[];
  colors: ProductColor[];
  stock: number;
  featured: boolean;
  active?: boolean;
}

export interface ProductInput {
  name: string;
  sku: string;
  subtitle: string;
  description: string;
  image?: string;
  categoryId: string;
  collectionSlug?: string;
  price: number;
  originalPrice?: number;
  badge?: string;
  garmentType: GarmentType;
  sizes: ProductSize[];
  colors: ProductColor[];
  stock: number;
  featured: boolean;
  active?: boolean;
}
