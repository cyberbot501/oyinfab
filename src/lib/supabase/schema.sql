-- Oyinfab — Phase 2 Supabase PostgreSQL Schema
-- Run inside Supabase SQL Editor when upgrading from Phase 1 mock mode.

create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null,
  email text not null unique,
  role text not null default 'customer' check (role in ('customer', 'admin')),
  wallet_balance numeric(10, 2) not null default 500.00,
  created_at timestamptz not null default now()
);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  icon text not null,
  description text not null,
  featured_title text not null,
  featured_subtitle text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  sku text not null unique,
  name text not null,
  subtitle text not null,
  description text not null,
  category_id uuid not null references public.categories (id) on delete restrict,
  price numeric(10, 2) not null check (price > 0),
  original_price numeric(10, 2),
  badge text,
  garment_type text not null,
  sizes text[] not null default array['S', 'M', 'L', 'XL'],
  colors jsonb not null default '[]'::jsonb,
  stock integer not null default 0,
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.studio_outfits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles (id) on delete cascade,
  name text not null,
  spec jsonb not null,
  total_price numeric(10, 2) not null,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  customer_id uuid references public.profiles (id) on delete set null,
  customer_name text not null,
  customer_email text not null,
  subtotal numeric(10, 2) not null,
  shipping_fee numeric(10, 2) not null default 0,
  total numeric(10, 2) not null,
  status text not null default 'Pending' check (status in ('Pending', 'Processing', 'Shipped', 'Delivered')),
  shipping_address text not null,
  wallet_tx_id text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  product_id text not null,
  name text not null,
  size text not null,
  color_name text not null,
  quantity integer not null check (quantity > 0),
  unit_price numeric(10, 2) not null,
  custom_outfit jsonb
);

create table if not exists public.wallet_transactions (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  user_id uuid references public.profiles (id) on delete cascade,
  order_id uuid references public.orders (id) on delete set null,
  amount numeric(10, 2) not null,
  method text not null,
  status text not null default 'pending',
  description text not null,
  created_at timestamptz not null default now()
);
