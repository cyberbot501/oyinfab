"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { CartItemRow } from "@/components/cart/CartItemRow";
import { CheckoutSummary } from "@/components/cart/CheckoutSummary";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useCart } from "@/hooks/useCart";

export default function CartPage() {
  const { items, updateQuantity, removeItem } = useCart();

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
      <SectionHeader
        title="Shopping Bag & Checkout"
        subtitle="Review your selected pieces or complete checkout via Oyin Wallet."
        ctaLabel="Continue Shopping"
        ctaHref="/shop"
      />

      {items.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-[#dce4f2] bg-[#f7f3ee] p-14 text-center">
          <ShoppingBag className="mx-auto h-12 w-12 text-[#302b27]/35" />
          <h2 className="mt-4 font-heading text-xl font-extrabold text-[#24211e]">
            Your Oyinfab bag is empty
          </h2>
          <p className="mt-1 text-sm text-[#756d65]">
            Explore our hoodies, caps, shirts, or design an outfit in the Studio.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link href="/shop">
              <Button>Shop All Apparel</Button>
            </Link>
            <Link href="/studio">
              <Button variant="outline">Mannequin Studio</Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            {items.map((item) => (
              <CartItemRow
                key={item.id}
                item={item}
                onUpdateQty={updateQuantity}
                onRemove={removeItem}
              />
            ))}
          </div>
          <div className="lg:col-span-5">
            <CheckoutSummary />
          </div>
        </div>
      )}
    </div>
  );
}
