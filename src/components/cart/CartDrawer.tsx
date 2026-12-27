"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { CartItemRow } from "@/components/cart/CartItemRow";
import { Button } from "@/components/ui/Button";
import { ModalDrawer } from "@/components/ui/ModalDrawer";
import { useCart } from "@/hooks/useCart";
import { formatCurrencyExact } from "@/utils/format";
import { FREE_SHIPPING_THRESHOLD } from "@/config/money";

export function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    subtotal,
    itemCount,
  } = useCart();

  return (
    <ModalDrawer
      open={isDrawerOpen}
      onClose={closeDrawer}
      mode="drawer"
      title={`Shopping Bag (${itemCount})`}
      subtitle={`Free express courier on orders over ${formatCurrencyExact(FREE_SHIPPING_THRESHOLD)}`}
    >
      <div className="flex h-full flex-col justify-between gap-6">
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
            <ShoppingBag className="h-10 w-10 text-[#302b27]/30" />
            <p className="mt-3 font-heading text-base font-bold text-[#24211e]">
              Your bag is empty
            </p>
            <p className="mt-1 text-xs text-[#756d65]">
              Add pieces from the Oyinfab catalog or Studio.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <CartItemRow
                key={item.id}
                item={item}
                onUpdateQty={updateQuantity}
                onRemove={removeItem}
              />
            ))}
          </div>
        )}

        <div className="border-t border-[#e8e1d9] pt-4">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono text-xs font-bold text-[#756d65] uppercase">
              Subtotal
            </span>
            <span className="font-mono text-lg font-extrabold text-[#302b27]">
              {formatCurrencyExact(subtotal)}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Link href="/cart" onClick={closeDrawer}>
              <Button variant="outline" className="w-full">
                View Bag
              </Button>
            </Link>
            <Link href="/cart" onClick={closeDrawer}>
              <Button variant="primary" className="w-full">
                Checkout
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </ModalDrawer>
  );
}
