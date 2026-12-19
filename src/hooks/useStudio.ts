"use client";

import { useCallback, useContext, useMemo, useState } from "react";
import { STUDIO_FABRICS, STUDIO_GARMENTS, STUDIO_SWATCHES } from "@/data/studio";
import { StoreContext } from "@/context/StoreContext";
import type { StudioFabric, StudioOutfit, StudioSelectionItem } from "@/types";

export function useStudio() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStudio must be used inside <StoreProvider />");
  }

  const [cap, setCap] = useState<StudioSelectionItem | null>({
    optionId: STUDIO_GARMENTS[0].id,
    name: STUDIO_GARMENTS[0].name,
    colorHex: STUDIO_SWATCHES[1].hex,
    colorName: STUDIO_SWATCHES[1].name,
    fabric: STUDIO_FABRICS[0],
    price: STUDIO_GARMENTS[0].price,
  });

  const [outerwear, setOuterwear] = useState<StudioSelectionItem | null>({
    optionId: STUDIO_GARMENTS[2].id,
    name: STUDIO_GARMENTS[2].name,
    colorHex: STUDIO_SWATCHES[0].hex,
    colorName: STUDIO_SWATCHES[0].name,
    fabric: STUDIO_FABRICS[2],
    price: STUDIO_GARMENTS[2].price,
  });

  const [top, setTop] = useState<StudioSelectionItem>({
    optionId: STUDIO_GARMENTS[4].id,
    name: STUDIO_GARMENTS[4].name,
    colorHex: STUDIO_SWATCHES[3].hex,
    colorName: STUDIO_SWATCHES[3].name,
    fabric: STUDIO_FABRICS[3],
    price: STUDIO_GARMENTS[4].price,
  });

  const [bottom, setBottom] = useState<StudioSelectionItem>({
    optionId: STUDIO_GARMENTS[7].id,
    name: STUDIO_GARMENTS[7].name,
    colorHex: STUDIO_SWATCHES[1].hex,
    colorName: STUDIO_SWATCHES[1].name,
    fabric: STUDIO_FABRICS[0],
    price: STUDIO_GARMENTS[7].price,
  });

  const totalPrice = useMemo(
    () =>
      (cap?.price ?? 0) +
      (outerwear?.price ?? 0) +
      top.price +
      bottom.price,
    [cap, outerwear, top, bottom]
  );

  const buildOutfit = useCallback(
    (name: string, notes?: string): StudioOutfit => ({
      id: `studio-${Date.now().toString().slice(-5)}`,
      name,
      cap,
      outerwear,
      top,
      bottom,
      totalPrice,
      createdAt: new Date().toISOString(),
      notes,
    }),
    [cap, outerwear, top, bottom, totalPrice]
  );

  const updateSlotFabric = useCallback(
    (slot: "cap" | "outerwear" | "top" | "bottom", fabric: StudioFabric) => {
      if (slot === "cap" && cap) setCap({ ...cap, fabric });
      if (slot === "outerwear" && outerwear) setOuterwear({ ...outerwear, fabric });
      if (slot === "top") setTop({ ...top, fabric });
      if (slot === "bottom") setBottom({ ...bottom, fabric });
    },
    [cap, outerwear, top, bottom]
  );

  return {
    cap,
    outerwear,
    top,
    bottom,
    setCap,
    setOuterwear,
    setTop,
    setBottom,
    updateSlotFabric,
    totalPrice,
    buildOutfit,
    savedOutfits: ctx.savedOutfits,
    saveStudioOutfit: ctx.saveStudioOutfit,
    removeStudioOutfit: ctx.removeStudioOutfit,
  };
}
