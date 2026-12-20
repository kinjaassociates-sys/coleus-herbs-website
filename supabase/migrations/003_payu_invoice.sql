-- PayU Integration — Add payment gateway columns to orders
-- Run this in Supabase SQL Editor

-- Add PayU columns
alter table public.orders
  add column if not exists payu_merchant_key text,
  add column if not exists payu_transaction_id text unique,
  add column if not exists payu_payment_id text,
  add column if not exists payu_signature text,
  add column if not exists payu_status text,
  add column if not exists payu_response jsonb,
  add column if not exists payu_amount numeric(10,2),
  add column if not exists refund_status text not null default 'none' check (refund_status in ('none','pending','processed','failed')),
  add column if not exists refund_amount numeric(10,2) default 0,
  add column if not exists refund_id text,
  add column if not exists refunded_at timestamptz,
  add column if not exists gst_number text,
  add column if not exists invoice_number text unique,
  add column if not exists invoice_url text;

-- Index for faster lookups
create index if not exists idx_orders_payu_txn on public.orders(payu_transaction_id) where payu_transaction_id is not null;
create index if not exists idx_orders_invoice on public.orders(invoice_number) where invoice_number is not null;

-- Function to generate invoice numbers
create or replace function public.generate_invoice_number()
returns text as $$
begin
  return 'INV-' || to_char(now(), 'YYYYMMDD') || '-' || lpad(nextval('public.invoice_seq')::text, 6, '0');
end;
$$ language plpgsql;

-- Sequence for invoice numbers
create sequence if not exists public.invoice_seq start 1;

-- Trigger to auto-generate invoice numbers
create or replace function public.set_invoice_number()
returns trigger as $$
begin
  if new.invoice_number is null then
    new.invoice_number := public.generate_invoice_number();
  end if;
  return new;
end;
$$ language plpgsql;

drop trigger if exists set_invoice_number_trigger on public.orders;
create trigger set_invoice_number_trigger
  before insert on public.orders
  for each row execute function public.set_invoice_number();
