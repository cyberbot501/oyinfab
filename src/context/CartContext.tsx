"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { readStorage, writeStorage } from "@/services/storage";
import { INITIAL_PRODUCTS } from "@/data/products";
import type { CartItem } from "@/types";

const CART_KEY = "oyin_fabs_cart_ngn_v2";
const WISHLIST_KEY = "oyin_fabs_wishlist_ngn_v2";

export interface CartContextValue {
  items: CartItem[];
  wishlistIds: string[];
  isDrawerOpen: boolean;
  itemCount: number;
  subtotal: number;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: Omit<CartItem, "id">) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
}

export const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    let active = true;
    void Promise.resolve().then(() => {
      if (!active) return;
      const productImages = new Map(INITIAL_PRODUCTS.map((product) => [product.id, product.image]));
      const storedItems = readStorage<CartItem[]>(CART_KEY, []).map((item) => {
        const image = !item.image || item.image === "/images/cap-apex-black.png" || item.image === "/images/cap-arctic-white.png"
          ? productImages.get(item.productId)
          : item.image;
        return image ? { ...item, image } : item;
      });
      setItems(storedItems);
      writeStorage(CART_KEY, storedItems);
      setWishlistIds(readStorage<string[]>(WISHLIST_KEY, []));
    });
    return () => {
      active = false;
    };
  }, []);

  const persistCart = useCallback((next: CartItem[]) => {
    setItems(next);
    writeStorage(CART_KEY, next);
  }, []);

  const addItem = useCallback(
    (incoming: Omit<CartItem, "id">) => {
      const itemId = `${incoming.productId}-${incoming.size}-${incoming.colorName}`;
      const image = incoming.image ?? INITIAL_PRODUCTS.find((product) => product.id === incoming.productId)?.image;
      const itemToAdd = { ...incoming, image };
      setItems((prev) => {
        const existing = prev.find((item) => item.id === itemId);
        const next = existing
          ? prev.map((item) =>
              item.id === itemId
                ? { ...item, image: image ?? item.image, quantity: item.quantity + incoming.quantity }
                : item
            )
          : [...prev, { ...itemToAdd, id: itemId }];
        writeStorage(CART_KEY, next);
        return next;
      });
      setIsDrawerOpen(true);
    },
    []
  );

  const removeItem = useCallback(
    (id: string) => {
      persistCart(items.filter((item) => item.id !== id));
    },
    [items, persistCart]
  );

  const updateQuantity = useCallback(
    (id: string, quantity: number) => {
      if (quantity <= 0) {
        persistCart(items.filter((item) => item.id !== id));
        return;
      }
      persistCart(
        items.map((item) => (item.id === id ? { ...item, quantity } : item))
      );
    },
    [items, persistCart]
  );

  const clearCart = useCallback(() => {
    persistCart([]);
  }, [persistCart]);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlistIds((prev) => {
      const next = prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      writeStorage(WISHLIST_KEY, next);
      return next;
    });
  }, []);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      wishlistIds,
      isDrawerOpen,
      itemCount,
      subtotal,
      openDrawer: () => setIsDrawerOpen(true),
      closeDrawer: () => setIsDrawerOpen(false),
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      toggleWishlist,
    }),
    [
      items,
      wishlistIds,
      isDrawerOpen,
      itemCount,
      subtotal,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      toggleWishlist,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
