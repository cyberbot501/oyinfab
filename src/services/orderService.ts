import { INITIAL_ORDERS, INITIAL_WALLET_TRANSACTIONS } from "@/data/orders";
import { readStorage, writeStorage } from "@/services/storage";
import type {
  CartItem,
  Order,
  OrderStatus,
  PaymentMethod,
  WalletTransaction,
} from "@/types";

const ORDERS_KEY = "oyin_fabs_orders_v1";
const WALLET_KEY = "oyin_fabs_wallet_v1";

export interface PlaceOrderInput {
  customerId: string;
  customerName: string;
  customerEmail: string;
  shippingAddress: string;
  paymentMethod: PaymentMethod;
  items: CartItem[];
}

export const orderService = {
  async list(): Promise<Order[]> {
    return readStorage<Order[]>(ORDERS_KEY, INITIAL_ORDERS);
  },

  async getById(id: string): Promise<Order | undefined> {
    const orders = await this.list();
    return orders.find((o) => o.id === id);
  },

  async updateStatus(id: string, status: OrderStatus): Promise<Order> {
    const orders = await this.list();
    let updated: Order | undefined;
    const next = orders.map((order) => {
      if (order.id === id) {
        updated = { ...order, status };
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
  ): Promise<{ order: Order; transaction: WalletTransaction }> {
    const orders = await this.list();
    const transactions = readStorage<WalletTransaction[]>(
      WALLET_KEY,
      INITIAL_WALLET_TRANSACTIONS
    );

    const subtotal = input.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const shippingFee = subtotal >= 120 || subtotal === 0 ? 0 : 14;
    const total = subtotal + shippingFee;

    const suffix = Date.now().toString().slice(-4);
    const orderId = `ord-${suffix}`;
    const txId = `wtx-${suffix}`;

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
      walletTxId: txId,
      shippingAddress: input.shippingAddress,
      createdAt: new Date().toISOString(),
    };

    const transaction: WalletTransaction = {
      id: txId,
      reference: `OYN-PAY-${suffix}`,
      orderId,
      userId: input.customerId,
      amount: total,
      currency: "USD",
      method: input.paymentMethod,
      status: "authorized",
      description: `Order ${order.orderNumber} • ${input.items.length} item(s)`,
      createdAt: new Date().toISOString(),
    };

    writeStorage(ORDERS_KEY, [order, ...orders]);
    writeStorage(WALLET_KEY, [transaction, ...transactions]);

    return { order, transaction };
  },
};

export const walletService = {
  async list(): Promise<WalletTransaction[]> {
    return readStorage<WalletTransaction[]>(
      WALLET_KEY,
      INITIAL_WALLET_TRANSACTIONS
    );
  },

  async getById(id: string): Promise<WalletTransaction | undefined> {
    const items = await this.list();
    return items.find((tx) => tx.id === id);
  },

  async settle(id: string): Promise<WalletTransaction> {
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
