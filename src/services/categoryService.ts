import { INITIAL_CATEGORIES } from "@/data/categories";
import { createBrowserSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { readStorage, writeStorage } from "@/services/storage";
import type { Category, CategoryInput } from "@/types";
import { slugify } from "@/utils/format";

const CATEGORIES_KEY = "oyin_fabs_categories_v1";

function fromRow(row: Record<string, unknown>): Category {
  return {
    id: String(row.id), name: String(row.name), slug: String(row.slug),
    icon: row.icon as Category["icon"], description: String(row.description ?? ""),
    featuredTitle: String(row.featured_title ?? ""),
    featuredSubtitle: String(row.featured_subtitle ?? ""),
    featuredPalette: (row.featured_palette ?? { bg: "#f4efe8", accent: "#bd6f4d", garment: "#302b27" }) as Category["featuredPalette"],
  };
}

function toRow(category: CategoryInput) {
  return {
    name: category.name, slug: category.slug, icon: category.icon,
    description: category.description, featured_title: category.featuredTitle,
    featured_subtitle: category.featuredSubtitle,
  };
}

export const categoryService = {
  async list(): Promise<Category[]> {
    if (isSupabaseConfigured()) {
      const { data, error } = await createBrowserSupabaseClient().from("categories").select("*").order("name");
      if (error) throw new Error(`Could not load categories: ${error.message}`);
      return (data ?? []).map((row) => fromRow(row as Record<string, unknown>));
    }
    const categories = readStorage<Category[]>(CATEGORIES_KEY, INITIAL_CATEGORIES);
    const shoeCategory = INITIAL_CATEGORIES.find((category) => category.id === "shoe");
    return shoeCategory && !categories.some((category) => category.id === shoeCategory.id)
      ? [...categories, shoeCategory]
      : categories;
  },

  async getById(id: string): Promise<Category | undefined> {
    if (isSupabaseConfigured()) {
      const client = createBrowserSupabaseClient();
      const byId = await client.from("categories").select("*").eq("id", id).maybeSingle();
      if (byId.error) throw new Error(`Could not load category: ${byId.error.message}`);
      if (byId.data) return fromRow(byId.data as Record<string, unknown>);
      const { data, error } = await client.from("categories").select("*").eq("slug", id).maybeSingle();
      if (error) throw new Error(`Could not load category: ${error.message}`);
      return data ? fromRow(data as Record<string, unknown>) : undefined;
    }
    const items = await this.list();
    return items.find((c) => c.id === id || c.slug === id);
  },

  async create(input: CategoryInput): Promise<Category> {
    if (isSupabaseConfigured()) {
      const id = slugify(input.slug || input.name);
      const { data, error } = await createBrowserSupabaseClient().from("categories").insert({ id, ...toRow({ ...input, slug: id }) }).select("*").single();
      if (error) throw new Error(`Could not create category: ${error.message}`);
      return fromRow(data as Record<string, unknown>);
    }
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
    if (isSupabaseConfigured()) {
      const current = await this.getById(id);
      if (!current) throw new Error("Category not found");
      const merged = { ...current, ...input };
      const { data, error } = await createBrowserSupabaseClient().from("categories").update(toRow(merged)).eq("id", id).select("*").single();
      if (error) throw new Error(`Could not update category: ${error.message}`);
      return fromRow(data as Record<string, unknown>);
    }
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
    if (isSupabaseConfigured()) {
      const { error } = await createBrowserSupabaseClient().from("categories").delete().eq("id", id);
      if (error) throw new Error(`Could not delete category: ${error.message}`);
      return;
    }
    const items = await this.list();
    writeStorage(
      CATEGORIES_KEY,
      items.filter((item) => item.id !== id)
    );
  },
};
