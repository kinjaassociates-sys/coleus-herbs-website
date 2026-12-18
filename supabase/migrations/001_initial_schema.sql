-- ============================================================
-- COLEUS HERBS — Supabase schema migration
-- Run this in Supabase → SQL Editor, then enable RLS on
-- every table and paste the policies from the next file.
-- ============================================================

-- 0. Extensions
create extension if not exists "uuid-ossp";

-- 1. Profiles (extends auth.users)
create table public.profiles (
  id            uuid references auth.users(id) on delete cascade primary key,
  email         text unique not null,
  name          text not null,
  phone         text,
  role          text not null default 'customer' check (role in ('customer','admin')),
  created_at    timestamptz not null default now()
);

-- 2. Addresses
create table public.addresses (
  id            uuid primary key default uuid_generate_v4(),
  user_id       uuid references public.profiles(id) on delete cascade not null,
  label         text not null default 'Address',
  full_name     text not null,
  phone         text not null,
  line1         text not null,
  line2         text,
  city          text not null,
  district      text,
  state         text not null,
  pincode       text not null,
  country       text not null default 'India',
  is_default    boolean not null default false,
  created_at    timestamptz not null default now()
);

-- 3. Products
create table public.products (
  id            serial primary key,
  slug          text unique not null,
  name          text not null,
  category      text not null,
  description   text,
  use_text      text,
  ingredients   text,
  safety        text,
  size          text not null,
  price         numeric(10,2) not null check (price >= 0),
  mrp           numeric(10,2) not null check (mrp >= 0),
  image         text not null,
  gallery       text[] default '{}',
  active        boolean not null default true,
  featured      boolean not null default false,
  featured_order int not null default 999,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- 4. Inventory
create table public.inventory (
  product_id    int primary key references public.products(id) on delete cascade,
  stock         int not null default 0 check (stock >= 0),
  low_threshold int not null default 5,
  updated_at    timestamptz not null default now()
);

-- 5. Orders
create type public.order_status as enum (
  'pending','confirmed','processing','packed','shipped','delivered','cancelled','return_requested','refunded'
);
create type public.payment_method as enum ('online','cod','enquiry');
create type public.payment_status as enum ('pending','paid','failed','refunded','cod');

create table public.orders (
  id              serial primary key,
  order_number    text unique not null,
  user_id         uuid references public.profiles(id) on delete set null,
  customer_name   text not null,
  customer_email  text not null,
  customer_phone  text,
  shipping_name   text not null,
  shipping_phone  text not null,
  shipping_line1  text not null,
  shipping_line2  text,
  shipping_city   text not null,
  shipping_district text,
  shipping_state  text not null,
  shipping_pincode text not null,
  shipping_country text not null default 'India',
  billing_same_as_shipping boolean not null default true,
  billing_line1   text,
  billing_line2   text,
  billing_city    text,
  billing_state   text,
  billing_pincode text,
  billing_country text,
  payment_method  payment_method not null default 'enquiry',
  payment_status  payment_status not null default 'pending',
  razorpay_order_id text,
  razorpay_payment_id text,
  razorpay_signature text,
  subtotal        numeric(10,2) not null check (subtotal >= 0),
  shipping_charge numeric(10,2) not null default 0,
  discount_amount numeric(10,2) not null default 0,
  coupon_code     text,
  total           numeric(10,2) not null check (total >= 0),
  status          order_status not null default 'pending',
  notes           text,
  ip_address      text,
  user_agent      text,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

-- 6. Order items
create table public.order_items (
  id            serial primary key,
  order_id      int references public.orders(id) on delete cascade not null,
  product_id    int references public.products(id) on delete set null,
  product_name  text not null,
  product_slug  text,
  product_image text,
  size          text,
  unit_price    numeric(10,2) not null check (unit_price >= 0),
  mrp           numeric(10,2),
  qty           int not null check (qty > 0),
  line_total    numeric(10,2) not null check (line_total >= 0)
);

-- 7. Reviews
create table public.reviews (
  id            serial primary key,
  product_id    int references public.products(id) on delete cascade not null,
  user_id       uuid references public.profiles(id) on delete set null,
  customer_name text not null,
  rating        int not null check (rating >= 1 and rating <= 5),
  title         text,
  body          text not null,
  verified_purchase boolean not null default false,
  status        text not null default 'pending' check (status in ('pending','approved','rejected')),
  ai_polished   boolean not null default false,
  created_at    timestamptz not null default now()
);

-- 8. Coupons
create table public.coupons (
  id            serial primary key,
  code          text unique not null,
  type          text not null check (type in ('percent','fixed')),
  value         numeric(10,2) not null check (value > 0),
  min_amount    numeric(10,2) not null default 0,
  max_discount  numeric(10,2),
  usage_limit   int,
  used_count    int not null default 0,
  active        boolean not null default true,
  starts_at     timestamptz,
  expires_at    timestamptz
);

-- 9. Site settings
create table public.site_settings (
  key           text primary key,
  value         jsonb not null,
  updated_at    timestamptz not null default now()
);

-- 10. Hero banners
create table public.hero_banners (
  id            serial primary key,
  title         text not null,
  subtitle      text,
  image         text not null,
  link          text,
  link_text     text,
  active        boolean not null default true,
  sort_order    int not null default 0,
  created_at    timestamptz not null default now()
);

-- Seed site settings (all safe defaults)
insert into public.site_settings (key, value) values
  ('cod_enabled',          'false'::jsonb),
  ('cod_min_amount',       '0'::jsonb),
  ('cod_max_amount',       '5000'::jsonb),
  ('cod_charge',           '0'::jsonb),
  ('cod_pincode_whitelist','[]'::jsonb),
  ('free_shipping_threshold','999'::jsonb),
  ('shipping_charge',      '0'::jsonb),
  ('site_maintenance',     'false'::jsonb),
  ('razorpay_test_mode',   'true'::jsonb),
  ('gstin',                '""'::jsonb),
  ('company_name',         '"COLEUS HERBS PRIVATE LIMITED"'::jsonb),
  ('company_address',      '"#8, 10th Cross, Kanaka Nagar, Post - RT Nagar, Bangalore-560032"'::jsonb);

-- Seed hero banners
insert into public.hero_banners (title, subtitle, image, link, link_text, active, sort_order) values
  ('Mixed Products', 'Discover the COLEUS herbal collection', '/images/v16/hero/mixed-products.webp', '/products', 'Shop Now', true, 0),
  ('Hair Care', 'Natural herbs for beautiful hair', '/images/v16/hero/hair-care.webp', '/products?category=Hair+Care', 'Explore', true, 1),
  ('Skin Care', 'Gentle herbal skin care', '/images/v16/hero/skin-care.webp', '/products?category=Skin+Care', 'Explore', true, 2),
  ('Wellness & Immunity', 'Boost your daily wellness', '/images/v16/hero/wellness.webp', '/products?category=Wellness+%26+Immunity', 'Explore', true, 3),
  ('Raw Herbs', 'Pure single-herb powders', '/images/v16/hero/raw-herbs.webp', '/products?category=Raw+Herbs', 'Explore', true, 4),
  ('Combos', 'Curated gift sets and combos', '/images/v16/hero/combos.webp', '/products?category=Combos', 'Shop Combos', true, 5),
  ('B2B & Export', 'Wholesale pricing and export enquiries', '/images/v16/hero/b2b.webp', '/b2b-enquiry', 'Get a Quote', true, 6),
  ('New Arrivals', 'Latest additions to our range', '/images/v16/hero/new-arrivals.webp', '/products', 'View All', true, 7);

-- Seed 28 V16 products
insert into public.products (slug, name, category, description, use_text, ingredients, safety, size, price, mrp, image, featured, featured_order) values
('natural-mehandi-cones', 'Natural Mehandi Cones', 'Hair Care', 'Natural mehandi cones for traditional hair care routines.', 'Follow approved cosmetic directions; patch test first.', 'Natural henna Lawsonia inermis.', 'For external use only. Patch test before use.', '12 cones', 149.00, 224.00, '/images/v16/0.webp', true, 0),
('mehndi-powder', 'Mehndi Powder', 'Hair Care', 'Finely sifted mehndi powder for hair and skin.', 'Mix with water to a paste. Apply. Rinse off.', 'Lawsonia inermis leaf powder.', 'External use. Avoid contact with eyes.', '100 g', 119.00, 179.00, '/images/v16/1.webp', true, 1),
('indigo-powder', 'Indigo Powder', 'Hair Care', 'Natural indigo powder for hair colour enhancement.', 'Mix with warm water. Apply to clean damp hair.', 'Indigofera tinctoria leaf powder.', 'Patch test recommended.', '100 g', 139.00, 199.00, '/images/v16/2.webp', true, 2),
('amla-powder', 'Amla Powder', 'Hair Care', 'Indian gooseberry powder for hair and scalp health.', 'Mix with water or yogurt. Apply to scalp.', 'Emblica officinalis fruit powder.', 'External use only.', '100 g', 109.00, 159.00, '/images/v16/3.webp', true, 3),
('reetha-powder', 'Reetha Powder', 'Hair Care', 'Soapnut powder for gentle hair cleansing.', 'Mix to a paste. Lather and rinse.', 'Sapindus mukorossi fruit powder.', 'Avoid eyes.', '100 g', 99.00, 149.00, '/images/v16/4.webp', true, 4),
('shikakai-powder', 'Shikakai Powder', 'Hair Care', 'Traditional shikakai powder for hair cleansing and conditioning.', 'Make a paste. Apply to hair and scalp.', 'Acacia concinna pod extract.', 'External use.', '100 g', 109.00, 159.00, '/images/v16/5.webp', true, 5),
('bhringraj-powder', 'Bhringraj Powder', 'Hair Care', 'Bhringraj powder traditionally used in hair care routines.', 'Mix with water or carrier. Apply to scalp.', 'Eclipta alba leaf powder.', 'Patch test first.', '100 g', 119.00, 169.00, '/images/v16/6.webp', true, 6),
('hibiscus-powder', 'Hibiscus Powder', 'Hair Care', 'Hibiscus powder for hair masks and packs.', 'Mix to a paste. Apply. Leave 30 min. Rinse.', 'Hibiscus rosa-sinensis flower powder.', 'External use.', '100 g', 129.00, 179.00, '/images/v16/7.webp', true, 7),
('neem-powder', 'Neem Powder', 'Skin Care', 'Neem powder traditionally used in herbal cosmetic preparations.', 'Mix with water. Apply. Rinse.', 'Azadirachta indica leaf powder.', 'Patch test first.', '100 g', 129.00, 194.00, '/images/v16/8.webp', true, 8),
('multani-mitti-powder', 'Multani Mitti Powder', 'Skin Care', 'Fuller''s earth for skin and face packs.', 'Mix with rose water to a paste.', 'Natural fuller''s earth clay.', 'External use only.', '100 g', 99.00, 148.00, '/images/v16/9.webp', true, 9),
('aloe-vera-powder', 'Aloe Vera Powder', 'Skin Care', 'Aloe vera powder for skin care routines.', 'Mix with water or aloe gel.', 'Aloe barbadensis leaf powder.', 'Patch test first.', '100 g', 139.00, 199.00, '/images/v16/10.webp', true, 10),
('tulsi-powder', 'Tulsi Powder', 'Wellness & Immunity', 'Holy basil powder for wellness routines.', 'Mix with warm water or honey.', 'Ocimum sanctum leaf powder.', 'External/internal per label.', '100 g', 119.00, 169.00, '/images/v16/11.webp', true, 11),
('moringa-powder', 'Moringa Powder', 'Wellness & Immunity', 'Drumstick leaf powder for daily nutrition.', 'Add to smoothies or water.', 'Moringa oleifera leaf powder.', 'Follow label directions.', '100 g', 149.00, 209.00, '/images/v16/12.webp', true, 12),
('ashwagandha-powder', 'Ashwagandha Powder', 'Wellness & Immunity', 'Ashwagandha root powder for wellness routines.', 'Mix with warm milk or water.', 'Withania somnifera root powder.', 'Consult physician if pregnant.', '100 g', 159.00, 229.00, '/images/v16/13.webp', true, 13),
('herbal-extracts', 'Herbal Extracts', 'Herbal Extracts', 'Concentrated herbal extracts for personal care.', 'Use as directed on label.', 'Various herbal extracts.', 'Patch test first.', '50 ml', 199.00, 299.00, '/images/v16/14.webp', true, 14),
('rosemary-leaves', 'Rosemary Leaves', 'Hair Care', 'Dried rosemary leaves for hair infusions.', 'Infuse in hot water. Cool. Apply.', 'Rosmarinus officinalis leaves.', 'External use.', '50 g', 129.00, 189.00, '/images/v16/15.webp', true, 15),
('charcoal-face-wash-with-aloe-vera', 'Charcoal Face Wash with Aloe Vera', 'Skin Care', 'Activated charcoal face wash with aloe vera for deep cleansing.', 'Wet face. Apply a small amount. Rinse.', 'Activated charcoal, aloe vera, glycerin.', 'Avoid eyes. Patch test if sensitive.', '100 ml', 199.00, 299.00, '/images/v16/16.webp', true, 16),
('hair-color-3-0-brown', 'Hair Color – 3.0 Brown', 'Hair Care', 'Natural brown hair colour.', 'Apply per instructions. Rinse thoroughly.', 'Natural plant-based colour.', 'Patch test 48h before use.', '60 g', 249.00, 399.00, '/images/v16/17.webp', true, 17),
('honey-almonds-body-lotion', 'Honey & Almonds Body Lotion', 'Skin Care', 'Daily body moisturising with honey and almonds.', 'Apply to clean skin.', 'Honey, sweet almond oil, glycerin.', 'External use. Patch test first.', '300 ml', 299.00, 449.00, '/images/v16/18.webp', true, 18),
('complete-hair-care-combo-5-products', 'Complete Hair Care Combo – 5 Products', 'Combos', 'Complete hair care kit with five herbal products.', 'Use as per individual product directions.', 'Mehndi, Bhringraj, Shikakai, Reetha, Amla.', 'External use.', 'Combo', 599.00, 899.00, '/images/v16/19.webp', true, 19),
('rose-water-skin-toner-face-mist', 'Rose Water – Skin Toner & Face Mist', 'Skin Care', 'Pure rose water toner and face mist.', 'Spray or apply with cotton.', 'Rosa damascena distillate.', 'External use.', '100 ml', 149.00, 199.00, '/images/v16/20.webp', true, 20),
('beetroot-powder', 'Beetroot Powder', 'Skin Care', 'Natural beetroot powder for skin care and hair colour.', 'Mix with carrier. Apply.', 'Beta vulgaris root powder.', 'External use.', '100 g', 119.00, 179.00, '/images/v16/21.webp', true, 21),
('mulethi-powder', 'Mulethi Powder', 'Skin Care', 'Licorice root powder for skin brightening.', 'Mix with rose water. Apply.', 'Glycyrrhiza glabra root powder.', 'Patch test first.', '100 g', 119.00, 169.00, '/images/v16/22.webp', true, 22),
('jamun-powder', 'Jamun Powder', 'Wellness & Immunity', 'Jamun seed powder for daily wellness.', 'Mix with water before meals.', 'Syzygium cumini seed powder.', 'Follow label directions.', '100 g', 109.00, 159.00, '/images/v16/23.webp', true, 23),
('kasturi-haldi-powder', 'Kasturi Haldi Powder', 'Skin Care', 'Kasturi haldi for skin and hair care.', 'Mix with milk or yogurt. Apply.', 'Curcuma aromatica rhizome powder.', 'External use.', '100 g', 139.00, 199.00, '/images/v16/24.webp', true, 24),
('sandalwood-powder', 'Sandalwood Powder', 'Skin Care', 'Sandalwood powder for skin packs.', 'Mix with rose water to paste.', 'Santalum album wood powder.', 'External use.', '100 g', 179.00, 259.00, '/images/v16/25.webp', true, 25),
('orange-peel-powder', 'Orange Peel Powder', 'Skin Care', 'Orange peel powder for brightening skin packs.', 'Mix with yogurt or honey. Apply.', 'Citrus sinensis peel powder.', 'External use. Patch test.', '100 g', 99.00, 149.00, '/images/v16/26.webp', true, 26),
('complete-skin-care-combo-6-products', 'Complete Skin Care Combo – 6 Products', 'Combos', 'Complete skin care kit with six herbal products.', 'Use as per individual product directions.', 'Neem, Multani Mitti, Rose Water, Beetroot, Aloe Vera, Orange Peel.', 'External use.', 'Combo', 799.00, 1199.00, '/images/v16/27.webp', true, 27);

-- Seed inventory (50 units each)
insert into public.inventory (product_id, stock, low_threshold)
select id, 50, 5 from public.products;

-- Seed admin user placeholder (replace with real auth user after signup)
-- This row is safe: it references no auth user until one is created.

-- Helper: order number generator
create or replace function public.generate_order_number()
returns text language sql immutable as $$
  select 'COH-' || to_char(now(), ''YYYYMMDD'') || '-' || lpad(floor(random() * 9000 + 1000)::text, 4, '0');
$$;

create or replace function public.decrement_stock(p_product_id int, p_qty int)
returns void language plpgsql as $$
begin
  update public.inventory set stock = stock - p_qty, updated_at = now()
  where product_id = p_product_id and stock >= p_qty;
end;
$$;

-- Trigger: updated_at
create trigger trg_products_updated before update on public.products
  for each row execute function public.update_updated_at();
create trigger trg_inventory_updated before update on public.inventory
  for each row execute function public.update_updated_at();
create trigger trg_orders_updated before update on public.orders
  for each row execute function public.update_updated_at();
