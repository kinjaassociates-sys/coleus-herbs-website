-- ============================================================
-- RLS Policies — run AFTER enabling RLS on every table above
-- ============================================================

-- Profiles
alter table public.profiles enable row level security;
create policy "Users view own profile"
  on public.profiles for select using (auth.uid() = id);
create policy "Users update own profile"
  on public.profiles for update using (auth.uid() = id);
create policy "Admins view all profiles"
  on public.profiles for select using (
    exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
  );
create policy "Admins update any profile"
  on public.profiles for update using (
    exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
  );

-- Addresses
alter table public.addresses enable row level security;
create policy "Users manage own addresses"
  on public.addresses for all using (
    auth.uid() = user_id or
    exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
  );

-- Products — readable by everyone, writable by admins only
alter table public.products enable row level security;
create policy "Public read products"
  on public.products for select using (active = true);
create policy "Admins full access products"
  on public.products for all using (
    exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
  );

-- Inventory
alter table public.inventory enable row level security;
create policy "Public read inventory"
  on public.inventory for select using (true);
create policy "Admins update inventory"
  on public.inventory for update using (
    exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
  );

-- Orders
alter table public.orders enable row level security;
create policy "Customers view own orders"
  on public.orders for select using (
    auth.uid() = user_id or
    (user_id is null and customer_email = auth.jwt()->>'email')
  );
create policy "Customers create own orders"
  on public.orders for insert with check (
    auth.uid() = user_id or
    (user_id is null)
  );
create policy "Admins manage all orders"
  on public.orders for all using (
    exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
  );

-- Order items
alter table public.order_items enable row level security;
create policy "Customers view own order items"
  on public.order_items for select using (
    exists (
      select 1 from public.orders o
      where o.id = order_id
        and (o.user_id = auth.uid() or o.customer_email = auth.jwt()->>'email')
    )
  );
create policy "Admins manage all order items"
  on public.order_items for all using (
    exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
  );

-- Reviews
alter table public.reviews enable row level security;
create policy "Public read approved reviews"
  on public.reviews for select using (status = 'approved');
create policy "Customers create own reviews"
  on public.reviews for insert with check (
    auth.uid() = user_id and
    customer_name = (select name from public.profiles where id = auth.uid())
  );
create policy "Customers update own pending reviews"
  on public.reviews for update using (
    auth.uid() = user_id and status = 'pending'
  );
create policy "Customers delete own pending reviews"
  on public.reviews for delete using (
    auth.uid() = user_id and status = 'pending'
  );
create policy "Admins manage all reviews"
  on public.reviews for all using (
    exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
  );

-- Coupons
alter table public.coupons enable row level security;
create policy "Public read active coupons"
  on public.coupons for select using (active = true);
create policy "Admins manage coupons"
  on public.coupons for all using (
    exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
  );

-- Site settings — public read, admin write
alter table public.site_settings enable row level security;
create policy "Public read settings"
  on public.site_settings for select using (true);
create policy "Admins update settings"
  on public.site_settings for update using (
    exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
  );

-- Hero banners — public read, admin write
alter table public.hero_banners enable row level security;
create policy "Public read active banners"
  on public.hero_banners for select using (active = true);
create policy "Admins manage banners"
  on public.hero_banners for all using (
    exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
  );
