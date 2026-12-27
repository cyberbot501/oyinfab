import { INITIAL_PRODUCTS } from "@/data/products";
import { createBrowserSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { readStorage, writeStorage } from "@/services/storage";
import type { Product, ProductInput } from "@/types";
import { slugify } from "@/utils/format";

const PRODUCTS_KEY = "oyin_fabs_products_ngn_v2";

function fromRow(row: Record<string, unknown>): Product {
  return {
    id: String(row.id), sku: String(row.sku), name: String(row.name),
    subtitle: String(row.subtitle ?? ""), description: String(row.description ?? ""),
    image: typeof row.image === "string" ? row.image : undefined,
    categoryId: String(row.category_id), price: Number(row.price),
    originalPrice: row.original_price == null ? undefined : Number(row.original_price),
    badge: typeof row.badge === "string" ? row.badge : undefined,
    garmentType: row.garment_type as Product["garmentType"],
    sizes: (row.sizes ?? []) as Product["sizes"], colors: (row.colors ?? []) as Product["colors"],
    stock: Number(row.stock ?? 0), featured: Boolean(row.featured),
    active: row.active !== false,
    collectionSlug: typeof row.collection_slug === "string" ? row.collection_slug : undefined,
  };
}

function toRow(product: ProductInput) {
  return {
    sku: product.sku, name: product.name, subtitle: product.subtitle,
    description: product.description, image: product.image ?? null,
    category_id: product.categoryId, collection_slug: product.collectionSlug || null, price: product.price,
    original_price: product.originalPrice ?? null, badge: product.badge ?? null,
    garment_type: product.garmentType, sizes: product.sizes, colors: product.colors,
    stock: product.stock, featured: product.featured, active: product.active ?? true,
  };
}

async function uploadProductImage(productId: string, file: File): Promise<string> {
  if (!["image/jpeg", "image/png", "image/webp", "image/avif"].includes(file.type) || file.size > 8 * 1024 * 1024) {
    throw new Error("Choose a supported image under 8 MB.");
  }
  const extension = file.name.split(".").pop()?.toLowerCase() || "webp";
  const path = `${productId}/${crypto.randomUUID()}.${extension}`;
  const supabase = createBrowserSupabaseClient();
  const { error } = await supabase.storage.from("product-images").upload(path, file, { cacheControl: "3600", upsert: false, contentType: file.type });
  if (error) throw new Error(`Could not upload product image: ${error.message}`);
  return supabase.storage.from("product-images").getPublicUrl(path).data.publicUrl;
}

async function removeProductImage(image?: string) {
  const marker = "/storage/v1/object/public/product-images/";
  const index = image?.indexOf(marker) ?? -1;
  if (index < 0) return;
  const path = image!.slice(index + marker.length);
  if (!path) return;
  const { error } = await createBrowserSupabaseClient().storage.from("product-images").remove([decodeURIComponent(path)]);
  if (error) throw new Error(`Could not remove product image: ${error.message}`);
}

export const productService = {
  async list(): Promise<Product[]> {
    if (isSupabaseConfigured()) {
      const { data, error } = await createBrowserSupabaseClient()
        .from("products").select("*").order("created_at", { ascending: false });
      if (error) throw new Error(`Could not load products: ${error.message}`);
      return (data ?? []).map((row) => fromRow(row as Record<string, unknown>));
    }
    const defaultImages = new Map(INITIAL_PRODUCTS.map((product) => [product.id, product.image]));
    const stored = readStorage<Product[]>(PRODUCTS_KEY, INITIAL_PRODUCTS);
    const products = stored.map((product) => {
      const isOldCapPlaceholder = product.image === "/images/cap-apex-black.png" || product.image === "/images/cap-arctic-white.png";
      return {
        ...product,
        image: !product.image || isOldCapPlaceholder ? defaultImages.get(product.id) : product.image,
      };
    });
    // Add new default catalog items to existing browser storage once, without
    // resurrecting products a store owner has deliberately removed.
    const storedIds = new Set(products.map((product) => product.id));
    return [
      ...products,
      ...INITIAL_PRODUCTS.filter((product) => product.categoryId === "shoe" && !storedIds.has(product.id)),
    ];
  },

  async getById(id: string): Promise<Product | undefined> {
    if (isSupabaseConfigured()) {
      const { data, error } = await createBrowserSupabaseClient().from("products").select("*").eq("id", id).maybeSingle();
      if (error) throw new Error(`Could not load product: ${error.message}`);
      return data ? fromRow(data as Record<string, unknown>) : undefined;
    }
    const items = await this.list();
    return items.find((p) => p.id === id);
  },

  async create(input: ProductInput, imageFile?: File): Promise<Product> {
    if (imageFile && !isSupabaseConfigured()) throw new Error("Configure Supabase before uploading product images.");
    if (isSupabaseConfigured()) {
      const id = `${slugify(input.name)}-${crypto.randomUUID().slice(0, 8)}`;
      const image = imageFile ? await uploadProductImage(id, imageFile) : input.image;
      const { data, error } = await createBrowserSupabaseClient().from("products").insert({ id, ...toRow({ ...input, image }) }).select("*").single();
      if (error) throw new Error(`Could not create product: ${error.message}`);
      return fromRow(data as Record<string, unknown>);
    }
    const items = await this.list();
    const id = `${slugify(input.name)}-${Date.now().toString().slice(-4)}`;
    const created: Product = { ...input, active: input.active ?? true, id };
    const next = [created, ...items];
    writeStorage(PRODUCTS_KEY, next);
    return created;
  },

  async update(id: string, input: Partial<ProductInput>, imageFile?: File): Promise<Product> {
    if (imageFile && !isSupabaseConfigured()) throw new Error("Configure Supabase before uploading product images.");
    if (isSupabaseConfigured()) {
      const existing = await this.getById(id);
      if (!existing) throw new Error("Product not found");
      const image = imageFile ? await uploadProductImage(id, imageFile) : input.image ?? existing.image;
      const { data, error } = await createBrowserSupabaseClient().from("products").update(toRow({ ...existing, ...input, image })).eq("id", id).select("*").single();
      if (error) throw new Error(`Could not update product: ${error.message}`);
      if (imageFile && existing.image !== image) await removeProductImage(existing.image);
      return fromRow(data as Record<string, unknown>);
    }
    const items = await this.list();
    let updated: Product | undefined;
    const next = items.map((item) => {
      if (item.id === id) {
        updated = { ...item, ...input };
        return updated;
      }
      return item;
    });
    if (!updated) throw new Error("Product not found");
    writeStorage(PRODUCTS_KEY, next);
    return updated;
  },

  async remove(id: string): Promise<void> {
    if (isSupabaseConfigured()) {
      const existing = await this.getById(id);
      const { error } = await createBrowserSupabaseClient().from("products").delete().eq("id", id);
      if (error) throw new Error(`Could not delete product: ${error.message}`);
      await removeProductImage(existing?.image);
      return;
    }
    const items = await this.list();
    writeStorage(
      PRODUCTS_KEY,
      items.filter((item) => item.id !== id)
    );
  },
};
