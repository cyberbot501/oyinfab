"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Trash2 } from "lucide-react";
import { ProductFormModal } from "@/components/admin/ProductFormModal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DataTable, type DataColumn } from "@/components/ui/DataTable";
import { useCategories } from "@/hooks/useCategories";
import { useProducts } from "@/hooks/useProducts";
import type { Product, ProductInput } from "@/types";
import { formatCurrencyExact } from "@/utils/format";

export default function AdminProductsPage() {
  const { products, createProduct, deleteProduct } = useProducts();
  const { categories } = useCategories();
  const [modalOpen, setModalOpen] = useState(false);

  async function handleCreate(values: ProductInput) {
    await createProduct(values);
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
      key: "price",
      header: "Price",
      render: (row) => (
        <span className="font-mono font-bold">
          {formatCurrencyExact(row.price)}
        </span>
      ),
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
            variant="danger"
            size="xs"
            onClick={() => void deleteProduct(row.id)}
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

      <DataTable
        data={products}
        columns={columns}
        rowKey={(item) => item.id}
      />

      <ProductFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        categories={categories}
        onSubmit={handleCreate}
      />
    </div>
  );
}
