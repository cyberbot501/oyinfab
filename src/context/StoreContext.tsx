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
import { collectionService } from "@/services/collectionService";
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
  Collection,
  CollectionInput,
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
  collections: Collection[];
  orders: Order[];
  transactions: WalletTransaction[];
  savedOutfits: StudioOutfit[];
  isReady: boolean;
  loadError: string | null;
  createProduct: (input: ProductInput, imageFile?: File) => Promise<Product>;
  updateProduct: (id: string, input: Partial<ProductInput>, imageFile?: File) => Promise<Product>;
  deleteProduct: (id: string) => Promise<void>;
  createCategory: (input: CategoryInput) => Promise<Category>;
  updateCategory: (id: string, input: Partial<CategoryInput>) => Promise<Category>;
  deleteCategory: (id: string) => Promise<void>;
  createCollection: (input: CollectionInput) => Promise<Collection>;
  updateCollection: (id: string, input: CollectionInput) => Promise<Collection>;
  deleteCollection: (id: string) => Promise<void>;
  updateOrderStatus: (id: string, status: OrderStatus, tracking?: { trackingNumber: string; trackingUrl: string }) => Promise<Order>;
  refreshOrders: () => Promise<void>;
  placeOrder: (
    input: PlaceOrderInput
  ) => Promise<Order>;
  settleTransaction: (id: string) => Promise<WalletTransaction>;
  saveStudioOutfit: (outfit: StudioOutfit) => Promise<void>;
  removeStudioOutfit: (id: string) => Promise<void>;
}

export const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [transactions, setTransactions] = useState<WalletTransaction[]>([]);
  const [savedOutfits, setSavedOutfits] = useState<StudioOutfit[]>([]);
  const [isReady, setIsReady] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function loadStore() {
      const safelyLoad = async <T,>(request: Promise<T>) => {
        try {
          return { value: await request, error: null as string | null };
        } catch (error) {
          return { value: null, error: error instanceof Error ? error.message : "A store data request failed." };
        }
      };
      const [prods, cats, cols, ords, txs, outfits] = await Promise.all([
        safelyLoad(productService.list()),
        safelyLoad(categoryService.list()),
        safelyLoad(collectionService.listAll()),
        safelyLoad(orderService.list()),
        safelyLoad(walletService.list()),
        safelyLoad(studioService.listSaved()),
      ]);
      if (!active) return;
      if (prods.value) setProducts(prods.value);
      if (cats.value) setCategories(cats.value);
      if (cols.value) setCollections(cols.value);
      if (ords.value) setOrders(ords.value);
      if (txs.value) setTransactions(txs.value);
      if (outfits.value) setSavedOutfits(outfits.value);
      const errors = [prods.error, cats.error, cols.error, ords.error, txs.error, outfits.error].filter((error): error is string => Boolean(error));
      setLoadError(errors.length ? [...new Set(errors)].join(" ") : null);
      setIsReady(true);
    }
    void loadStore();
    return () => {
      active = false;
    };
  }, []);

  const createProduct = useCallback(async (input: ProductInput, imageFile?: File) => {
    const created = await productService.create(input, imageFile);
    setProducts(await productService.list());
    return created;
  }, []);

  const updateProduct = useCallback(
    async (id: string, input: Partial<ProductInput>, imageFile?: File) => {
      const updated = await productService.update(id, input, imageFile);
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

  const createCollection = useCallback(async (input: CollectionInput) => {
    const created = await collectionService.create(input);
    setCollections(await collectionService.listAll());
    return created;
  }, []);

  const updateCollection = useCallback(async (id: string, input: CollectionInput) => {
    const updated = await collectionService.update(id, input);
    setCollections(await collectionService.listAll());
    setProducts(await productService.list());
    return updated;
  }, []);

  const deleteCollection = useCallback(async (id: string) => {
    await collectionService.remove(id);
    setCollections(await collectionService.listAll());
    setProducts(await productService.list());
  }, []);

  const updateOrderStatus = useCallback(
    async (id: string, status: OrderStatus, tracking?: { trackingNumber: string; trackingUrl: string }) => {
      const updated = await orderService.updateStatus(id, status, tracking);
      setOrders(await orderService.list());
      return updated;
    },
    []
  );

  const refreshOrders = useCallback(async () => {
    setOrders(await orderService.list());
  }, []);

  const placeOrder = useCallback(async (input: PlaceOrderInput) => {
    const order = await orderService.createFromCart(input);
    setOrders(await orderService.list());
    return order;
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
      collections,
      orders,
      transactions,
      savedOutfits,
      isReady,
      loadError,
      createProduct,
      updateProduct,
      deleteProduct,
      createCategory,
      updateCategory,
      deleteCategory,
      createCollection,
      updateCollection,
      deleteCollection,
      updateOrderStatus,
      refreshOrders,
      placeOrder,
      settleTransaction,
      saveStudioOutfit,
      removeStudioOutfit,
    }),
    [
      products,
      categories,
      collections,
      orders,
      transactions,
      savedOutfits,
      isReady,
      loadError,
      createProduct,
      updateProduct,
      deleteProduct,
      createCategory,
      updateCategory,
      deleteCategory,
      createCollection,
      updateCollection,
      deleteCollection,
      updateOrderStatus,
      refreshOrders,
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
