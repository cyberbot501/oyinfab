import type { Order, StudioOutfit, StudioSelectionItem, WalletTransaction } from "@/types";
import { convertLegacyUsdToNgn } from "@/config/money";

const LEGACY_ORDERS: Order[] = [
  {
    id: "ord-1001",
    orderNumber: "OYN-2026-1001",
    customerId: "usr-cust-01",
    customerName: "Antonio Mercer",
    customerEmail: "customer@oyinfabs.com",
    items: [
      {
        productId: "polar-fleece",
        name: "Polar Fleece",
        size: "L",
        colorName: "Porcelain White",
        quantity: 1,
        unitPrice: 48,
      },
      {
        productId: "the-deep-mariner",
        name: "The Deep Mariner",
        size: "M",
        colorName: "Samurai Blue",
        quantity: 1,
        unitPrice: 32,
      },
    ],
    subtotal: 80,
    shippingFee: 0,
    total: 80,
    status: "Processing",
    walletTxId: "wtx-9001",
    shippingAddress: "418 Mercer St, Suite 4B, New York, NY 10013",
    createdAt: "2026-12-10T14:20:00Z",
  },
  {
    id: "ord-1002",
    orderNumber: "OYN-2026-1002",
    customerId: "usr-cust-02",
    customerName: "Sora Takahashi",
    customerEmail: "sora@studio.jp",
    items: [
      {
        productId: "studio-custom-01",
        name: "Custom Look: Samurai Cobalt Kit",
        size: "M",
        colorName: "Samurai Blue / Gold",
        quantity: 1,
        unitPrice: 248,
        customOutfit: {
          id: "st-100",
          name: "Samurai Cobalt Kit",
          cap: {
            optionId: "cap-apex",
            name: "Apex Structured Cap",
            colorHex: "#302b27",
            colorName: "Samurai Blue",
            fabric: "Japanese Twill",
            price: 38,
          },
          outerwear: {
            optionId: "out-haori",
            name: "Kintsugi Cropped Haori",
            colorHex: "#ffffff",
            colorName: "Porcelain White",
            fabric: "3L Ripstop",
            price: 112,
          },
          top: {
            optionId: "top-boxy",
            name: "Supima Heavy Tee",
            colorHex: "#24211e",
            colorName: "Obsidian Black",
            fabric: "Mercerized Cotton",
            price: 40,
          },
          bottom: {
            optionId: "bot-pleated",
            name: "Pleated Samurai Trouser",
            colorHex: "#302b27",
            colorName: "Samurai Blue",
            fabric: "Japanese Twill",
            price: 58,
          },
          totalPrice: 248,
          createdAt: "2026-12-11T09:15:00Z",
          notes: "Gold bar-tack stitching on trouser cuffs.",
        },
      },
    ],
    subtotal: 248,
    shippingFee: 0,
    total: 248,
    status: "Pending",
    walletTxId: "wtx-9002",
    shippingAddress: "2-14-8 Minami-Aoyama, Minato-ku, Tokyo",
    createdAt: "2026-12-11T09:30:00Z",
  },
  {
    id: "ord-1003",
    orderNumber: "OYN-2026-1003",
    customerId: "usr-cust-01",
    customerName: "Antonio Mercer",
    customerEmail: "customer@oyinfabs.com",
    items: [
      {
        productId: "kintsugi-overshirt",
        name: "Kintsugi Overshirt",
        size: "M",
        colorName: "Porcelain White",
        quantity: 2,
        unitPrice: 88,
      },
    ],
    subtotal: 176,
    shippingFee: 0,
    total: 176,
    status: "Delivered",
    walletTxId: "wtx-9003",
    shippingAddress: "418 Mercer St, Suite 4B, New York, NY 10013",
    createdAt: "2026-11-28T17:45:00Z",
  },
];

function convertOutfit(outfit?: StudioOutfit): StudioOutfit | undefined {
  if (!outfit) return undefined;
  const convertItem = (item: StudioSelectionItem) => ({
    ...item,
    price: convertLegacyUsdToNgn(item.price),
  });
  return {
    ...outfit,
    cap: outfit.cap ? convertItem(outfit.cap) : null,
    outerwear: outfit.outerwear ? convertItem(outfit.outerwear) : null,
    top: convertItem(outfit.top),
    bottom: convertItem(outfit.bottom),
    shoes: outfit.shoes ? convertItem(outfit.shoes) : undefined,
    totalPrice: convertLegacyUsdToNgn(outfit.totalPrice),
  };
}

export const INITIAL_ORDERS: Order[] = LEGACY_ORDERS.map((order) => ({
  ...order,
  items: order.items.map((item) => ({ ...item, unitPrice: convertLegacyUsdToNgn(item.unitPrice), customOutfit: convertOutfit(item.customOutfit) })),
  subtotal: convertLegacyUsdToNgn(order.subtotal),
  shippingFee: convertLegacyUsdToNgn(order.shippingFee),
  total: convertLegacyUsdToNgn(order.total),
}));

const LEGACY_WALLET_TRANSACTIONS: WalletTransaction[] = [
  {
    id: "wtx-9001",
    reference: "OYN-PAY-9001",
    orderId: "ord-1001",
    userId: "usr-cust-01",
    amount: 80,
    currency: "NGN",
    method: "Oyin Wallet",
    status: "settled",
    description: "Order OYN-2026-1001 • Polar Fleece + Deep Mariner",
    createdAt: "2026-12-10T14:20:00Z",
  },
  {
    id: "wtx-9002",
    reference: "OYN-PAY-9002",
    orderId: "ord-1002",
    userId: "usr-cust-02",
    amount: 248,
    currency: "NGN",
    method: "Card Express",
    status: "authorized",
    description: "Custom Mannequin Studio Outfit • Samurai Cobalt Kit",
    createdAt: "2026-12-11T09:30:00Z",
  },
  {
    id: "wtx-9003",
    reference: "OYN-PAY-9003",
    orderId: "ord-1003",
    userId: "usr-cust-01",
    amount: 176,
    currency: "NGN",
    method: "Oyin Wallet",
    status: "settled",
    description: "Order OYN-2026-1003 • Kintsugi Overshirt x2",
    createdAt: "2026-11-28T17:45:00Z",
  },
];

export const INITIAL_WALLET_TRANSACTIONS: WalletTransaction[] = LEGACY_WALLET_TRANSACTIONS.map((transaction) => ({
  ...transaction,
  amount: convertLegacyUsdToNgn(transaction.amount),
  currency: "NGN",
}));
