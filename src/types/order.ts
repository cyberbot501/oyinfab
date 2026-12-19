import type { ProductSize } from "@/types/product";
import type { StudioOutfit } from "@/types/studio";

export type OrderStatus =
  | "Pending"
  | "Processing"
  | "Shipped"
  | "Delivered";

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  subtitle: string;
  price: number;
  size: ProductSize;
  colorName: string;
  colorHex: string;
  accentHex: string;
  garmentType: string;
  quantity: number;
  image?: string;
  customOutfit?: StudioOutfit;
}

export interface OrderItem {
  productId: string;
  name: string;
  size: ProductSize;
  colorName: string;
  quantity: number;
  unitPrice: number;
  customOutfit?: StudioOutfit;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  status: OrderStatus;
  walletTxId: string;
  shippingAddress: string;
  createdAt: string;
}
