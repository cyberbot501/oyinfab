-- Run in the Supabase SQL Editor to add editable editorial collections.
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

alter table public.products add column if not exists collection_slug text;
create index if not exists products_collection_slug_idx on public.products(collection_slug);
alter table public.collections enable row level security;

drop policy if exists "Catalog collections are public" on public.collections;
create policy "Catalog collections are public" on public.collections for select using (true);
drop policy if exists "Admins manage collections" on public.collections;
create policy "Admins manage collections" on public.collections for all using (public.is_store_admin()) with check (public.is_store_admin());
grant select on public.collections to anon, authenticated;
grant insert, update, delete on public.collections to authenticated;

insert into public.collections (id, slug, title, season, description, accent_hex, display_order, active)
values
  ('col-01', 'winter-gold', 'Winter Gold Drop', 'AW 2026 // DROP 01', '540GSM thermal fleece, brushed gold hardware, and crisp porcelain white layering pieces.', '#bd6f4d', 1, true),
  ('col-02', 'cobalt-motion', 'Cobalt Motion', 'CAPSULE 02 // PERFORMANCE', 'Deep Samurai Blue silhouettes crafted for high-mobility city living and clean graphic contrast.', '#514840', 2, true),
  ('col-03', 'porcelain-atelier', 'Porcelain Atelier', 'CORE ARCHIVE', 'Minimalist crisp white shirts, Supima tees, and draped tailoring trimmed in obsidian & gold.', '#302b27', 3, true),
  ('col-04', 'corporate-wear', 'Corporate Wear', 'THE WORKDAY EDIT', 'Polished shirts and considered tailoring for office days, client meetings, and everything after.', '#756d65', 4, true)
on conflict (id) do update set
  slug = excluded.slug,
  title = excluded.title,
  season = excluded.season,
  description = excluded.description,
  accent_hex = excluded.accent_hex,
  display_order = excluded.display_order,
  active = excluded.active,
  updated_at = now();

-- Keep the existing featured workwear pieces together in the restored collection.
update public.products
set collection_slug = 'corporate-wear'
where id in ('atelier-poplin-shirt', 'cobalt-utility-shirt', 'obsidian-mandarin-shirt', 'ryu-wrap-dress');

notify pgrst, 'reload schema';
