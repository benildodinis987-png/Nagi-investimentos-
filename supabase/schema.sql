-- NAGI INVESTIMENTOS: estrutura inicial de viagens e reservas.
create extension if not exists pgcrypto;
create table if not exists public.trips (
 id uuid primary key default gen_random_uuid(),
 origin text not null, destination text not null, travel_date date not null,
 departure_time time not null, arrival_time time, checkin_time time,
 price_mzn numeric(12,2) not null check(price_mzn > 0),
 available_seats integer not null check(available_seats >= 0),
 bus_name text not null, status text not null default 'draft'
 check(status in ('draft','published','cancelled')), created_at timestamptz not null default now()
);
create table if not exists public.bookings (
 id uuid primary key default gen_random_uuid(), code text not null unique,
 passenger_name text not null, phone text not null, document_number text,
 trip_id uuid references public.trips(id), origin text not null, destination text not null,
 travel_date date not null, departure_time time not null, seat_number text not null,
 price_mzn numeric(12,2) not null,
 payment_status text not null default 'pending' check(payment_status in ('pending','paid','refunded')),
 booking_status text not null default 'pending' check(booking_status in ('pending','confirmed','cancelled')),
 created_at timestamptz not null default now()
);
create index if not exists trips_search_idx on public.trips(origin,destination,travel_date,status);
create index if not exists bookings_code_phone_idx on public.bookings(code,phone);
alter table public.trips enable row level security;
alter table public.bookings enable row level security;
create policy "public read published trips" on public.trips for select using(status='published');
-- Em produção, reservas devem ser criadas por Edge Function com bloqueio transacional de assento.
create policy "public create pending bookings" on public.bookings for insert with check(payment_status='pending' and booking_status='pending');
-- Não habilitar leitura pública de passageiros ou confirmação de pagamentos no frontend.
