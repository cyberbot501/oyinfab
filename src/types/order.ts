import type { ProductSize } from "@/types/product";
import type { StudioOutfit } from "@/types/studio";

export type OrderStatus =
  | "Pending"
  | "Processing"
  | "Shipped"
  | "In Transit"
  | "Out for Delivery"
  | "Delivered"
  | "Completed"
  | "Cancelled";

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
  customerPhone?: string;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  status: OrderStatus;
  walletTxId?: string;
  shippingAddress: string;
  trackingNumber?: string;
  trackingUrl?: string;
  createdAt: string;
}
