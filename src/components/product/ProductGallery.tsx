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
    <div className="relative flex min-h-[380px] items-center justify-center overflow-hidden rounded-3xl bg-[#f7f3ee] sm:min-h-[480px]">
      {image ? (
        <img src={image} alt={productName} className="h-full min-h-[380px] w-full object-cover sm:min-h-[480px]" />
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center gap-3 text-[#8a8178]">
          <ImageOff className="h-8 w-8" aria-hidden="true" />
          <span className="text-sm">Product photo coming soon</span>
        </div>
      )}
      <p className="absolute right-4 bottom-4 left-4 rounded-xl bg-white/85 px-3 py-2 text-center font-mono text-[11px] font-bold tracking-[0.2em] text-[#756d65] uppercase backdrop-blur-sm">
        {productName} · {selectedColor.name}
      </p>
    </div>
  );
}
