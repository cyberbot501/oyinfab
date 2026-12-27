-- Oyinfab Supabase setup. Run in the Supabase SQL editor on a new project.
create extension if not exists pgcrypto;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('product-images', 'product-images', true, 8388608, array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  email text not null unique,
  role text not null default 'customer' check (role in ('customer', 'admin')),
  wallet_balance numeric(12,2) not null default 0 check (wallet_balance >= 0),
  wallet_currency text not null default 'NGN' check (wallet_currency = 'NGN'),
  created_at timestamptz not null default now()
);
alter table public.profiles add column if not exists wallet_balance numeric(12,2) not null default 0;
alter table public.profiles add column if not exists wallet_currency text;
update public.profiles set wallet_balance = round(wallet_balance * 1400), wallet_currency = 'NGN' where wallet_currency is null or wallet_currency = 'USD';
alter table public.profiles alter column wallet_currency set default 'NGN';
alter table public.profiles alter column wallet_currency set not null;

create table if not exists public.categories (
  id text primary key,
  name text not null,
  slug text not null unique,
  icon text not null,
  description text not null default '',
  featured_title text not null default '',
  featured_subtitle text not null default '',
  featured_palette jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.collections (
  id text primary key,
  slug text not null unique,
  title text not null,
  season text not null default '',
  description text not null default '',
  accent_hex text not null default '#bd6f4d',
  display_order integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

insert into public.collections (id, slug, title, season, description, accent_hex, display_order, active)
values
  ('col-01', 'winter-gold', 'Winter Gold Drop', 'AW 2026 // DROP 01', '540GSM thermal fleece, brushed gold hardware, and crisp porcelain white layering pieces.', '#bd6f4d', 1, true),
  ('col-02', 'cobalt-motion', 'Cobalt Motion', 'CAPSULE 02 // PERFORMANCE', 'Deep Samurai Blue silhouettes crafted for high-mobility city living and clean graphic contrast.', '#514840', 2, true),
  ('col-03', 'porcelain-atelier', 'Porcelain Atelier', 'CORE ARCHIVE', 'Minimalist crisp white shirts, Supima tees, and draped tailoring trimmed in obsidian & gold.', '#302b27', 3, true),
  ('col-04', 'corporate-wear', 'Corporate Wear', 'THE WORKDAY EDIT', 'Polished shirts and considered tailoring for office days, client meetings, and everything after.', '#756d65', 4, true)
on conflict (id) do update set slug = excluded.slug, title = excluded.title, season = excluded.season,
  description = excluded.description, accent_hex = excluded.accent_hex, display_order = excluded.display_order,
  active = excluded.active, updated_at = now();

create table if not exists public.products (
  id text primary key,
  sku text not null unique,
  name text not null,
  subtitle text not null default '',
  description text not null default '',
  image text,
  category_id text not null references public.categories(id) on update cascade on delete restrict,
  price numeric(10,2) not null check (price > 0),
  original_price numeric(10,2) check (original_price is null or original_price >= price),
  currency text not null default 'NGN' check (currency = 'NGN'),
  badge text,
  garment_type text not null check (garment_type in ('hoodie','shirt','tshirt','cap','dress','jacket','cargo','shoe')),
  sizes text[] not null default '{}',
  colors jsonb not null default '[]'::jsonb,
  stock integer not null default 0 check (stock >= 0),
  featured boolean not null default false,
  active boolean not null default true,
  collection_slug text,
  created_at timestamptz not null default now()
);
alter table public.products add column if not exists active boolean not null default true;

create table if not exists public.studio_outfits (
  id text primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  spec jsonb not null,
  total_price numeric(10,2) not null check (total_price >= 0),
  currency text not null default 'NGN' check (currency = 'NGN'),
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique default ('OYN-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 10))),
  customer_id uuid references public.profiles(id) on delete set null,
  customer_name text not null,
  customer_email text not null,
  customer_phone text,
  subtotal numeric(10,2) not null check (subtotal >= 0),
  shipping_fee numeric(10,2) not null default 0 check (shipping_fee >= 0),
  total numeric(10,2) not null check (total = subtotal + shipping_fee),
  currency text not null default 'NGN' check (currency = 'NGN'),
  status text not null default 'Pending' check (status in ('Pending','Processing','Shipped','In Transit','Out for Delivery','Delivered','Completed','Cancelled')),
  shipping_address text not null,
  tracking_number text,
  tracking_url text,
  wallet_transaction_id uuid,
  payment_method text,
  payment_status text not null default 'pending' check (payment_status in ('pending','authorized','paid','failed','refunded')),
  created_at timestamptz not null default now()
);
alter table public.orders add column if not exists tracking_number text;
alter table public.orders add column if not exists tracking_url text;
alter table public.orders add column if not exists wallet_transaction_id uuid;
alter table public.orders add column if not exists customer_phone text;
alter table public.orders alter column payment_method drop not null;
alter table public.orders drop constraint if exists orders_status_check;
alter table public.orders add constraint orders_status_check check (status in ('Pending','Processing','Shipped','In Transit','Out for Delivery','Delivered','Completed','Cancelled'));

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id text not null references public.products(id) on delete restrict,
  name text not null,
  size text not null,
  color_name text not null,
  quantity integer not null check (quantity > 0),
  unit_price numeric(10,2) not null check (unit_price > 0),
  currency text not null default 'NGN' check (currency = 'NGN'),
  custom_outfit jsonb
);

create table if not exists public.wallet_transactions (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique default ('OYN-PAY-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 12))),
  user_id uuid references public.profiles(id) on delete cascade,
  order_id uuid references public.orders(id) on delete set null,
  amount numeric(10,2) not null,
  currency text not null default 'NGN' check (currency = 'NGN'),
  method text not null,
  status text not null default 'pending' check (status in ('pending','authorized','settled','failed','refunded')),
  description text not null,
  created_at timestamptz not null default now()
);

-- One-time conversion for rows created by the previous USD-denominated schema.
-- Rows already marked NGN are left untouched, so rerunning this file is safe.
alter table public.products add column if not exists currency text;
alter table public.studio_outfits add column if not exists currency text;
alter table public.orders add column if not exists currency text;
alter table public.order_items add column if not exists currency text;
alter table public.wallet_transactions add column if not exists currency text;
create or replace function public.convert_legacy_usd_json(p_value jsonb)
returns jsonb language plpgsql immutable set search_path = public
as $$
declare
  v_key text;
  v_child jsonb;
  v_result jsonb;
begin
  if p_value is null or jsonb_typeof(p_value) = 'null' then return p_value; end if;
  if jsonb_typeof(p_value) = 'object' then
    v_result := '{}'::jsonb;
    for v_key, v_child in select key, value from jsonb_each(p_value) loop
      if v_key in ('price', 'totalPrice', 'unitPrice') and jsonb_typeof(v_child) = 'number' then
        v_result := v_result || jsonb_build_object(v_key, round((v_child #>> '{}')::numeric * 1400));
      else
        v_result := v_result || jsonb_build_object(v_key, public.convert_legacy_usd_json(v_child));
      end if;
    end loop;
    return v_result;
  elsif jsonb_typeof(p_value) = 'array' then
    select coalesce(jsonb_agg(public.convert_legacy_usd_json(value)), '[]'::jsonb) into v_result from jsonb_array_elements(p_value);
    return v_result;
  end if;
  return p_value;
end;
$$;
update public.studio_outfits set spec = public.convert_legacy_usd_json(spec) where currency is null or currency = 'USD';
update public.order_items set custom_outfit = public.convert_legacy_usd_json(custom_outfit) where currency is null or currency = 'USD';
update public.products set price = round(price * 1400), original_price = case when original_price is null then null else round(original_price * 1400) end, currency = 'NGN' where currency is null or currency = 'USD';
update public.studio_outfits set total_price = round(total_price * 1400), currency = 'NGN' where currency is null or currency = 'USD';
update public.orders set subtotal = round(subtotal * 1400), shipping_fee = round(shipping_fee * 1400), total = round(total * 1400), currency = 'NGN' where currency is null or currency = 'USD';
update public.order_items set unit_price = round(unit_price * 1400), currency = 'NGN' where currency is null or currency = 'USD';
update public.wallet_transactions set amount = round(amount * 1400), currency = 'NGN' where currency is null or currency = 'USD';
alter table public.products alter column currency set default 'NGN';
alter table public.studio_outfits alter column currency set default 'NGN';
alter table public.orders alter column currency set default 'NGN';
alter table public.order_items alter column currency set default 'NGN';
alter table public.wallet_transactions alter column currency set default 'NGN';
alter table public.products alter column currency set not null;
alter table public.studio_outfits alter column currency set not null;
alter table public.orders alter column currency set not null;
alter table public.order_items alter column currency set not null;
alter table public.wallet_transactions alter column currency set not null;

create index if not exists products_category_idx on public.products(category_id);
create index if not exists products_featured_idx on public.products(featured) where featured;
create index if not exists orders_customer_created_idx on public.orders(customer_id, created_at desc);
create index if not exists order_items_order_idx on public.order_items(order_id);

create or replace function public.is_store_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin') $$;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''), lower(new.email))
  on conflict (id) do update set email = excluded.email;
  return new;
end;
$$;

drop policy if exists "Product images are public" on storage.objects;
create policy "Product images are public" on storage.objects for select using (bucket_id = 'product-images');
drop policy if exists "Admins upload product images" on storage.objects;
create policy "Admins upload product images" on storage.objects for insert to authenticated with check (bucket_id = 'product-images' and public.is_store_admin());
drop policy if exists "Admins update product images" on storage.objects;
create policy "Admins update product images" on storage.objects for update to authenticated using (bucket_id = 'product-images' and public.is_store_admin()) with check (bucket_id = 'product-images' and public.is_store_admin());
drop policy if exists "Admins delete product images" on storage.objects;
create policy "Admins delete product images" on storage.objects for delete to authenticated using (bucket_id = 'product-images' and public.is_store_admin());

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.studio_outfits enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.wallet_transactions enable row level security;

drop policy if exists "Profiles can view themselves or admins can view all" on public.profiles;
create policy "Profiles can view themselves or admins can view all" on public.profiles for select using (id = auth.uid() or public.is_store_admin());
drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
revoke update on public.profiles from authenticated;
grant update (full_name) on public.profiles to authenticated;

drop policy if exists "Catalog is public" on public.categories;
create policy "Catalog is public" on public.categories for select using (true);
drop policy if exists "Admins manage categories" on public.categories;
create policy "Admins manage categories" on public.categories for all using (public.is_store_admin()) with check (public.is_store_admin());
drop policy if exists "Catalog collections are public" on public.collections;
create policy "Catalog collections are public" on public.collections for select using (true);
drop policy if exists "Admins manage collections" on public.collections;
create policy "Admins manage collections" on public.collections for all using (public.is_store_admin()) with check (public.is_store_admin());
grant select on public.collections to anon, authenticated;
grant insert, update, delete on public.collections to authenticated;
drop policy if exists "Products are public" on public.products;
create policy "Products are public" on public.products for select using (true);
drop policy if exists "Admins manage products" on public.products;
create policy "Admins manage products" on public.products for all using (public.is_store_admin()) with check (public.is_store_admin());

drop policy if exists "Owners and admins manage saved outfits" on public.studio_outfits;
create policy "Owners and admins manage saved outfits" on public.studio_outfits for all using (user_id = auth.uid() or public.is_store_admin()) with check (user_id = auth.uid() or public.is_store_admin());
drop policy if exists "Customers view own orders" on public.orders;
create policy "Customers view own orders" on public.orders for select using (customer_id = auth.uid() or public.is_store_admin());
drop policy if exists "Customers view own order items" on public.order_items;
create policy "Customers view own order items" on public.order_items for select using (exists (select 1 from public.orders o where o.id = order_id and (o.customer_id = auth.uid() or public.is_store_admin())));
drop policy if exists "Customers view own transactions" on public.wallet_transactions;
create policy "Customers view own transactions" on public.wallet_transactions for select using (user_id = auth.uid() or public.is_store_admin());
drop policy if exists "Admins manage orders" on public.orders;
create policy "Admins manage orders" on public.orders for update using (public.is_store_admin()) with check (public.is_store_admin());
drop policy if exists "Admins manage transactions" on public.wallet_transactions;
create policy "Admins manage transactions" on public.wallet_transactions for update using (public.is_store_admin()) with check (public.is_store_admin());

-- Creates an order request using database prices. Payment is arranged with the
-- customer after the store reviews the request.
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
      'productId', v_product.id, 'name', v_product.name, 'size', v_item ->> 'size',
      'colorName', v_item ->> 'colorName', 'quantity', v_qty, 'unitPrice', v_product.price,
      'customOutfit', v_item -> 'customOutfit'
    ));
  end loop;

  return jsonb_build_object(
    'order', jsonb_build_object('id', v_order.id, 'orderNumber', v_order.order_number, 'customerId', v_user_id,
      'customerName', v_order.customer_name, 'customerEmail', v_order.customer_email, 'items', v_result_items,
      'subtotal', v_order.subtotal, 'shippingFee', v_order.shipping_fee, 'total', v_order.total,
      'status', v_order.status, 'shippingAddress', v_order.shipping_address, 'createdAt', v_order.created_at)
  );
end;
$$;
revoke all on function public.create_pending_order(text, text, text, jsonb) from public;
grant execute on function public.create_pending_order(text, text, text, jsonb) to authenticated;

-- Admin bootstrap: after registering your account, run this once with your email:
-- update public.profiles set role = 'admin' where email = 'you@example.com';

notify pgrst, 'reload schema';
