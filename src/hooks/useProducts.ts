"use client";

import { useContext } from "react";
import { StoreContext } from "@/context/StoreContext";

export function useProducts(includeInactive = false) {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useProducts must be used inside <StoreProvider />");
  }
  return {
    products: includeInactive ? ctx.products : ctx.products.filter((product) => product.active !== false),
    orders: ctx.orders,
    transactions: ctx.transactions,
    isReady: ctx.isReady,
    loadError: ctx.loadError,
    createProduct: ctx.createProduct,
    updateProduct: ctx.updateProduct,
    deleteProduct: ctx.deleteProduct,
    updateOrderStatus: ctx.updateOrderStatus,
    refreshOrders: ctx.refreshOrders,
    placeOrder: ctx.placeOrder,
    settleTransaction: ctx.settleTransaction,
  };
}
