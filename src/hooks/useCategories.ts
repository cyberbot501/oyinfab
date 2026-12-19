"use client";

import { useContext } from "react";
import { StoreContext } from "@/context/StoreContext";

export function useCategories() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useCategories must be used inside <StoreProvider />");
  }
  return {
    categories: ctx.categories,
    isReady: ctx.isReady,
    createCategory: ctx.createCategory,
    updateCategory: ctx.updateCategory,
    deleteCategory: ctx.deleteCategory,
  };
}
