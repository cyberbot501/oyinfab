"use client";

import Link from "next/link";
import { LogOut, Trash2, Wallet } from "lucide-react";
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
  const { orders, transactions } = useProducts();
  const { savedOutfits, removeStudioOutfit } = useStudio();

  const myOrders = orders.filter(
    (o) => o.customerId === user?.id || o.customerEmail === user?.email
  );
  const myTransactions = transactions.filter((t) => t.userId === user?.id);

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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Oyin Wallet"
          value={formatCurrencyExact(user?.walletBalance ?? 0)}
          icon={<Wallet className="h-4 w-4" />}
          accent="gold"
        />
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

      {/* Saved Studio Outfits */}
      <section className="space-y-4">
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

      {/* Order History & Wallet Links */}
      <section className="space-y-4">
        <h2 className="font-heading text-xl font-extrabold text-[#24211e]">
          Order History
        </h2>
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
              </div>

              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-extrabold text-[#24211e]">
                  {formatCurrencyExact(order.total)}
                </span>
                <Link href={`/wallet/${order.walletTxId}`}>
                  <Button variant="outline" size="xs">
                    Wallet Receipt
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {myTransactions.length > 0 && (
          <p className="font-mono text-[11px] text-[#756d65]">
            Latest transaction: {myTransactions[0]?.reference}
          </p>
        )}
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
