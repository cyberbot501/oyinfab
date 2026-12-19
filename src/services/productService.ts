import { INITIAL_PRODUCTS } from "@/data/products";
import { readStorage, writeStorage } from "@/services/storage";
import type { Product, ProductInput } from "@/types";
import { slugify } from "@/utils/format";

const PRODUCTS_KEY = "oyin_fabs_products_v1";

export const productService = {
  async list(): Promise<Product[]> {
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
    const items = await this.list();
    return items.find((p) => p.id === id);
  },

  async create(input: ProductInput): Promise<Product> {
    const items = await this.list();
    const id = `${slugify(input.name)}-${Date.now().toString().slice(-4)}`;
    const created: Product = { ...input, id };
    const next = [created, ...items];
    writeStorage(PRODUCTS_KEY, next);
    return created;
  },

  async update(id: string, input: Partial<ProductInput>): Promise<Product> {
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
    const items = await this.list();
    writeStorage(
      PRODUCTS_KEY,
      items.filter((item) => item.id !== id)
    );
  },
};
