import nodemailer from "nodemailer";
import { formatCurrencyExact } from "@/utils/format";

type OrderNotice = {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  shippingAddress: string;
  subtotal: number;
  shippingFee: number;
  total: number;
  items: Array<{ name: string; size?: string; colorName?: string; quantity: number; unitPrice?: number }>;
};

function getItemsText(order: OrderNotice) {
  return order.items.map((item) => `• ${item.name} — ${item.colorName ?? ""} / ${item.size ?? ""} × ${item.quantity} (${formatCurrencyExact((item.unitPrice ?? 0) * item.quantity)})`).join("\n");
}

function getNoticeText(order: OrderNotice) {
  return [
    `New order ${order.orderNumber}`,
    `Customer: ${order.customerName} (${order.customerEmail})`,
    "",
    "Items:",
    getItemsText(order),
    "",
    `Subtotal: ${formatCurrencyExact(order.subtotal)}`,
    `Delivery: ${order.shippingFee === 0 ? "FREE" : formatCurrencyExact(order.shippingFee)}`,
    `Total: ${formatCurrencyExact(order.total)}`,
    `Delivery address: ${order.shippingAddress}`,
    `Order ID: ${order.id}`,
  ].join("\n");
}

async function sendEmailTo(order: OrderNotice, to: string) {
  const from = process.env.ORDERS_EMAIL_FROM;
  const resendKey = process.env.RESEND_API_KEY;
  const text = getNoticeText(order);
  let resendError: Error | undefined;

  if (resendKey && from) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from, to: [to], subject: `New Oyinfab order ${order.orderNumber}`, text }),
      });
      if (!response.ok) throw new Error(`Resend returned ${response.status}`);
      return "sent_resend" as const;
    } catch (error) {
      resendError = error instanceof Error ? error : new Error("Resend send failed");
    }
  }

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (host && user && pass && from) {
    const transporter = nodemailer.createTransport({ host, port, secure: process.env.SMTP_SECURE === "true", auth: { user, pass } });
    await transporter.sendMail({ from, to, subject: `New Oyinfab order ${order.orderNumber}`, text });
    return "sent_smtp" as const;
  }
  if (resendError) throw resendError;
  return "not_configured" as const;
}

export async function sendOrderNotifications(order: OrderNotice) {
  const adminEmail = sendEmailTo(order, process.env.ADMIN_ORDER_EMAIL ?? "admin@oyinfabs.com");
  const customerEmail = sendEmailTo(order, order.customerEmail);
  const [adminEmailResult, customerEmailResult] = await Promise.allSettled([adminEmail, customerEmail]);
  return {
    adminEmail: adminEmailResult.status === "fulfilled" ? adminEmailResult.value : "failed",
    customerEmail: customerEmailResult.status === "fulfilled" ? customerEmailResult.value : "failed",
  };
}
