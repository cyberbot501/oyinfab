import { z } from "zod";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { sendOrderNotifications } from "@/lib/notifications/order-notifications";

const createOrderSchema = z.object({
  customerName: z.string().trim().min(2).max(120),
  customerEmail: z.string().email().max(254),
  shippingAddress: z.string().trim().min(8).max(500),
  items: z.array(z.object({
    productId: z.string().min(1).max(120),
    size: z.string().min(1).max(8),
    colorName: z.string().min(1).max(80),
    quantity: z.number().int().min(1).max(20),
    customOutfit: z.unknown().nullable().optional(),
  })).min(1).max(40),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  const parsed = createOrderSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0]?.message ?? "Invalid order." }, { status: 400 });
  }

  try {
    const supabase = await createServerSupabaseClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) return Response.json({ error: "Sign in before placing an order." }, { status: 401 });

    const { data, error } = await supabase.rpc("create_pending_order", {
      p_customer_name: parsed.data.customerName,
      p_customer_email: parsed.data.customerEmail,
      p_shipping_address: parsed.data.shippingAddress,
      p_items: parsed.data.items,
    });
    if (error?.code === "PGRST202") {
      return Response.json({ error: "Supabase still has the old checkout function. Run src/lib/supabase/migrations/002_order_requests.sql in Supabase SQL Editor, then try again." }, { status: 503 });
    }
    if (error) return Response.json({ error: error.message }, { status: 400 });
    const order = (data as { order?: Parameters<typeof sendOrderNotifications>[0] } | null)?.order;
    const notifications = order
      ? await sendOrderNotifications(order)
      : { adminEmail: "failed", customerEmail: "failed" };
    return Response.json({ ...(data as Record<string, unknown>), notifications }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Order service is unavailable.";
    const status = message.includes("not configured") ? 503 : 500;
    return Response.json({ error: message }, { status });
  }
}
