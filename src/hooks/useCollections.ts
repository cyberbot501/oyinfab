"use client";

import { useContext } from "react";
import { StoreContext } from "@/context/StoreContext";

export function useCollections() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useCollections must be used inside <StoreProvider />");
  return {
    collections: ctx.collections,
    createCollection: ctx.createCollection,
    updateCollection: ctx.updateCollection,
    deleteCollection: ctx.deleteCollection,
  };
}
