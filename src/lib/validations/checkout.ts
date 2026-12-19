import { z } from "zod";

export const checkoutSchema = z.object({
  customerName: z.string().min(2, "Recipient name is required"),
  customerEmail: z.string().email("Valid email required"),
  shippingAddress: z.string().min(8, "Enter a complete shipping address"),
  paymentMethod: z.enum(["Oyin Wallet", "Card Express", "Bank Transfer"]),
});

export type CheckoutSchemaValues = z.infer<typeof checkoutSchema>;
