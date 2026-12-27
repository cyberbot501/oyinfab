"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LogOut, Trash2 } from "lucide-react";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { StatCard } from "@/components/ui/StatCard";
import { useAuth } from "@/hooks/useAuth";
import { useProducts } from "@/hooks/useProducts";
import { useStudio } from "@/hooks/useStudio";
import { formatCurrencyExact, formatShortDate } from "@/utils/format";

function AccountContent() {
  const { user, logout } = useAuth();
  const { orders, refreshOrders } = useProducts();
  const { savedOutfits, removeStudioOutfit } = useStudio();
  const [placedOrderNumber, setPlacedOrderNumber] = useState("");

  useEffect(() => {
    const orderNumber = new URLSearchParams(window.location.search).get("order");
    if (orderNumber) setPlacedOrderNumber(orderNumber);
  }, []);

  useEffect(() => {
    const refresh = () => { void refreshOrders().catch(() => undefined); };
    const interval = window.setInterval(refresh, 20000);
    window.addEventListener("focus", refresh);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("focus", refresh);
    };
  }, [refreshOrders]);

  const myOrders = orders.filter(
    (o) => o.customerId === user?.id || o.customerEmail === user?.email
  );
  return (
    <div className="mx-auto max-w-7xl space-y-10 px-6 py-10 lg:px-10">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#dce4f2] bg-[#f7f3ee] p-6">
        <div>
          <Badge tone="gold">{user?.role.toUpperCase()} ACCOUNT</Badge>
          <h1 className="mt-2 font-heading text-3xl font-extrabold text-[#24211e]">
            {user?.name}
          </h1>
          <p className="text-sm text-[#756d65]">{user?.email}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          {user?.role === "admin" && (
            <Link href="/admin">
              <Button variant="gold" size="sm">
                Open Admin Console
              </Button>
            </Link>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={() => void logout()}
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <StatCard
          label="Orders Placed"
          value={String(myOrders.length)}
          hint="Includes standard & studio orders"
          accent="blue"
        />
        <StatCard
          label="Saved Looks"
          value={String(savedOutfits.length)}
          hint="Custom Mannequin Studio sets"
          accent="dark"
        />
      </div>

      {placedOrderNumber && (
        <div role="status" className="rounded-2xl border border-[#9ab9a2] bg-[#edf5ee] p-5">
          <p className="font-heading text-lg font-bold text-[#294333]">Your order has been placed</p>
          <p className="mt-1 text-sm text-[#425d49]">Order {placedOrderNumber} is saved and pending review. You can follow its status and see every item in your order history below.</p>
        </div>
      )}

      {/* Saved Studio Outfits */}
      <section id="order-history" className="scroll-mt-24 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-xl font-extrabold text-[#24211e]">
            Saved Mannequin Studio Outfits
          </h2>
          <Link href="/studio">
            <Button size="xs">Design New Look</Button>
          </Link>
        </div>

        {savedOutfits.length === 0 ? (
          <div className="rounded-2xl border border-[#e8e1d9] bg-white p-8 text-center text-sm text-[#756d65]">
            No saved studio looks yet. Visit the Mannequin Studio to craft one.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {savedOutfits.map((outfit) => (
              <div
                key={outfit.id}
                className="flex items-center justify-between rounded-2xl border border-[#dce4f2] bg-white p-4"
              >
                <div>
                  <p className="font-heading text-base font-bold text-[#24211e]">
                    {outfit.name}
                  </p>
                  <p className="text-xs text-[#756d65]">
                    {outfit.top.name} + {outfit.bottom.name}{outfit.shoes ? ` + ${outfit.shoes.name}` : ""}
                  </p>
                  <p className="mt-1 font-mono text-xs font-bold text-[#302b27]">
                    {formatCurrencyExact(outfit.totalPrice)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void removeStudioOutfit(outfit.id)}
                  aria-label="Delete saved outfit"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#756d65] hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Order History and Delivery Tracking */}
      <section className="space-y-4">
        <h2 className="font-heading text-xl font-extrabold text-[#24211e]">
          Order History
        </h2>
        {myOrders.length === 0 && (
          <div className="rounded-2xl border border-[#e8e1d9] bg-white p-6 text-sm text-[#756d65]">Your orders will appear here after checkout.</div>
        )}
        <div className="space-y-3">
          {myOrders.map((order) => (
            <div
              key={order.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#e8e1d9] bg-white p-4"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#302b27]">
                    {order.orderNumber}
                  </span>
                  <Badge tone="blue">{order.status}</Badge>
                </div>
                <p className="mt-1 text-xs text-[#756d65]">
                  {formatShortDate(order.createdAt)} • {order.items.length} item(s)
                </p>
                <p className="mt-2 max-w-xl text-xs text-[#514941]">
                  {order.items.map((item) => `${item.name} · ${item.colorName} · ${item.size} · Qty ${item.quantity}`).join("; ")}
                </p>
                {order.trackingNumber && <p className="mt-1 font-mono text-[11px] text-[#514941]">Tracking: {order.trackingNumber}</p>}
              </div>

              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-extrabold text-[#24211e]">
                  {formatCurrencyExact(order.total)}
                </span>
                {order.walletTxId && <Link href={`/wallet/${order.walletTxId}`}>
                  <Button variant="outline" size="xs">
                    Wallet Receipt
                  </Button>
                </Link>}
                {order.trackingUrl && <a href={order.trackingUrl} target="_blank" rel="noreferrer" className="inline-flex h-7 items-center rounded-full border border-[#e2d9d0] bg-white px-3 text-[11px] font-semibold text-[#302b27] hover:border-[#bd6f4d]">Track package</a>}
              </div>
            </div>
          ))}
        </div>

      </section>
    </div>
  );
}

export default function AccountPage() {
  return (
    <ProtectedRoute>
      <AccountContent />
    </ProtectedRoute>
  );
}
