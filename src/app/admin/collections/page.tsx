"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { CollectionFormModal } from "@/components/admin/CollectionFormModal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DataTable, type DataColumn } from "@/components/ui/DataTable";
import { useCollections } from "@/hooks/useCollections";
import { useProducts } from "@/hooks/useProducts";
import type { Collection, CollectionInput } from "@/types";

export default function AdminCollectionsPage() {
  const { collections, createCollection, updateCollection, deleteCollection } = useCollections();
  const { products } = useProducts(true);
  const [editing, setEditing] = useState<Collection>();
  const [modalOpen, setModalOpen] = useState(false);
  const [error, setError] = useState("");

  async function save(input: CollectionInput) {
    setError("");
    try {
      if (editing) await updateCollection(editing.id, input);
      else await createCollection(input);
    } catch (reason) {
      const message = reason instanceof Error ? reason.message : "Could not save collection.";
      setError(message);
      throw reason;
    }
  }

  async function remove(collection: Collection) {
    if (!window.confirm(`Delete ${collection.title}? Assigned products will be kept and removed from this collection.`)) return;
    setError("");
    try {
      await deleteCollection(collection.id);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not delete collection.");
    }
  }

  const columns: DataColumn<Collection>[] = [
    {
      key: "title",
      header: "Collection",
      render: (collection) => <div><p className="font-heading font-bold text-[#24211e]">{collection.title}</p><p className="font-mono text-[10px] text-[#756d65]">/{collection.slug} · {collection.season}</p></div>,
    },
    { key: "description", header: "Description", render: (collection) => <span className="text-xs text-[#756d65]">{collection.description}</span> },
    { key: "products", header: "Products", render: (collection) => <Badge tone="outline">{products.filter((product) => product.collectionSlug === collection.slug).length} assigned</Badge> },
    { key: "visibility", header: "Visibility", render: (collection) => <Badge tone={collection.active ? "success" : "outline"}>{collection.active ? "Visible" : "Hidden"}</Badge> },
    {
      key: "actions",
      header: "Actions",
      align: "right",
      render: (collection) => <div className="flex justify-end gap-2"><Button variant="outline" size="xs" onClick={() => { setEditing(collection); setModalOpen(true); }}>Edit</Button><Button variant="danger" size="xs" aria-label={`Delete ${collection.title}`} onClick={() => void remove(collection)}><Trash2 className="h-3.5 w-3.5" /></Button></div>,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-[#24211e]">Editorial Collections</h1>
          <p className="text-sm text-[#756d65]">Manage the storefront collections separately from product categories.</p>
        </div>
        <Button onClick={() => { setEditing(undefined); setModalOpen(true); }}><Plus className="h-4 w-4" />Add Collection</Button>
      </div>
      {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      <DataTable data={collections} columns={columns} rowKey={(collection) => collection.id} />
      <CollectionFormModal open={modalOpen} onClose={() => setModalOpen(false)} initialCollection={editing} onSubmit={save} />
    </div>
  );
}
