"use client";

import { useContext } from "react";
import { StoreContext } from "@/context/StoreContext";

export function useProducts() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useProducts must be used inside <StoreProvider />");
  }
  return {
    products: ctx.products,
    orders: ctx.orders,
    transactions: ctx.transactions,
    isReady: ctx.isReady,
    createProduct: ctx.createProduct,
    updateProduct: ctx.updateProduct,
    deleteProduct: ctx.deleteProduct,
    updateOrderStatus: ctx.updateOrderStatus,
    placeOrder: ctx.placeOrder,
    settleTransaction: ctx.settleTransaction,
  };
}
