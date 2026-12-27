"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, PackageX, Plus, Trash2 } from "lucide-react";
import { ProductFormModal } from "@/components/admin/ProductFormModal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DataTable, type DataColumn } from "@/components/ui/DataTable";
import { useCategories } from "@/hooks/useCategories";
import { useCollections } from "@/hooks/useCollections";
import { useProducts } from "@/hooks/useProducts";
import type { Product, ProductInput } from "@/types";
import { formatCurrencyExact } from "@/utils/format";

export default function AdminProductsPage() {
  const { products, createProduct, updateProduct, deleteProduct } = useProducts(true);
  const { categories } = useCategories();
  const { collections } = useCollections();
  const [modalOpen, setModalOpen] = useState(false);
  const [actionError, setActionError] = useState("");

  async function runAction(action: () => Promise<unknown>) {
    setActionError("");
    try {
      await action();
    } catch (error) {
      setActionError(error instanceof Error ? error.message : "Product action failed.");
    }
  }

  async function handleCreate(values: ProductInput, imageFile?: File) {
    await createProduct(values, imageFile);
  }

  const columns: DataColumn<Product>[] = [
    {
      key: "name",
      header: "Garment",
      render: (row) => (
        <div>
          <Link
            href={`/admin/products/${row.id}`}
            className="font-heading font-bold text-[#302b27] hover:underline"
          >
            {row.name}
          </Link>
          <p className="font-mono text-[10px] text-[#756d65]">{row.sku}</p>
        </div>
      ),
    },
    {
      key: "category",
      header: "Category",
      render: (row) => (
        <Badge tone="outline">
          {categories.find((c) => c.id === row.categoryId)?.name ??
            row.categoryId}
        </Badge>
      ),
    },
    {
      key: "collection",
      header: "Collection",
      render: (row) => (
        <Badge tone="outline">
          {collections.find((collection) => collection.slug === row.collectionSlug)?.title ?? "—"}
        </Badge>
      ),
    },
    {
      key: "price",
      header: "Price",
      render: (row) => <div className="font-mono text-xs"><span className="font-bold">{formatCurrencyExact(row.price)}</span>{row.originalPrice && <span className="ml-2 text-[#867d74] line-through">{formatCurrencyExact(row.originalPrice)}</span>}</div>,
    },
    {
      key: "stock",
      header: "Stock",
      render: (row) => (
        <Badge tone={row.stock <= 15 ? "warn" : "success"}>
          {row.stock} units
        </Badge>
      ),
    },
    {
      key: "visibility",
      header: "Store status",
      render: (row) => <Badge tone={row.active === false ? "outline" : row.stock === 0 ? "warn" : "success"}>{row.active === false ? "Inactive" : row.stock === 0 ? "Out of stock" : "Active"}</Badge>,
    },
    {
      key: "actions",
      header: "Actions",
      align: "right",
      render: (row) => (
        <div className="flex justify-end gap-2">
          <Link href={`/admin/products/${row.id}`}>
            <Button variant="outline" size="xs">
              Edit
            </Button>
          </Link>
          <Button
            variant="outline"
            size="xs"
            onClick={() => void runAction(() => updateProduct(row.id, { active: row.active === false }))}
            aria-label={row.active === false ? `Activate ${row.name}` : `Deactivate ${row.name}`}
          >
            {row.active === false ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
          </Button>
          {row.stock > 0 && <Button variant="outline" size="xs" onClick={() => void runAction(() => updateProduct(row.id, { stock: 0 }))} aria-label={`Mark ${row.name} out of stock`}><PackageX className="h-3.5 w-3.5" /></Button>}
          <Button
            variant="danger"
            size="xs"
            onClick={() => { if (window.confirm(`Delete ${row.name}?`)) void runAction(() => deleteProduct(row.id)); }}
            aria-label={`Delete ${row.name}`}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-[#24211e]">
            Product Inventory
          </h1>
          <p className="text-sm text-[#756d65]">
            Add, edit, and manage stock across Oyinfab collections.
          </p>
        </div>

        <Button onClick={() => setModalOpen(true)}>
          <Plus className="h-4 w-4" />
          Add Product
        </Button>
      </div>

      {actionError && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{actionError}</p>}

      <DataTable
        data={products}
        columns={columns}
        rowKey={(item) => item.id}
      />

      <ProductFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        categories={categories}
        collections={collections}
        onSubmit={handleCreate}
      />
    </div>
  );
}
