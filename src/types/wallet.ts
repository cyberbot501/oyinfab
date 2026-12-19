export type WalletTransactionStatus = "pending" | "authorized" | "settled" | "failed";

export type PaymentMethod = "Oyin Wallet" | "Card Express" | "Bank Transfer";

export interface WalletTransaction {
  id: string;
  reference: string;
  orderId?: string;
  userId: string;
  amount: number;
  currency: "USD";
  method: PaymentMethod;
  status: WalletTransactionStatus;
  description: string;
  createdAt: string;
}
