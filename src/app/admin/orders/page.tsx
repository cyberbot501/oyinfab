"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DataTable, type DataColumn } from "@/components/ui/DataTable";
import { useProducts } from "@/hooks/useProducts";
import type { Order } from "@/types";
import { formatCurrencyExact, formatShortDate } from "@/utils/format";

export default function AdminOrdersPage() {
  const { orders } = useProducts();

  const columns: DataColumn<Order>[] = [
    {
      key: "orderNumber",
      header: "Order #",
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
      render: (row) => (
        <div>
          <p className="font-semibold">{row.customerName}</p>
          <p className="text-[11px] text-[#756d65]">{row.customerEmail}</p>
        </div>
      ),
    },
    {
      key: "studio",
      header: "Type",
      render: (row) => {
        const hasStudio = row.items.some((i) => Boolean(i.customOutfit));
        return hasStudio ? (
          <Badge tone="gold">Studio Custom</Badge>
        ) : (
          <Badge tone="outline">Standard</Badge>
        );
      },
    },
    {
      key: "status",
      header: "Status",
      render: (row) => (
        <Badge tone={row.status === "Cancelled" ? "danger" : row.status === "Delivered" || row.status === "Completed" ? "success" : "blue"}>
          {row.status}
        </Badge>
      ),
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
      key: "total",
      header: "Total",
      align: "right",
      render: (row) => (
        <span className="font-mono font-bold">
          {formatCurrencyExact(row.total)}
        </span>
      ),
    },
    {
      key: "action",
      header: "Manage",
      align: "right",
      render: (row) => (
        <Link href={`/admin/orders/${row.id}`}>
          <Button variant="outline" size="xs">
            Inspect
          </Button>
        </Link>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-[#24211e]">
          Orders & Custom Studio Requests
        </h1>
        <p className="text-sm text-[#756d65]">
          Review order fulfillment stages and inspect bespoke mannequin kits.
        </p>
      </div>

      <DataTable data={orders} columns={columns} rowKey={(o) => o.id} />
    </div>
  );
}
