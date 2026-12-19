export type CategoryIconName =
  | "shirt"
  | "tshirt"
  | "hoodie"
  | "cap"
  | "dress"
  | "jacket"
  | "shoe";

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: CategoryIconName;
  description: string;
  featuredTitle: string;
  featuredSubtitle: string;
  featuredPalette: {
    bg: string;
    accent: string;
    garment: string;
  };
}

export interface CategoryInput {
  name: string;
  slug: string;
  icon: CategoryIconName;
  description: string;
  featuredTitle: string;
  featuredSubtitle: string;
}
