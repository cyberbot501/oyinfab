-- Replace the old payment-method checkout RPC with a no-payment order request.
-- Run this in Supabase SQL Editor when the API reports PGRST202.

alter table public.orders alter column payment_method drop not null;
alter table public.orders add column if not exists tracking_number text;
alter table public.orders add column if not exists tracking_url text;
alter table public.orders add column if not exists wallet_transaction_id uuid;
alter table public.orders add column if not exists customer_phone text;
alter table public.orders drop constraint if exists orders_status_check;
alter table public.orders add constraint orders_status_check check (status in ('Pending','Processing','Shipped','In Transit','Out for Delivery','Delivered','Completed','Cancelled'));

drop function if exists public.create_pending_order(text, text, text, jsonb);
drop function if exists public.create_pending_order(text, text, jsonb);
drop function if exists public.create_pending_order(text, text, text, text, jsonb);

create or replace function public.create_pending_order(
  p_customer_name text,
  p_customer_email text,
  p_shipping_address text,
  p_items jsonb
) returns jsonb
language plpgsql security definer set search_path = public
as $$
declare
  v_user_id uuid := auth.uid();
  v_order public.orders%rowtype;
  v_product public.products%rowtype;
  v_item jsonb;
  v_qty integer;
  v_subtotal numeric(10,2) := 0;
  v_shipping numeric(10,2);
  v_result_items jsonb := '[]'::jsonb;
begin
  if v_user_id is null then raise exception 'Sign in before placing an order'; end if;
  if length(trim(p_customer_name)) < 2 or length(trim(p_shipping_address)) < 8 then
    raise exception 'Customer name and a complete shipping address are required';
  end if;
  if jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 then
    raise exception 'The cart is empty';
  end if;

  if p_customer_email !~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$' then raise exception 'A valid customer email is required'; end if;

  for v_item in select value from jsonb_array_elements(p_items) loop
    v_qty := (v_item ->> 'quantity')::integer;
    if v_qty < 1 then raise exception 'Invalid quantity'; end if;
    select * into v_product from public.products where id = v_item ->> 'productId';
    if not found then raise exception 'A product in the cart is no longer available'; end if;
    if not v_product.active then raise exception '% is no longer available', v_product.name; end if;
    if v_product.stock < v_qty then raise exception 'Insufficient stock for %', v_product.name; end if;
    if not (v_item ->> 'size' = any(v_product.sizes)) then raise exception 'Invalid size for %', v_product.name; end if;
    v_subtotal := v_subtotal + v_product.price * v_qty;
  end loop;

  v_shipping := case when v_subtotal >= 168000 then 0 else 19600 end;
  insert into public.orders (customer_id, customer_name, customer_email, subtotal, shipping_fee, total, shipping_address)
  values (v_user_id, trim(p_customer_name), lower(trim(p_customer_email)), v_subtotal, v_shipping, v_subtotal + v_shipping, trim(p_shipping_address))
  returning * into v_order;

  for v_item in select value from jsonb_array_elements(p_items) loop
    v_qty := (v_item ->> 'quantity')::integer;
    select * into v_product from public.products where id = v_item ->> 'productId';
    insert into public.order_items (order_id, product_id, name, size, color_name, quantity, unit_price, custom_outfit)
    values (v_order.id, v_product.id, v_product.name, v_item ->> 'size', v_item ->> 'colorName', v_qty, v_product.price, v_item -> 'customOutfit');
    v_result_items := v_result_items || jsonb_build_array(jsonb_build_object(
      'productId', v_product.id,
      'name', v_product.name,
      'size', v_item ->> 'size',
      'colorName', v_item ->> 'colorName',
      'quantity', v_qty,
      'unitPrice', v_product.price,
      'customOutfit', v_item -> 'customOutfit'
    ));
  end loop;

  return jsonb_build_object(
    'order', jsonb_build_object(
      'id', v_order.id,
      'orderNumber', v_order.order_number,
      'customerId', v_user_id,
      'customerName', v_order.customer_name,
      'customerEmail', v_order.customer_email,
      'items', v_result_items,
      'subtotal', v_order.subtotal,
      'shippingFee', v_order.shipping_fee,
      'total', v_order.total,
      'status', v_order.status,
      'shippingAddress', v_order.shipping_address,
      'createdAt', v_order.created_at
    )
  );
end;
$$;

revoke all on function public.create_pending_order(text, text, text, jsonb) from public;
grant execute on function public.create_pending_order(text, text, text, jsonb) to authenticated;
notify pgrst, 'reload schema';
