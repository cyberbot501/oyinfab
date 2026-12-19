"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { CheckCircle2, Wallet } from "lucide-react";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useProducts } from "@/hooks/useProducts";
import { formatCurrencyExact, formatShortDate } from "@/utils/format";

function WalletTransactionView() {
  const params = useParams<{ id: string }>();
  const { transactions, orders, settleTransaction } = useProducts();
  const [settling, setSettling] = useState(false);

  const tx = useMemo(
    () => transactions.find((t) => t.id === params.id),
    [transactions, params.id]
  );

  const linkedOrder = useMemo(
    () => orders.find((o) => o.walletTxId === tx?.id || o.id === tx?.orderId),
    [orders, tx]
  );

  async function handleConfirmPayment() {
    if (!tx) return;
    setSettling(true);
    try {
      await settleTransaction(tx.id);
    } finally {
      setSettling(false);
    }
  }

  if (!tx) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-16 text-center">
        <h1 className="font-heading text-2xl font-extrabold text-[#24211e]">
          Wallet transaction not found
        </h1>
        <Link href="/cart" className="mt-4 inline-block">
          <Button>Return to Cart</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <div className="rounded-3xl border border-[#bd6f4d]/50 bg-white p-8 shadow-[0_20px_50px_rgba(11,37,89,0.08)]">
        <div className="flex items-center justify-between border-b border-[#e8e1d9] pb-5">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#302b27] text-[#f4efe8]">
              <Wallet className="h-5 w-5" />
            </span>
            <div>
              <p className="font-mono text-xs font-bold text-[#756d65]">
                {tx.reference}
              </p>
              <h1 className="font-heading text-xl font-extrabold text-[#24211e]">
                Oyin Wallet Checkout
              </h1>
            </div>
          </div>

          <Badge tone={tx.status === "settled" ? "success" : "gold"}>
            {tx.status.toUpperCase()}
          </Badge>
        </div>

        <div className="my-6 space-y-3 rounded-2xl bg-[#f7f3ee] p-5 text-sm">
          <div className="flex justify-between">
            <span className="text-[#756d65]">Description</span>
            <span className="font-semibold text-[#24211e]">
              {tx.description}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#756d65]">Payment Method</span>
            <span className="font-semibold text-[#302b27]">{tx.method}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#756d65]">Timestamp</span>
            <span className="font-mono text-xs">
              {formatShortDate(tx.createdAt)}
            </span>
          </div>
          {linkedOrder && (
            <div className="flex justify-between">
              <span className="text-[#756d65]">Order Number</span>
              <span className="font-mono font-bold text-[#302b27]">
                {linkedOrder.orderNumber}
              </span>
            </div>
          )}
          <div className="flex justify-between border-t border-[#e8e1d9] pt-3 text-base">
            <span className="font-heading font-bold">Amount</span>
            <span className="font-mono font-extrabold text-[#302b27]">
              {formatCurrencyExact(tx.amount)}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-3">
          {tx.status !== "settled" ? (
            <Button
              type="button"
              variant="gold"
              disabled={settling}
              onClick={() => void handleConfirmPayment()}
              className="flex-1"
            >
              {settling ? "Confirming..." : "Confirm & Settle Payment"}
            </Button>
          ) : (
            <div className="flex flex-1 items-center justify-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 py-2.5 text-xs font-bold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              Payment Settled
            </div>
          )}

          <Link href="/shop">
            <Button variant="outline">Back to Store</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function DynamicWalletPage() {
  return (
    <ProtectedRoute>
      <WalletTransactionView />
    </ProtectedRoute>
  );
}
