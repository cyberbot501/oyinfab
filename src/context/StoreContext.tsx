"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { categoryService } from "@/services/categoryService";
import {
  orderService,
  walletService,
  type PlaceOrderInput,
} from "@/services/orderService";
import { productService } from "@/services/productService";
import { studioService } from "@/services/studioService";
import type {
  Category,
  CategoryInput,
  Order,
  OrderStatus,
  Product,
  ProductInput,
  StudioOutfit,
  WalletTransaction,
} from "@/types";

export interface StoreContextValue {
  products: Product[];
  categories: Category[];
  orders: Order[];
  transactions: WalletTransaction[];
  savedOutfits: StudioOutfit[];
  isReady: boolean;
  createProduct: (input: ProductInput) => Promise<Product>;
  updateProduct: (id: string, input: Partial<ProductInput>) => Promise<Product>;
  deleteProduct: (id: string) => Promise<void>;
  createCategory: (input: CategoryInput) => Promise<Category>;
  updateCategory: (id: string, input: Partial<CategoryInput>) => Promise<Category>;
  deleteCategory: (id: string) => Promise<void>;
  updateOrderStatus: (id: string, status: OrderStatus) => Promise<Order>;
  placeOrder: (
    input: PlaceOrderInput
  ) => Promise<{ order: Order; transaction: WalletTransaction }>;
  settleTransaction: (id: string) => Promise<WalletTransaction>;
  saveStudioOutfit: (outfit: StudioOutfit) => Promise<void>;
  removeStudioOutfit: (id: string) => Promise<void>;
}

export const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [transactions, setTransactions] = useState<WalletTransaction[]>([]);
  const [savedOutfits, setSavedOutfits] = useState<StudioOutfit[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadStore() {
      const [prods, cats, ords, txs, outfits] = await Promise.all([
        productService.list(),
        categoryService.list(),
        orderService.list(),
        walletService.list(),
        studioService.listSaved(),
      ]);
      if (!active) return;
      setProducts(prods);
      setCategories(cats);
      setOrders(ords);
      setTransactions(txs);
      setSavedOutfits(outfits);
      setIsReady(true);
    }
    void loadStore();
    return () => {
      active = false;
    };
  }, []);

  const createProduct = useCallback(async (input: ProductInput) => {
    const created = await productService.create(input);
    setProducts(await productService.list());
    return created;
  }, []);

  const updateProduct = useCallback(
    async (id: string, input: Partial<ProductInput>) => {
      const updated = await productService.update(id, input);
      setProducts(await productService.list());
      return updated;
    },
    []
  );

  const deleteProduct = useCallback(async (id: string) => {
    await productService.remove(id);
    setProducts(await productService.list());
  }, []);

  const createCategory = useCallback(async (input: CategoryInput) => {
    const created = await categoryService.create(input);
    setCategories(await categoryService.list());
    return created;
  }, []);

  const updateCategory = useCallback(
    async (id: string, input: Partial<CategoryInput>) => {
      const updated = await categoryService.update(id, input);
      setCategories(await categoryService.list());
      return updated;
    },
    []
  );

  const deleteCategory = useCallback(async (id: string) => {
    await categoryService.remove(id);
    setCategories(await categoryService.list());
  }, []);

  const updateOrderStatus = useCallback(
    async (id: string, status: OrderStatus) => {
      const updated = await orderService.updateStatus(id, status);
      setOrders(await orderService.list());
      return updated;
    },
    []
  );

  const placeOrder = useCallback(async (input: PlaceOrderInput) => {
    const result = await orderService.createFromCart(input);
    setOrders(await orderService.list());
    setTransactions(await walletService.list());
    return result;
  }, []);

  const settleTransaction = useCallback(async (id: string) => {
    const updated = await walletService.settle(id);
    setTransactions(await walletService.list());
    return updated;
  }, []);

  const saveStudioOutfit = useCallback(async (outfit: StudioOutfit) => {
    const next = await studioService.saveOutfit(outfit);
    setSavedOutfits(next);
  }, []);

  const removeStudioOutfit = useCallback(async (id: string) => {
    const next = await studioService.removeOutfit(id);
    setSavedOutfits(next);
  }, []);

  const value = useMemo<StoreContextValue>(
    () => ({
      products,
      categories,
      orders,
      transactions,
      savedOutfits,
      isReady,
      createProduct,
      updateProduct,
      deleteProduct,
      createCategory,
      updateCategory,
      deleteCategory,
      updateOrderStatus,
      placeOrder,
      settleTransaction,
      saveStudioOutfit,
      removeStudioOutfit,
    }),
    [
      products,
      categories,
      orders,
      transactions,
      savedOutfits,
      isReady,
      createProduct,
      updateProduct,
      deleteProduct,
      createCategory,
      updateCategory,
      deleteCategory,
      updateOrderStatus,
      placeOrder,
      settleTransaction,
      saveStudioOutfit,
      removeStudioOutfit,
    ]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}
