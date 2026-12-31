-- ============================================================================
-- MAISON AMOUR by Rahmat — Complete Supabase Backend Schema & Security (RLS)
-- ============================================================================
-- Copy/customize before running in Supabase -> SQL Editor -> New query -> Run.
-- Replace the placeholder values below with your own details:
--   Admin Email : owner@example.com
--   WhatsApp    : +91 98765 43210
--   Instagram   : @yourhandle
-- ============================================================================

-- 1. Helper extension
create extension if not exists "pgcrypto";

-- 2. Admin allowlist (ONLY emails listed here can edit products/settings/orders)
create table if not exists public.admin_users (
  email text primary key,
  note text default 'Store owner',
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

-- Security helper checking if logged-in user is in admin_users
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select auth.uid() is not null
    and exists (
      select 1
      from public.admin_users
      where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    );
$$;

revoke execute on function public.is_admin() from anon, public;
grant execute on function public.is_admin() to authenticated;

drop policy if exists "Admins can view admin_users" on public.admin_users;
create policy "Admins can view admin_users"
  on public.admin_users for select
  to authenticated
  using (public.is_admin());

-- 3. Updated-at trigger helper
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 4. Products table
create table if not exists public.products (
  id text primary key,
  name text not null,
  category text not null check (category in ('rings', 'chains', 'necklaces', 'bracelets', 'earrings')),
  price integer not null check (price >= 0),
  is_price_placeholder boolean not null default false,
  images text[] not null default '{}',
  description text not null default '',
  material text not null default '',
  care text not null default '',
  sizes text[] not null default array['Standard'],
  badge text,
  featured boolean not null default false,
  anti_tarnish boolean not null default true,
  gift_worthy boolean not null default false,
  is_new boolean not null default false,
  in_stock boolean not null default true,
  stock_qty integer,
  release_order integer not null default 0,
  popularity_rank integer,
  details jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists products_updated_at on public.products;
create trigger products_updated_at
  before update on public.products
  for each row execute function public.handle_updated_at();

alter table public.products enable row level security;

drop policy if exists "Anyone can read products" on public.products;
create policy "Anyone can read products"
  on public.products for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can insert products" on public.products;
create policy "Admins can insert products"
  on public.products for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admins can update products" on public.products;
create policy "Admins can update products"
  on public.products for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can delete products" on public.products;
create policy "Admins can delete products"
  on public.products for delete
  to authenticated
  using (public.is_admin());

-- 5. Store settings table (single row id = 'main')
create table if not exists public.site_settings (
  id text primary key default 'main' check (id = 'main'),
  brand_name text not null default 'Maison Amour',
  brand_subtitle text not null default 'by Rahmat',
  tagline text not null default 'Where every piece tells a love story.',
  sample_price_notice text default '',
  announcements jsonb not null default '[]'::jsonb,
  contact jsonb not null default '{}'::jsonb,
  faqs jsonb not null default '[]'::jsonb,
  policies jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

drop trigger if exists site_settings_updated_at on public.site_settings;
create trigger site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.handle_updated_at();

alter table public.site_settings enable row level security;

drop policy if exists "Anyone can read site_settings" on public.site_settings;
create policy "Anyone can read site_settings"
  on public.site_settings for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can insert site_settings" on public.site_settings;
create policy "Admins can insert site_settings"
  on public.site_settings for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admins can update site_settings" on public.site_settings;
create policy "Admins can update site_settings"
  on public.site_settings for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can delete site_settings" on public.site_settings;
create policy "Admins can delete site_settings"
  on public.site_settings for delete
  to authenticated
  using (public.is_admin());

-- 6. Customer orders / WhatsApp inquiries table
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_code text unique not null,
  customer_name text not null default '',
  customer_phone text not null default '',
  customer_city text not null default '',
  customer_note text not null default '',
  items jsonb not null default '[]'::jsonb,
  subtotal integer not null check (subtotal >= 0),
  status text not null default 'new' check (status in ('new', 'confirmed', 'paid', 'shipped', 'delivered', 'cancelled')),
  owner_notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists orders_updated_at on public.orders;
create trigger orders_updated_at
  before update on public.orders
  for each row execute function public.handle_updated_at();

alter table public.orders enable row level security;

drop policy if exists "Anyone can submit an order inquiry" on public.orders;
create policy "Anyone can submit an order inquiry"
  on public.orders for insert
  to anon, authenticated
  with check (status = 'new' and subtotal >= 0 and length(trim(order_code)) > 0);

drop policy if exists "Admins can read orders" on public.orders;
create policy "Admins can read orders"
  on public.orders for select
  to authenticated
  using (public.is_admin());

drop policy if exists "Admins can update orders" on public.orders;
create policy "Admins can update orders"
  on public.orders for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can delete orders" on public.orders;
create policy "Admins can delete orders"
  on public.orders for delete
  to authenticated
  using (public.is_admin());

-- Explicit Data API grants (RLS enforces row access)
grant select on table public.products to anon, authenticated;
grant insert, update, delete on table public.products to authenticated;

grant select on table public.site_settings to anon, authenticated;
grant insert, update, delete on table public.site_settings to authenticated;

grant insert on table public.orders to anon, authenticated;
grant select, update, delete on table public.orders to authenticated;

grant select on table public.admin_users to authenticated;

-- 7. Storage bucket for uploading product photos directly from Admin Panel
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "Public can view product images" on storage.objects;
create policy "Public can view product images"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'product-images');

drop policy if exists "Admins can upload product images" on storage.objects;
create policy "Admins can upload product images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'product-images' and public.is_admin());

drop policy if exists "Admins can update product images" on storage.objects;
create policy "Admins can update product images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'product-images' and public.is_admin())
  with check (bucket_id = 'product-images' and public.is_admin());

drop policy if exists "Admins can delete product images" on storage.objects;
create policy "Admins can delete product images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'product-images' and public.is_admin());

-- 8. Owner Admin Email (replace with your real email before running)
insert into public.admin_users (email, note)
values ('owner@example.com', 'Maison Amour by Rahmat Owner')
on conflict (email) do nothing;

-- 9. Seed default products (editable anytime later in admin.html)
insert into public.products (id, name, category, price, is_price_placeholder, images, description, material, care, sizes, badge, featured, anti_tarnish, gift_worthy, is_new, in_stock, release_order, details)
values
  ('eternal-love-ring', 'Eternal Love Ring', 'rings', 499, true,
   array['images/product-eternal-love-ring.jpg','images/brand-story.jpg','images/social-flatlay.jpg'],
   'A sculptural gold-tone ring shaped in a soft intertwined wave—quietly romantic, endlessly wearable, and designed to pair gracefully with your everyday stack.',
   'Gold-tone anti-tarnish finish (confirm exact base metal before launch)',
   'Store in a dry pouch away from perfume and moisture. Wipe gently with a soft dry cloth after wear.',
   array['6 (US)','7 (US)','8 (US)','Adjustable (Confirm)'], 'Signature', true, true, true, true, true, 8,
   '[{"label":"Finish","value":"Polished champagne gold-tone (editable)"},{"label":"Style","value":"Minimalist sculptural intertwined band"},{"label":"Occasion","value":"Everyday wear, dates, thoughtful gifting"}]'::jsonb),

  ('golden-hour-chain', 'Golden Hour Chain', 'chains', 699, true,
   array['images/product-golden-hour-chain.jpg','images/anti-tarnish.jpg','images/hero-banner.jpg'],
   'A sleek flat herringbone chain that rests softly along the collarbone, catching warm daylight with a fluid liquid-gold sheen.',
   'Gold-tone anti-tarnish finish (confirm exact base metal before launch)',
   'Lay flat when storing to keep the smooth herringbone drape intact. Avoid direct sprays and lotions.',
   array['16 in','18 in (Confirm)'], 'Anti-Tarnish', true, true, true, false, true, 7,
   '[{"label":"Finish","value":"High-polish warm gold-tone (editable)"},{"label":"Chain Style","value":"Flat herringbone / snake silhouette"}]'::jsonb),

  ('amour-heart-necklace', 'Amour Heart Necklace', 'necklaces', 799, true,
   array['images/product-amour-heart-necklace.jpg','images/gifting-banner.jpg','images/hero-banner.jpg'],
   'Our romantic signature: a refined, softly sculpted heart pendant suspended from a whisper-thin chain.',
   'Gold-tone anti-tarnish finish (confirm exact base metal before launch)',
   'Keep inside your jewellery pouch when not worn. Buff softly with a dry lint-free cloth.',
   array['16 in + extender (Confirm)','18 in (Confirm)'], 'Gift Favourite', true, true, true, true, true, 6,
   '[{"label":"Finish","value":"Satin-polished champagne gold-tone (editable)"},{"label":"Pendant","value":"Minimalist sculpted heart motif"}]'::jsonb),

  ('forever-yours-ring', 'Forever Yours Ring', 'rings', 599, true,
   array['images/product-forever-yours-ring.jpg','images/brand-story.jpg','images/social-flatlay.jpg'],
   'A delicate gold-tone band crowned with a single radiant clear stone in a sleek low-profile setting.',
   'Gold-tone anti-tarnish finish with clear accent stone (confirm specs before launch)',
   'Avoid contact with hand creams and household cleaners to preserve stone brilliance.',
   array['6 (US)','7 (US)','8 (US)'], null, true, true, true, false, true, 5,
   '[{"label":"Finish","value":"Champagne gold-tone band (editable)"},{"label":"Profile","value":"Slim band suitable for stacking"}]'::jsonb),

  ('celestial-bracelet', 'Celestial Bracelet', 'bracelets', 649, true,
   array['images/product-celestial-bracelet.jpg','images/brand-story.jpg','images/social-flatlay.jpg'],
   'A dainty fine-link bracelet dotted with miniature star and crescent charms that catch subtle glints of light with every gesture.',
   'Gold-tone anti-tarnish finish (confirm exact base metal before launch)',
   'Fasten the clasp before storing to prevent tangling. Keep away from water and perfumes.',
   array['Standard Adjustable (Confirm)'], 'Anti-Tarnish', true, true, true, true, true, 4,
   '[{"label":"Finish","value":"Warm gold-tone link chain (editable)"},{"label":"Motifs","value":"Petite star & crescent moon charms"}]'::jsonb),

  ('midnight-elegance-chain', 'Midnight Elegance Chain', 'chains', 899, true,
   array['images/product-midnight-elegance-chain.jpg','images/hero-banner.jpg','images/anti-tarnish.jpg'],
   'A sophisticated layered chain silhouette pairing clean box links with modern structure for instant dimension.',
   'Gold-tone anti-tarnish finish (confirm exact base metal before launch)',
   'Store hanging or laid straight in a soft pouch to keep layers smooth and tangle-free.',
   array['16 in / 18 in layered (Confirm)'], 'New', true, true, false, true, true, 3,
   '[{"label":"Finish","value":"Polished gold-tone (editable)"},{"label":"Design","value":"Pre-layered elongated link & box chain"}]'::jsonb),

  ('timeless-glow-necklace', 'Timeless Glow Necklace', 'necklaces', 849, true,
   array['images/product-timeless-glow-necklace.jpg','images/social-flatlay.jpg','images/gifting-banner.jpg'],
   'An organic-shaped luminous pearl pendant suspended from a fine champagne-gold chain.',
   'Gold-tone anti-tarnish chain with pearl accent (confirm exact pearl type before launch)',
   'Put on after perfume and skincare. Wipe pearl gently with a soft dry cloth after wearing.',
   array['16 in + extender (Confirm)'], null, true, true, true, false, true, 2,
   '[{"label":"Finish","value":"Champagne gold-tone chain (editable)"},{"label":"Accent","value":"Ivory organic-style pearl drop"}]'::jsonb),

  ('rose-of-amour-ring', 'Rose of Amour Ring', 'rings', 549, true,
   array['images/product-rose-of-amour-ring.jpg','images/brand-story.jpg','images/product-eternal-love-ring.jpg'],
   'Inspired by the delicate curve of a blooming petal, this romantic twisted gold-tone band offers subtle texture and poetic warmth.',
   'Gold-tone anti-tarnish finish (confirm exact base metal before launch)',
   'Remove before swimming or applying skincare. Store individually in a clean dry pouch.',
   array['6 (US)','7 (US)','8 (US)','Adjustable (Confirm)'], 'Limited Edit', true, true, true, true, true, 1,
   '[{"label":"Finish","value":"Warm champagne gold-tone (editable)"},{"label":"Band","value":"Delicate twisted petal-inspired silhouette"}]'::jsonb),

  ('lumiere-sculpt-earrings', 'Lumière Sculpt Hoops', 'earrings', 599, true,
   array['images/cat-earrings.jpg','images/anti-tarnish.jpg','images/social-flatlay.jpg'],
   'A fluid pair of sculptural teardrop huggies designed to softly frame the face with refined golden radiance.',
   'Gold-tone anti-tarnish finish (confirm exact post/metal specs before launch)',
   'Clean posts gently with a soft dry cloth and store upright in your jewellery pouch.',
   array['One Size (Editable)'], 'New Preview', false, true, true, true, true, 9,
   '[{"label":"Finish","value":"Polished champagne gold-tone (editable)"},{"label":"Style","value":"Sculptural teardrop huggie hoops"}]'::jsonb)
on conflict (id) do nothing;

-- 10. Seed default store settings row (replace placeholder contact details before running)
insert into public.site_settings (id, brand_name, brand_subtitle, tagline, sample_price_notice, announcements, contact)
values (
  'main',
  'Maison Amour',
  'by Rahmat',
  'Where every piece tells a love story.',
  'Sample placeholder pricing — final prices confirmed before ordering.',
  '["Welcome to Maison Amour by Rahmat","Where every piece tells a love story","Explore our anti-tarnish collection"]'::jsonb,
  '{
    "whatsappNumber": "919876543210",
    "whatsappDisplay": "+91 98765 43210",
    "isWhatsappPlaceholder": true,
    "instagramHandle": "@yourhandle",
    "instagramUrl": "https://www.instagram.com/",
    "email": "owner@example.com",
    "isEmailPlaceholder": true,
    "responseNote": "Message us on WhatsApp or Instagram for piece inquiries, ring sizing help, gifting details, and order confirmation."
  }'::jsonb
)
on conflict (id) do update set
  contact = excluded.contact;
