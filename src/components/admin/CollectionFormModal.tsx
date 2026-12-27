"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ModalDrawer } from "@/components/ui/ModalDrawer";
import { collectionFormSchema } from "@/lib/validations/collection";
import type { Collection, CollectionInput } from "@/types";
import { slugify } from "@/utils/format";

interface CollectionFormModalProps {
  open: boolean;
  onClose: () => void;
  initialCollection?: Collection;
  onSubmit: (input: CollectionInput) => Promise<void>;
}

function CollectionForm({ initialCollection, onClose, onSubmit }: Omit<CollectionFormModalProps, "open">) {
  const [title, setTitle] = useState(initialCollection?.title ?? "");
  const [slug, setSlug] = useState(initialCollection?.slug ?? "");
  const [season, setSeason] = useState(initialCollection?.season ?? "");
  const [description, setDescription] = useState(initialCollection?.description ?? "");
  const [accentHex, setAccentHex] = useState(initialCollection?.accentHex ?? "#bd6f4d");
  const [displayOrder, setDisplayOrder] = useState(String(initialCollection?.displayOrder ?? 1));
  const [active, setActive] = useState(initialCollection?.active ?? true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    const parsed = collectionFormSchema.safeParse({
      title,
      slug: slug || slugify(title),
      season,
      description,
      accentHex,
      displayOrder: Number(displayOrder),
      active,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check collection details.");
      return;
    }
    setSaving(true);
    try {
      await onSubmit(parsed.data);
      onClose();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not save collection.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="text-xs font-semibold text-[#514941]">Collection title<input value={title} onChange={(event) => { setTitle(event.target.value); if (!initialCollection) setSlug(slugify(event.target.value)); }} className="mt-1 h-10 w-full rounded-xl border border-[#e2d9d0] px-3 text-sm" required /></label>
        <label className="text-xs font-semibold text-[#514941]">URL slug<input value={slug} onChange={(event) => setSlug(slugify(event.target.value))} className="mt-1 h-10 w-full rounded-xl border border-[#e2d9d0] px-3 text-sm" required /></label>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="text-xs font-semibold text-[#514941]">Season / label<input value={season} onChange={(event) => setSeason(event.target.value)} placeholder="CORE ARCHIVE" className="mt-1 h-10 w-full rounded-xl border border-[#e2d9d0] px-3 text-sm" required /></label>
        <label className="text-xs font-semibold text-[#514941]">Display order<input type="number" min="0" value={displayOrder} onChange={(event) => setDisplayOrder(event.target.value)} className="mt-1 h-10 w-full rounded-xl border border-[#e2d9d0] px-3 text-sm" required /></label>
      </div>
      <label className="block text-xs font-semibold text-[#514941]">Description<textarea value={description} onChange={(event) => setDescription(event.target.value)} rows={4} className="mt-1 w-full rounded-xl border border-[#e2d9d0] px-3 py-2 text-sm" required /></label>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-2 text-sm text-[#514941]"><input type="checkbox" checked={active} onChange={(event) => setActive(event.target.checked)} />Visible on storefront</label>
        <label className="flex items-center gap-2 text-xs font-semibold text-[#514941]">Accent<input aria-label="Collection accent color" type="color" value={accentHex} onChange={(event) => setAccentHex(event.target.value)} className="h-9 w-12 cursor-pointer rounded border border-[#e2d9d0] bg-white p-1" /></label>
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
        <Button type="submit" disabled={saving}>{saving ? "Saving..." : initialCollection ? "Save Changes" : "Create Collection"}</Button>
      </div>
    </form>
  );
}

export function CollectionFormModal(props: CollectionFormModalProps) {
  return (
    <ModalDrawer
      open={props.open}
      onClose={props.onClose}
      title={props.initialCollection ? `Edit ${props.initialCollection.title}` : "Create Collection"}
      subtitle="Edit the editorial section shown on the storefront."
    >
      {props.open && (
        <CollectionForm
          key={props.initialCollection?.id ?? "new-collection"}
          initialCollection={props.initialCollection}
          onClose={props.onClose}
          onSubmit={props.onSubmit}
        />
      )}
    </ModalDrawer>
  );
}
