import { INITIAL_CATEGORIES } from "@/data/categories";
import { readStorage, writeStorage } from "@/services/storage";
import type { Category, CategoryInput } from "@/types";
import { slugify } from "@/utils/format";

const CATEGORIES_KEY = "oyin_fabs_categories_v1";

export const categoryService = {
  async list(): Promise<Category[]> {
    const categories = readStorage<Category[]>(CATEGORIES_KEY, INITIAL_CATEGORIES);
    const shoeCategory = INITIAL_CATEGORIES.find((category) => category.id === "shoe");
    return shoeCategory && !categories.some((category) => category.id === shoeCategory.id)
      ? [...categories, shoeCategory]
      : categories;
  },

  async getById(id: string): Promise<Category | undefined> {
    const items = await this.list();
    return items.find((c) => c.id === id || c.slug === id);
  },

  async create(input: CategoryInput): Promise<Category> {
    const items = await this.list();
    const id = slugify(input.slug || input.name) || `cat-${Date.now()}`;
    const created: Category = {
      ...input,
      id,
      slug: id,
      featuredPalette: {
        bg: "#f4efe8",
        accent: "#bd6f4d",
        garment: "#302b27",
      },
    };
    const next = [...items, created];
    writeStorage(CATEGORIES_KEY, next);
    return created;
  },

  async update(id: string, input: Partial<CategoryInput>): Promise<Category> {
    const items = await this.list();
    let updated: Category | undefined;
    const next = items.map((item) => {
      if (item.id === id) {
        updated = { ...item, ...input };
        return updated;
      }
      return item;
    });
    if (!updated) throw new Error("Category not found");
    writeStorage(CATEGORIES_KEY, next);
    return updated;
  },

  async remove(id: string): Promise<void> {
    const items = await this.list();
    writeStorage(
      CATEGORIES_KEY,
      items.filter((item) => item.id !== id)
    );
  },
};
