"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ProductFormModal } from "@/components/admin/ProductFormModal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GarmentVisual } from "@/components/ui/GarmentVisual";
import { useCategories } from "@/hooks/useCategories";
import { useCollections } from "@/hooks/useCollections";
import { useProducts } from "@/hooks/useProducts";
import type { ProductInput } from "@/types";
import { formatCurrencyExact } from "@/utils/format";

export default function AdminEditProductPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { products, updateProduct, deleteProduct } = useProducts(true);
  const { categories } = useCategories();
  const { collections } = useCollections();
  const [editOpen, setEditOpen] = useState(false);

  const product = useMemo(
    () => products.find((p) => p.id === params.id),
    [products, params.id]
  );

  if (!product) {
    return (
      <div className="rounded-2xl border border-[#e8e1d9] bg-white p-10 text-center">
        <p className="font-heading text-lg font-bold">Product not found</p>
        <Link href="/admin/products" className="mt-4 inline-block">
          <Button>Back to Inventory</Button>
        </Link>
      </div>
    );
  }

  async function handleUpdate(values: ProductInput, imageFile?: File) {
    if (!product) return;
    await updateProduct(product.id, values, imageFile);
  }

  async function handleDelete() {
    if (!product) return;
    if (!window.confirm(`Delete ${product.name}?`)) return;
    await deleteProduct(product.id);
    router.push("/admin/products");
  }

  return (
    <div className="space-y-6">
      <Link
        href="/admin/products"
        className="inline-flex items-center gap-2 text-xs font-bold text-[#302b27] hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Inventory
      </Link>

      <div className="grid grid-cols-1 gap-6 rounded-3xl border border-[#e8e1d9] bg-white p-6 lg:grid-cols-12">
        <div className="flex items-center justify-center rounded-2xl bg-[#f4efe8] p-8 lg:col-span-4">
          <GarmentVisual
            type={product.garmentType}
            colorHex={product.colors[0]?.hex ?? "#302b27"}
            accentHex={product.colors[0]?.accentHex ?? "#bd6f4d"}
            className="h-48 w-48"
          />
        </div>

        <div className="space-y-4 lg:col-span-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <Badge tone="gold">{product.sku}</Badge>
              <h1 className="mt-2 font-heading text-2xl font-extrabold text-[#24211e]">
                {product.name}
              </h1>
              <p className="text-sm text-[#756d65]">{product.subtitle}</p>
            </div>
            <span className="font-mono text-2xl font-extrabold text-[#302b27]">
              {formatCurrencyExact(product.price)}
            </span>
          </div>

          <p className="text-sm text-[#756d65]">{product.description}</p>

          <div className="flex flex-wrap gap-3 text-xs">
            <Badge tone="blue">Stock: {product.stock}</Badge>
            <Badge tone="outline">Sizes: {product.sizes.join(", ")}</Badge>
          </div>

          <div className="flex gap-3 pt-4">
            <Button onClick={() => setEditOpen(true)}>Edit Details</Button>
            <Button variant="danger" onClick={() => void handleDelete()}>
              Delete Garment
            </Button>
          </div>
        </div>
      </div>

      <ProductFormModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        categories={categories}
        collections={collections}
        initialProduct={product}
        onSubmit={handleUpdate}
      />
    </div>
  );
}
