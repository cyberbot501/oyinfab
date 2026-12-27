import { EDITORIAL_COLLECTIONS } from "@/data/users";
import { createBrowserSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { readStorage, writeStorage } from "@/services/storage";
import { productService } from "@/services/productService";
import type { Collection } from "@/types";
import { slugify } from "@/utils/format";

const COLLECTIONS_KEY = "oyinfab_collections_v1";

function fromRow(row: Record<string, unknown>): Collection {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    season: String(row.season ?? ""),
    description: String(row.description ?? ""),
    accentHex: String(row.accent_hex ?? "#bd6f4d"),
    displayOrder: Number(row.display_order ?? 0),
    active: row.active !== false,
  };
}

function toRow(collection: Omit<Collection, "id">) {
  return {
    slug: collection.slug,
    title: collection.title,
    season: collection.season,
    description: collection.description,
    accent_hex: collection.accentHex,
    display_order: collection.displayOrder,
    active: collection.active,
  };
}

export const collectionService = {
  async list(): Promise<Collection[]> {
    if (isSupabaseConfigured()) {
      const { data, error } = await createBrowserSupabaseClient()
        .from("collections").select("*").eq("active", true).order("display_order");
      if (error) throw new Error(`Could not load collections: ${error.message}`);
      return (data ?? []).map((row) => fromRow(row as Record<string, unknown>));
    }
    return readStorage<Collection[]>(COLLECTIONS_KEY, EDITORIAL_COLLECTIONS)
      .filter((collection) => collection.active)
      .sort((a, b) => a.displayOrder - b.displayOrder);
  },

  async listAll(): Promise<Collection[]> {
    if (isSupabaseConfigured()) {
      const { data, error } = await createBrowserSupabaseClient()
        .from("collections").select("*").order("display_order");
      if (error) throw new Error(`Could not load collections: ${error.message}`);
      return (data ?? []).map((row) => fromRow(row as Record<string, unknown>));
    }
    return readStorage<Collection[]>(COLLECTIONS_KEY, EDITORIAL_COLLECTIONS)
      .sort((a, b) => a.displayOrder - b.displayOrder);
  },

  async create(input: Omit<Collection, "id">): Promise<Collection> {
    const slug = slugify(input.slug || input.title);
    if (isSupabaseConfigured()) {
      const id = `col-${slug}`;
      const { data, error } = await createBrowserSupabaseClient()
        .from("collections").insert({ id, ...toRow({ ...input, slug }) }).select("*").single();
      if (error) throw new Error(`Could not create collection: ${error.message}`);
      return fromRow(data as Record<string, unknown>);
    }
    const items = await this.listAll();
    if (items.some((item) => item.slug === slug)) throw new Error("A collection with this slug already exists.");
    const collection: Collection = { ...input, id: `col-${slug}`, slug };
    writeStorage(COLLECTIONS_KEY, [...items, collection]);
    return collection;
  },

  async update(id: string, input: Omit<Collection, "id">): Promise<Collection> {
    const slug = slugify(input.slug || input.title);
    const previous = (await this.listAll()).find((item) => item.id === id);
    if (!previous) throw new Error("Collection not found");
    if (isSupabaseConfigured()) {
      const { data, error } = await createBrowserSupabaseClient()
        .from("collections").update(toRow({ ...input, slug })).eq("id", id).select("*").single();
      if (error) throw new Error(`Could not update collection: ${error.message}`);
      if (previous.slug !== slug) {
        const { error: productsError } = await createBrowserSupabaseClient()
          .from("products").update({ collection_slug: slug }).eq("collection_slug", previous.slug);
        if (productsError) throw new Error(`Collection saved, but product assignments could not be updated: ${productsError.message}`);
      }
      return fromRow(data as Record<string, unknown>);
    }
    const items = await this.listAll();
    let updated: Collection | undefined;
    const next = items.map((item) => {
      if (item.id !== id) return item;
      updated = { ...item, ...input, slug };
      return updated;
    });
    if (!updated) throw new Error("Collection not found");
    writeStorage(COLLECTIONS_KEY, next);
    if (previous.slug !== slug) {
      const products = await productService.list();
      await Promise.all(products.filter((product) => product.collectionSlug === previous.slug)
        .map((product) => productService.update(product.id, { collectionSlug: slug })));
    }
    return updated;
  },

  async remove(id: string): Promise<void> {
    const collection = (await this.listAll()).find((item) => item.id === id);
    if (!collection) throw new Error("Collection not found");
    if (isSupabaseConfigured()) {
      const client = createBrowserSupabaseClient();
      const { error: productError } = await client.from("products").update({ collection_slug: null }).eq("collection_slug", collection.slug);
      if (productError) throw new Error(`Could not unassign collection products: ${productError.message}`);
      const { error } = await client.from("collections").delete().eq("id", id);
      if (error) throw new Error(`Could not delete collection: ${error.message}`);
      return;
    }
    const products = await productService.list();
    await Promise.all(products.filter((product) => product.collectionSlug === collection.slug)
      .map((product) => productService.update(product.id, { collectionSlug: undefined })));
    writeStorage(COLLECTIONS_KEY, (await this.listAll()).filter((item) => item.id !== id));
  },
};
