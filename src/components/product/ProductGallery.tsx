"use client";

import { ImageOff } from "lucide-react";
import type { ProductColor } from "@/types";

interface ProductGalleryProps {
  image?: string;
  selectedColor: ProductColor;
  productName: string;
}

export function ProductGallery({
  image,
  selectedColor,
  productName,
}: ProductGalleryProps) {
  return (
    <div className="flex min-h-[380px] flex-col items-center justify-center overflow-hidden rounded-3xl bg-[#f4efe8] p-5 sm:min-h-[480px]">
      {image ? (
        <img src={image} alt={productName} className="h-auto w-auto max-h-[420px] max-w-full object-contain" />
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center gap-3 text-[#8a8178]">
          <ImageOff className="h-8 w-8" aria-hidden="true" />
          <span className="text-sm">Product photo coming soon</span>
        </div>
      )}
      <p className="mt-4 font-mono text-[11px] font-bold tracking-[0.25em] text-[#756d65] uppercase">
        {productName} · {selectedColor.name}
      </p>
    </div>
  );
}
