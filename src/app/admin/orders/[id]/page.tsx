"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { OrderStatusUpdater } from "@/components/admin/OrderStatusUpdater";
import { StudioOrderPreview } from "@/components/admin/StudioOrderPreview";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useProducts } from "@/hooks/useProducts";
import type { OrderStatus } from "@/types";
import { formatCurrencyExact, formatShortDate } from "@/utils/format";

export default function AdminOrderDetailPage() {
  const params = useParams<{ id: string }>();
  const { orders, updateOrderStatus } = useProducts();

  const order = useMemo(
    () => orders.find((o) => o.id === params.id),
    [orders, params.id]
  );

  if (!order) {
    return (
      <div className="rounded-2xl border border-[#e8e1d9] bg-white p-10 text-center">
        <p className="font-heading text-lg font-bold">Order not found</p>
        <Link href="/admin/orders" className="mt-4 inline-block">
          <Button>Back to Orders</Button>
        </Link>
      </div>
    );
  }

  async function handleStatusUpdate(status: OrderStatus, tracking: { trackingNumber: string; trackingUrl: string }) {
    if (!order) return;
    await updateOrderStatus(order.id, status, tracking);
  }

  return (
    <div className="space-y-6">
      <Link
        href="/admin/orders"
        className="inline-flex items-center gap-2 text-xs font-bold text-[#302b27] hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Orders
      </Link>

      <div className="rounded-3xl border border-[#e8e1d9] bg-white p-6 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#e8e1d9] pb-4">
          <div>
            <Badge tone="blue">{order.orderNumber}</Badge>
            <h1 className="mt-2 font-heading text-2xl font-extrabold text-[#24211e]">
              {order.customerName}
            </h1>
            <p className="text-xs text-[#756d65]">
              {order.customerEmail} • {order.shippingAddress}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[#756d65]">
              Placed {formatShortDate(order.createdAt)}
            </p>
          </div>
          <div className="text-right">
            <Badge tone="gold">{order.status}</Badge>
            <p className="mt-2 font-mono text-2xl font-extrabold text-[#302b27]">
              {formatCurrencyExact(order.total)}
            </p>
          </div>
        </div>

        <OrderStatusUpdater
          currentStatus={order.status}
          currentTrackingNumber={order.trackingNumber}
          currentTrackingUrl={order.trackingUrl}
          onUpdate={handleStatusUpdate}
        />

        <div className="space-y-3">
          <h2 className="font-heading text-lg font-extrabold text-[#24211e]">
            Line Items
          </h2>
          {order.items.map((item, idx) => (
            <div key={`${item.productId}-${idx}`} className="space-y-3">
              <div className="flex items-center justify-between rounded-2xl border border-[#e8e1d9] bg-[#f7f3ee] p-4 text-sm">
                <div>
                  <p className="font-bold text-[#24211e]">{item.name}</p>
                  <p className="font-mono text-xs text-[#756d65]">
                    Size {item.size} • {item.colorName} • Qty {item.quantity}
                  </p>
                </div>
                <span className="font-mono font-bold text-[#302b27]">
                  {formatCurrencyExact(item.unitPrice * item.quantity)}
                </span>
              </div>

              {item.customOutfit && (
                <StudioOrderPreview outfit={item.customOutfit} />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
