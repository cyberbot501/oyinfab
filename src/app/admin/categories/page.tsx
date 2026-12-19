"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { CategoryFormModal } from "@/components/admin/CategoryFormModal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DataTable, type DataColumn } from "@/components/ui/DataTable";
import { useCategories } from "@/hooks/useCategories";
import { useProducts } from "@/hooks/useProducts";
import type { Category, CategoryInput } from "@/types";

export default function AdminCategoriesPage() {
  const { categories, createCategory, updateCategory, deleteCategory } =
    useCategories();
  const { products } = useProducts();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Category | undefined>(undefined);

  async function handleSave(values: CategoryInput) {
    if (editing) {
      await updateCategory(editing.id, values);
    } else {
      await createCategory(values);
    }
  }

  const columns: DataColumn<Category>[] = [
    {
      key: "name",
      header: "Category",
      render: (row) => (
        <div>
          <p className="font-heading font-bold text-[#24211e]">{row.name}</p>
          <p className="font-mono text-[10px] text-[#756d65]">/{row.slug}</p>
        </div>
      ),
    },
    {
      key: "featured",
      header: "Featured Headline",
      render: (row) => (
        <span className="text-xs text-[#756d65]">{row.featuredTitle}</span>
      ),
    },
    {
      key: "count",
      header: "Products",
      render: (row) => (
        <Badge tone="blue">
          {products.filter((p) => p.categoryId === row.id).length} items
        </Badge>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      align: "right",
      render: (row) => (
        <div className="flex justify-end gap-2">
          <Button
            variant="outline"
            size="xs"
            onClick={() => {
              setEditing(row);
              setModalOpen(true);
            }}
          >
            Edit
          </Button>
          <Button
            variant="danger"
            size="xs"
            onClick={() => void deleteCategory(row.id)}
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
            Store Categories
          </h1>
          <p className="text-sm text-[#756d65]">
            Manage circular icon categories and storefront split-cards.
          </p>
        </div>
        <Button
          onClick={() => {
            setEditing(undefined);
            setModalOpen(true);
          }}
        >
          <Plus className="h-4 w-4" />
          Add Category
        </Button>
      </div>

      <DataTable
        data={categories}
        columns={columns}
        rowKey={(c) => c.id}
      />

      <CategoryFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        initialCategory={editing}
        onSubmit={handleSave}
      />
    </div>
  );
}
