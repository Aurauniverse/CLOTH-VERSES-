-- Supabase > SQL Editor mein run karo (ek baar)
create table if not exists store_orders (
  id bigserial primary key,
  created_at timestamptz default now(),
  order_id text, name text, phone text, email text,
  address text, city text, state text, pincode text,
  items jsonb, subtotal int, shipping int, total int,
  payment_method text, payment_id text, status text default 'New'
);
alter table store_orders enable row level security;
-- Website sirf order INSERT kar sakti hai, kisi ka order read nahi kar sakti
create policy "anyone can place order" on store_orders for insert to anon with check (true);
