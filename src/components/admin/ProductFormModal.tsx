"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ModalDrawer } from "@/components/ui/ModalDrawer";
import { BRAND_COLORS } from "@/data/products";
import { productFormSchema } from "@/lib/validations/product";
import type {
  Category,
  Collection,
  GarmentType,
  Product,
  ProductInput,
  ProductSize,
} from "@/types";

interface ProductFormModalProps {
  open: boolean;
  onClose: () => void;
  categories: Category[];
  collections: Collection[];
  initialProduct?: Product;
  onSubmit: (values: ProductInput, imageFile?: File) => Promise<void>;
}

const CLOTHING_SIZES: ProductSize[] = ["XS", "S", "M", "L", "XL"];
const CAP_SIZES: ProductSize[] = ["S", "M", "L"];
const SHOE_SIZES: ProductSize[] = ["38", "39", "40", "41", "42", "43", "44", "45", "46"];

function ProductFormBody({
  categories,
  collections,
  initialProduct,
  onClose,
  onSubmit,
}: Omit<ProductFormModalProps, "open">) {
  const [name, setName] = useState(initialProduct?.name ?? "");
  const [sku, setSku] = useState(initialProduct?.sku ?? "OYN-NEW-01");
  const [subtitle, setSubtitle] = useState(
    initialProduct?.subtitle ?? "Heavyweight Cotton"
  );
  const [description, setDescription] = useState(
    initialProduct?.description ??
      "Crafted for Oyinfab Winter Gold collection."
  );
  const [image, setImage] = useState(initialProduct?.image ?? "");
  const [imageFile, setImageFile] = useState<File>();
  const [categoryId, setCategoryId] = useState(
    initialProduct?.categoryId ?? categories[0]?.id ?? "hoodie"
  );
  const [collectionSlug, setCollectionSlug] = useState(initialProduct?.collectionSlug ?? "");
  const [price, setPrice] = useState(String(initialProduct?.price ?? 67_200));
  const [discountPercent, setDiscountPercent] = useState(initialProduct?.originalPrice
    ? String(Math.round((1 - initialProduct.price / initialProduct.originalPrice) * 100))
    : "0");
  const [badge, setBadge] = useState(initialProduct?.badge ?? "New");
  const [garmentType, setGarmentType] = useState<GarmentType>(
    initialProduct?.garmentType ?? "hoodie"
  );
  const [sizes, setSizes] = useState<ProductSize[]>(
    initialProduct?.sizes ?? ["S", "M", "L", "XL"]
  );
  const [stock, setStock] = useState(String(initialProduct?.stock ?? 24));
  const [featured, setFeatured] = useState(initialProduct?.featured ?? true);
  const [active, setActive] = useState(initialProduct?.active !== false);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const availableSizes = garmentType === "shoe"
    ? SHOE_SIZES
    : garmentType === "cap"
      ? CAP_SIZES
      : CLOTHING_SIZES;

  function toggleSize(size: ProductSize) {
    setSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  }

  async function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!Number.isFinite(Number(discountPercent)) || Number(discountPercent) < 0 || Number(discountPercent) > 90) {
      setError("Discount must be between 0% and 90%.");
      return;
    }
    if (imageFile && imageFile.size > 8 * 1024 * 1024) {
      setError("Product images must be 8 MB or smaller.");
      return;
    }

    const parsed = productFormSchema.safeParse({
      name,
      sku,
      subtitle,
      description,
      image: image.trim() || undefined,
      categoryId,
      collectionSlug: collectionSlug || undefined,
      price: Number(price),
      originalPrice: Number(discountPercent) > 0 ? Number((Number(price) / (1 - Number(discountPercent) / 100)).toFixed(2)) : undefined,
      badge: badge.trim() || undefined,
      garmentType,
      sizes,
      stock: Number(stock),
      featured,
      active,
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check product fields");
      return;
    }

    setSaving(true);
    try {
      await onSubmit({
        ...parsed.data,
        colors: initialProduct?.colors ?? [
          BRAND_COLORS.porcelainWhite,
          BRAND_COLORS.samuraiBlue,
          BRAND_COLORS.obsidianBlack,
        ],
      }, imageFile);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save product");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleFormSubmit} className="space-y-4">
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1 block font-mono text-[10px] font-bold text-[#302b27] uppercase">
            Product Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-10 w-full rounded-xl border border-[#e2d9d0] px-3 text-sm"
            required
          />
        </div>
        <div>
          <label className="mb-1 block font-mono text-[10px] font-bold text-[#302b27] uppercase">
            SKU
          </label>
          <input
            type="text"
            value={sku}
            onChange={(e) => setSku(e.target.value)}
            className="h-10 w-full rounded-xl border border-[#e2d9d0] px-3 text-sm"
            required
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block font-mono text-[10px] font-bold text-[#302b27] uppercase">
          Editorial Collection
        </label>
        <select
          value={collectionSlug}
          onChange={(e) => setCollectionSlug(e.target.value)}
          className="h-10 w-full rounded-xl border border-[#e2d9d0] px-3 text-sm"
        >
          <option value="">No collection</option>
          {collections.filter((collection) => collection.active).map((collection) => (
            <option key={collection.id} value={collection.slug}>{collection.title}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1 block font-mono text-[10px] font-bold text-[#302b27] uppercase">
            Subtitle / Fabric
          </label>
          <input
            type="text"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            className="h-10 w-full rounded-xl border border-[#e2d9d0] px-3 text-sm"
            required
          />
        </div>
        <div>
          <label className="mb-1 block font-mono text-[10px] font-bold text-[#302b27] uppercase">
            Badge
          </label>
          <input
            type="text"
            value={badge}
            onChange={(e) => setBadge(e.target.value)}
            placeholder="New"
            className="h-10 w-full rounded-xl border border-[#e2d9d0] px-3 text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1 block font-mono text-[10px] font-bold text-[#302b27] uppercase">
            Category
          </label>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="h-10 w-full rounded-xl border border-[#e2d9d0] px-3 text-sm"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block font-mono text-[10px] font-bold text-[#302b27] uppercase">
            Silhouette
          </label>
          <select
            value={garmentType}
            onChange={(e) => {
              const nextType = e.target.value as GarmentType;
              setGarmentType(nextType);
              setSizes(nextType === "shoe" ? SHOE_SIZES : nextType === "cap" ? CAP_SIZES : CLOTHING_SIZES);
            }}
            className="h-10 w-full rounded-xl border border-[#e2d9d0] px-3 text-sm"
          >
            <option value="hoodie">Hoodie</option>
            <option value="shirt">Shirt</option>
            <option value="tshirt">T-shirt</option>
            <option value="cap">Cap</option>
            <option value="dress">Dress</option>
            <option value="jacket">Jacket</option>
            <option value="cargo">Cargo</option>
            <option value="shoe">Shoes</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="mb-1 block font-mono text-[10px] font-bold text-[#302b27] uppercase">
            Price (₦)
          </label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="h-10 w-full rounded-xl border border-[#e2d9d0] px-3 text-sm"
            required
          />
        </div>
        <div>
          <label className="mb-1 block font-mono text-[10px] font-bold text-[#302b27] uppercase">
            Discount (%)
          </label>
          <input
            type="number"
            value={discountPercent}
            onChange={(e) => setDiscountPercent(e.target.value)}
            min="0"
            max="90"
            step="1"
            className="h-10 w-full rounded-xl border border-[#e2d9d0] px-3 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block font-mono text-[10px] font-bold text-[#302b27] uppercase">
            Stock
          </label>
          <input
            type="number"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            className="h-10 w-full rounded-xl border border-[#e2d9d0] px-3 text-sm"
            required
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block font-mono text-[10px] font-bold text-[#302b27] uppercase">
          Available Sizes
        </label>
        <div className="flex gap-2">
          {availableSizes.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => toggleSize(s)}
              className={`h-9 w-9 cursor-pointer rounded-full border font-mono text-xs font-bold ${
                sizes.includes(s)
                  ? "border-[#bd6f4d] bg-[#302b27] text-[#f4efe8]"
                  : "border-[#e2d9d0] bg-white text-[#24211e]"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="mb-1 block font-mono text-[10px] font-bold text-[#302b27] uppercase">
          Description
        </label>
        <textarea
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full rounded-xl border border-[#e2d9d0] p-3 text-sm"
          required
        />
      </div>

      <div>
        <label className="mb-1 block font-mono text-[10px] font-bold text-[#302b27] uppercase">
          Product photo
        </label>
        <input
          type="text"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="/images/products/item-name.webp"
          className="h-10 w-full rounded-xl border border-[#e2d9d0] px-3 text-sm"
        />
        <label className="mt-2 flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[#cfc4b8] bg-[#faf8f5] px-3 py-3 text-xs font-semibold text-[#514941]">
          <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" className="min-w-0 flex-1 text-xs" onChange={(event) => setImageFile(event.target.files?.[0])} />
        </label>
        <p className="mt-1 text-[10px] text-[#756d65]">Upload to Supabase Storage (max 8 MB). The image URL is saved on this product.</p>
      </div>

      <label className="flex items-center gap-2 text-xs font-semibold text-[#24211e]">
        <input
          type="checkbox"
          checked={featured}
          onChange={(e) => setFeatured(e.target.checked)}
        />
        Featured on Landing Showcase
      </label>
      <label className="flex items-center gap-2 text-xs font-semibold text-[#24211e]">
        <input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} />
        Visible in the storefront
      </label>

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" disabled={saving}>
          {saving
            ? "Saving..."
            : initialProduct
              ? "Update Product"
              : "Create Product"}
        </Button>
      </div>
    </form>
  );
}

export function ProductFormModal({
  open,
  onClose,
  categories,
  collections,
  initialProduct,
  onSubmit,
}: ProductFormModalProps) {
  return (
    <ModalDrawer
      open={open}
      onClose={onClose}
      title={initialProduct ? `Edit ${initialProduct.name}` : "Add New Garment"}
      subtitle="Configure Oyinfab catalog item details"
    >
      {open && (
        <ProductFormBody
          key={initialProduct?.id ?? "new-product"}
          categories={categories}
          collections={collections}
          initialProduct={initialProduct}
          onClose={onClose}
          onSubmit={onSubmit}
        />
      )}
    </ModalDrawer>
  );
}
