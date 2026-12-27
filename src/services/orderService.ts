import { INITIAL_ORDERS, INITIAL_WALLET_TRANSACTIONS } from "@/data/orders";
import { createBrowserSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_FEE } from "@/config/money";
import { readStorage, writeStorage } from "@/services/storage";
import type {
  CartItem,
  Order,
  OrderStatus,
  PaymentMethod,
  StudioOutfit,
  WalletTransaction,
} from "@/types";

const ORDERS_KEY = "oyin_fabs_orders_ngn_v2";
const WALLET_KEY = "oyin_fabs_wallet_ngn_v2";

export interface PlaceOrderInput {
  customerId: string;
  customerName: string;
  customerEmail: string;
  shippingAddress: string;
  items: CartItem[];
}

export const orderService = {
  async list(): Promise<Order[]> {
    if (isSupabaseConfigured()) {
      const { data, error } = await createBrowserSupabaseClient().from("orders").select("*, order_items(*)").order("created_at", { ascending: false });
      if (error) throw new Error(`Could not load orders: ${error.message}`);
      return (data ?? []).map((row) => ({
        id: row.id, orderNumber: row.order_number, customerId: row.customer_id ?? "",
        customerName: row.customer_name, customerEmail: row.customer_email, customerPhone: row.customer_phone ?? undefined,
        items: ((row.order_items ?? []) as Array<Record<string, unknown>>).map((item) => ({
          productId: String(item.product_id),
          name: String(item.name),
          size: String(item.size) as Order["items"][number]["size"],
          colorName: String(item.color_name),
          quantity: Number(item.quantity),
          unitPrice: Number(item.unit_price),
          customOutfit: item.custom_outfit == null ? undefined : item.custom_outfit as StudioOutfit,
        })),
        subtotal: Number(row.subtotal), shippingFee: Number(row.shipping_fee), total: Number(row.total),
        status: row.status as OrderStatus, walletTxId: row.wallet_transaction_id ?? "", shippingAddress: row.shipping_address,
        trackingNumber: row.tracking_number ?? undefined, trackingUrl: row.tracking_url ?? undefined, createdAt: row.created_at,
      }));
    }
    return readStorage<Order[]>(ORDERS_KEY, INITIAL_ORDERS);
  },

  async getById(id: string): Promise<Order | undefined> {
    if (isSupabaseConfigured()) {
      const { data, error } = await createBrowserSupabaseClient().from("orders").select("*, order_items(*)").eq("id", id).maybeSingle();
      if (error) throw new Error(`Could not load order: ${error.message}`);
      if (!data) return undefined;
      return (await this.list()).find((order) => order.id === id);
    }
    const orders = await this.list();
    return orders.find((o) => o.id === id);
  },

  async updateStatus(id: string, status: OrderStatus, tracking?: { trackingNumber: string; trackingUrl: string }): Promise<Order> {
    if (isSupabaseConfigured()) {
      const changes: Record<string, unknown> = { status };
      if (tracking) {
        changes.tracking_number = tracking.trackingNumber.trim() || null;
        changes.tracking_url = tracking.trackingUrl.trim() || null;
      }
      const { error } = await createBrowserSupabaseClient().from("orders").update(changes).eq("id", id);
      if (error) throw new Error(`Could not update order: ${error.message}`);
      const order = await this.getById(id);
      if (!order) throw new Error("Order not found");
      return order;
    }
    const orders = await this.list();
    let updated: Order | undefined;
    const next = orders.map((order) => {
      if (order.id === id) {
        updated = { ...order, status, ...(tracking ? { trackingNumber: tracking.trackingNumber.trim() || undefined, trackingUrl: tracking.trackingUrl.trim() || undefined } : {}) };
        return updated;
      }
      return order;
    });
    if (!updated) throw new Error("Order not found");
    writeStorage(ORDERS_KEY, next);
    return updated;
  },

  async createFromCart(
    input: PlaceOrderInput
  ): Promise<Order> {
    if (isSupabaseConfigured()) {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: input.customerName,
          customerEmail: input.customerEmail,
          shippingAddress: input.shippingAddress,
          items: input.items.map((item) => ({ productId: item.productId, size: item.size, colorName: item.colorName, quantity: item.quantity, customOutfit: item.customOutfit ?? null })),
        }),
      });
      const result = await response.json() as { error?: string; order: Record<string, unknown> };
      if (!response.ok) throw new Error(`Could not place order: ${result.error ?? response.statusText}`);
      const rawOrder = result.order;
      const order: Order = {
        id: String(rawOrder.id), orderNumber: String(rawOrder.orderNumber), customerId: String(rawOrder.customerId),
        customerName: String(rawOrder.customerName), customerEmail: String(rawOrder.customerEmail), customerPhone: typeof rawOrder.customerPhone === "string" ? rawOrder.customerPhone : undefined,
        items: ((rawOrder.items ?? []) as Array<Record<string, unknown>>).map((item) => ({
          productId: String(item.productId),
          name: String(item.name),
          size: String(item.size) as Order["items"][number]["size"],
          colorName: String(item.colorName),
          quantity: Number(item.quantity),
          unitPrice: Number(item.unitPrice),
          customOutfit: item.customOutfit == null ? undefined : item.customOutfit as StudioOutfit,
        })),
        subtotal: Number(rawOrder.subtotal), shippingFee: Number(rawOrder.shippingFee), total: Number(rawOrder.total),
        status: rawOrder.status as OrderStatus, walletTxId: typeof rawOrder.walletTxId === "string" ? rawOrder.walletTxId : undefined, shippingAddress: String(rawOrder.shippingAddress), createdAt: String(rawOrder.createdAt),
      };
      return order;
    }
    const orders = await this.list();

    const subtotal = input.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : STANDARD_SHIPPING_FEE;
    const total = subtotal + shippingFee;

    const suffix = Date.now().toString().slice(-4);
    const orderId = `ord-${suffix}`;

    const order: Order = {
      id: orderId,
      orderNumber: `OYN-2026-${suffix}`,
      customerId: input.customerId,
      customerName: input.customerName,
      customerEmail: input.customerEmail,
      items: input.items.map((item) => ({
        productId: item.productId,
        name: item.name,
        size: item.size,
        colorName: item.colorName,
        quantity: item.quantity,
        unitPrice: item.price,
        customOutfit: item.customOutfit,
      })),
      subtotal,
      shippingFee,
      total,
      status: "Pending",
      shippingAddress: input.shippingAddress,
      createdAt: new Date().toISOString(),
    };

    writeStorage(ORDERS_KEY, [order, ...orders]);
    return order;
  },
};

export const walletService = {
  async list(): Promise<WalletTransaction[]> {
    if (isSupabaseConfigured()) {
      const { data, error } = await createBrowserSupabaseClient().from("wallet_transactions").select("*").order("created_at", { ascending: false });
      if (error) throw new Error(`Could not load transactions: ${error.message}`);
      return (data ?? []).map((row) => ({ id: row.id, reference: row.reference, orderId: row.order_id ?? undefined, userId: row.user_id ?? "", amount: Number(row.amount), currency: "NGN", method: row.method as PaymentMethod, status: row.status as WalletTransaction["status"], description: row.description, createdAt: row.created_at }));
    }
    return readStorage<WalletTransaction[]>(
      WALLET_KEY,
      INITIAL_WALLET_TRANSACTIONS
    );
  },

  async getById(id: string): Promise<WalletTransaction | undefined> {
    if (isSupabaseConfigured()) return (await this.list()).find((tx) => tx.id === id);
    const items = await this.list();
    return items.find((tx) => tx.id === id);
  },

  async settle(id: string): Promise<WalletTransaction> {
    if (isSupabaseConfigured()) {
      const { error } = await createBrowserSupabaseClient().from("wallet_transactions").update({ status: "settled" }).eq("id", id);
      if (error) throw new Error(`Could not settle transaction: ${error.message}`);
      const transaction = await this.getById(id);
      if (!transaction) throw new Error("Transaction not found");
      return transaction;
    }
    const items = await this.list();
    let updated: WalletTransaction | undefined;
    const next = items.map((tx) => {
      if (tx.id === id) {
        updated = { ...tx, status: "settled" };
        return updated;
      }
      return tx;
    });
    if (!updated) throw new Error("Transaction not found");
    writeStorage(WALLET_KEY, next);
    return updated;
  },
};
