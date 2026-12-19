"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { useProducts } from "@/hooks/useProducts";
import { checkoutSchema } from "@/lib/validations/checkout";
import type { PaymentMethod } from "@/types";
import { formatCurrencyExact } from "@/utils/format";

export function CheckoutSummary() {
  const router = useRouter();
  const { user } = useAuth();
  const { items, subtotal, clearCart } = useCart();
  const { placeOrder } = useProducts();

  const [customerName, setCustomerName] = useState(
    user?.name ?? "Antonio Mercer"
  );
  const [customerEmail, setCustomerEmail] = useState(
    user?.email ?? "customer@oyinfabs.com"
  );
  const [shippingAddress, setShippingAddress] = useState(
    "418 Mercer St, Suite 4B, New York, NY 10013"
  );
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("Oyin Wallet");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const shippingFee = subtotal >= 120 || subtotal === 0 ? 0 : 14;
  const total = subtotal + shippingFee;

  async function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (items.length === 0) {
      setError("Add at least one garment before checking out.");
      return;
    }

    const parsed = checkoutSchema.safeParse({
      customerName,
      customerEmail,
      shippingAddress,
      paymentMethod,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check checkout details");
      return;
    }

    setSubmitting(true);
    try {
      const { transaction } = await placeOrder({
        customerId: user?.id ?? "usr-guest",
        customerName: parsed.data.customerName,
        customerEmail: parsed.data.customerEmail,
        shippingAddress: parsed.data.shippingAddress,
        paymentMethod: parsed.data.paymentMethod,
        items,
      });
      clearCart();
      router.push(`/wallet/${transaction.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleCheckout}
      className="space-y-4 rounded-3xl border border-[#dce4f2] bg-[#f7f3ee] p-6"
    >
      <h2 className="font-heading text-xl font-extrabold text-[#24211e]">
        Order Summary
      </h2>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700">
          {error}
        </div>
      )}

      <div className="space-y-2 border-b border-[#e8e1d9] pb-4 text-sm">
        <div className="flex justify-between">
          <span className="text-[#756d65]">Subtotal</span>
          <span className="font-mono font-bold">
            {formatCurrencyExact(subtotal)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#756d65]">Express Courier</span>
          <span className="font-mono font-bold text-[#302b27]">
            {shippingFee === 0 ? "FREE" : formatCurrencyExact(shippingFee)}
          </span>
        </div>
        <div className="flex justify-between pt-2 text-base">
          <span className="font-heading font-bold">Total</span>
          <span className="font-mono font-extrabold text-[#302b27]">
            {formatCurrencyExact(total)}
          </span>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <label className="mb-1 block font-mono text-[10px] font-bold tracking-wider text-[#302b27] uppercase">
            Full Name
          </label>
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="h-10 w-full rounded-xl border border-[#e2d9d0] bg-white px-3 text-sm"
            required
          />
        </div>
        <div>
          <label className="mb-1 block font-mono text-[10px] font-bold tracking-wider text-[#302b27] uppercase">
            Email
          </label>
          <input
            type="email"
            value={customerEmail}
            onChange={(e) => setCustomerEmail(e.target.value)}
            className="h-10 w-full rounded-xl border border-[#e2d9d0] bg-white px-3 text-sm"
            required
          />
        </div>
        <div>
          <label className="mb-1 block font-mono text-[10px] font-bold tracking-wider text-[#302b27] uppercase">
            Shipping Address
          </label>
          <input
            type="text"
            value={shippingAddress}
            onChange={(e) => setShippingAddress(e.target.value)}
            className="h-10 w-full rounded-xl border border-[#e2d9d0] bg-white px-3 text-sm"
            required
          />
        </div>
        <div>
          <label className="mb-1 block font-mono text-[10px] font-bold tracking-wider text-[#302b27] uppercase">
            Payment Method
          </label>
          <select
            value={paymentMethod}
            onChange={(e) =>
              setPaymentMethod(e.target.value as PaymentMethod)
            }
            className="h-10 w-full rounded-xl border border-[#e2d9d0] bg-white px-3 text-sm"
          >
            <option value="Oyin Wallet">Oyin Wallet</option>
            <option value="Card Express">Card Express</option>
            <option value="Bank Transfer">Bank Transfer</option>
          </select>
        </div>
      </div>

      <Button
        type="submit"
        disabled={submitting || items.length === 0}
        className="w-full"
      >
        {submitting
          ? "Authorizing Wallet..."
          : `Proceed to Wallet Checkout • ${formatCurrencyExact(total)}`}
      </Button>
    </form>
  );
}
