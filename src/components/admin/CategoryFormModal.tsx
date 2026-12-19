"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ModalDrawer } from "@/components/ui/ModalDrawer";
import { categoryFormSchema } from "@/lib/validations/category";
import type { Category, CategoryIconName, CategoryInput } from "@/types";
import { slugify } from "@/utils/format";

interface CategoryFormModalProps {
  open: boolean;
  onClose: () => void;
  initialCategory?: Category;
  onSubmit: (values: CategoryInput) => Promise<void>;
}

function CategoryFormBody({
  initialCategory,
  onClose,
  onSubmit,
}: Omit<CategoryFormModalProps, "open">) {
  const [name, setName] = useState(initialCategory?.name ?? "");
  const [slug, setSlug] = useState(initialCategory?.slug ?? "");
  const [icon, setIcon] = useState<CategoryIconName>(
    initialCategory?.icon ?? "jacket"
  );
  const [description, setDescription] = useState(
    initialCategory?.description ?? ""
  );
  const [featuredTitle, setFeaturedTitle] = useState(
    initialCategory?.featuredTitle ?? ""
  );
  const [featuredSubtitle, setFeaturedSubtitle] = useState(
    initialCategory?.featuredSubtitle ?? ""
  );
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const parsed = categoryFormSchema.safeParse({
      name,
      slug: slug || slugify(name),
      icon,
      description,
      featuredTitle,
      featuredSubtitle,
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid category data");
      return;
    }

    setSaving(true);
    try {
      await onSubmit(parsed.data);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save category");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1 block font-mono text-[10px] font-bold text-[#302b27] uppercase">
            Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (!initialCategory) setSlug(slugify(e.target.value));
            }}
            className="h-10 w-full rounded-xl border border-[#e2d9d0] px-3 text-sm"
            required
          />
        </div>
        <div>
          <label className="mb-1 block font-mono text-[10px] font-bold text-[#302b27] uppercase">
            Slug
          </label>
          <input
            type="text"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className="h-10 w-full rounded-xl border border-[#e2d9d0] px-3 text-sm"
            required
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block font-mono text-[10px] font-bold text-[#302b27] uppercase">
          Icon Preset
        </label>
        <select
          value={icon}
          onChange={(e) => setIcon(e.target.value as CategoryIconName)}
          className="h-10 w-full rounded-xl border border-[#e2d9d0] px-3 text-sm"
        >
          <option value="shirt">Shirt</option>
          <option value="tshirt">T-shirt</option>
          <option value="hoodie">Hoodie</option>
          <option value="cap">Cap</option>
          <option value="dress">Dress</option>
          <option value="jacket">Jacket</option>
          <option value="shoe">Shoes</option>
        </select>
      </div>

      <div>
        <label className="mb-1 block font-mono text-[10px] font-bold text-[#302b27] uppercase">
          Description
        </label>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="h-10 w-full rounded-xl border border-[#e2d9d0] px-3 text-sm"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1 block font-mono text-[10px] font-bold text-[#302b27] uppercase">
            Featured Title
          </label>
          <input
            type="text"
            value={featuredTitle}
            onChange={(e) => setFeaturedTitle(e.target.value)}
            className="h-10 w-full rounded-xl border border-[#e2d9d0] px-3 text-sm"
            required
          />
        </div>
        <div>
          <label className="mb-1 block font-mono text-[10px] font-bold text-[#302b27] uppercase">
            Featured Subtitle
          </label>
          <input
            type="text"
            value={featuredSubtitle}
            onChange={(e) => setFeaturedSubtitle(e.target.value)}
            className="h-10 w-full rounded-xl border border-[#e2d9d0] px-3 text-sm"
            required
          />
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" disabled={saving}>
          {saving ? "Saving..." : initialCategory ? "Save Changes" : "Add Category"}
        </Button>
      </div>
    </form>
  );
}

export function CategoryFormModal({
  open,
  onClose,
  initialCategory,
  onSubmit,
}: CategoryFormModalProps) {
  return (
    <ModalDrawer
      open={open}
      onClose={onClose}
      title={initialCategory ? `Edit ${initialCategory.name}` : "Create Category"}
      subtitle="Manage storefront circular category pills and showcase cards"
    >
      {open && (
        <CategoryFormBody
          key={initialCategory?.id ?? "new-category"}
          initialCategory={initialCategory}
          onClose={onClose}
          onSubmit={onSubmit}
        />
      )}
    </ModalDrawer>
  );
}
