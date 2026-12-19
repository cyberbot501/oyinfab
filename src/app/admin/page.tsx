"use client";

import Link from "next/link";
import { AlertTriangle, DollarSign, Package, ShoppingCart } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { DataTable, type DataColumn } from "@/components/ui/DataTable";
import { StatCard } from "@/components/ui/StatCard";
import { useProducts } from "@/hooks/useProducts";
import type { Order } from "@/types";
import { formatCurrencyExact, formatShortDate } from "@/utils/format";

export default function AdminOverviewPage() {
  const { products, orders } = useProducts();

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const lowStock = products.filter((p) => p.stock <= 15);

  const orderColumns: DataColumn<Order>[] = [
    {
      key: "orderNumber",
      header: "Order",
      render: (row) => (
        <Link
          href={`/admin/orders/${row.id}`}
          className="font-mono text-xs font-bold text-[#302b27] hover:underline"
        >
          {row.orderNumber}
        </Link>
      ),
    },
    {
      key: "customer",
      header: "Customer",
      render: (row) => <span className="font-semibold">{row.customerName}</span>,
    },
    {
      key: "date",
      header: "Date",
      render: (row) => (
        <span className="font-mono text-xs text-[#756d65]">
          {formatShortDate(row.createdAt)}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (row) => (
        <Badge tone={row.status === "Delivered" ? "success" : "gold"}>
          {row.status}
        </Badge>
      ),
    },
    {
      key: "total",
      header: "Total",
      align: "right",
      render: (row) => (
        <span className="font-mono font-bold">
          {formatCurrencyExact(row.total)}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-[#24211e]">
          Admin Overview
        </h1>
        <p className="text-sm text-[#756d65]">
          Real-time revenue, recent orders, and low-stock alerts for Oyinfab.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Revenue"
          value={formatCurrencyExact(totalRevenue)}
          icon={<DollarSign className="h-4 w-4" />}
          accent="gold"
        />
        <StatCard
          label="Active Products"
          value={String(products.length)}
          icon={<Package className="h-4 w-4" />}
          accent="blue"
        />
        <StatCard
          label="Total Orders"
          value={String(orders.length)}
          icon={<ShoppingCart className="h-4 w-4" />}
          accent="dark"
        />
        <StatCard
          label="Low Stock Alerts"
          value={String(lowStock.length)}
          hint="Items with <= 15 units"
          icon={<AlertTriangle className="h-4 w-4" />}
          accent="gold"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="space-y-3 xl:col-span-8">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-lg font-extrabold text-[#24211e]">
              Recent Orders
            </h2>
            <Link
              href="/admin/orders"
              className="text-xs font-bold text-[#302b27] hover:underline"
            >
              View All
            </Link>
          </div>
          <DataTable
            data={orders.slice(0, 5)}
            columns={orderColumns}
            rowKey={(o) => o.id}
          />
        </div>

        <div className="space-y-3 xl:col-span-4">
          <h2 className="font-heading text-lg font-extrabold text-[#24211e]">
            Low Stock Watchlist
          </h2>
          <div className="space-y-2.5 rounded-2xl border border-[#e8e1d9] bg-white p-4">
            {lowStock.map((item) => (
              <Link
                key={item.id}
                href={`/admin/products/${item.id}`}
                className="flex items-center justify-between rounded-xl border border-[#eee8e1] bg-[#f7f3ee] px-3 py-2.5 hover:border-[#bd6f4d]"
              >
                <div>
                  <p className="text-xs font-bold text-[#24211e]">
                    {item.name}
                  </p>
                  <p className="font-mono text-[10px] text-[#756d65]">
                    {item.sku}
                  </p>
                </div>
                <Badge tone="warn">{item.stock} left</Badge>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
