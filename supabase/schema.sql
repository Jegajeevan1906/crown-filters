-- Crown Filters — Production Supabase Schema
-- Run in Supabase SQL editor before supplying VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY

create extension if not exists "pgcrypto";

create table if not exists public.customer_enquiries (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null unique,
  submission_type text not null,
  submitted_at timestamptz not null default now(),
  payload jsonb not null
);

create table if not exists public.filter_questionnaires (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null unique,
  submission_type text not null,
  submitted_at timestamptz not null default now(),
  payload jsonb not null
);

create table if not exists public.commercial_enquiries (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null unique,
  submission_type text not null,
  submitted_at timestamptz not null default now(),
  payload jsonb not null
);

create table if not exists public.future_launch_subscribers (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null unique,
  submission_type text not null,
  submitted_at timestamptz not null default now(),
  payload jsonb not null
);

alter table public.customer_enquiries enable row level security;
alter table public.filter_questionnaires enable row level security;
alter table public.commercial_enquiries enable row level security;
alter table public.future_launch_subscribers enable row level security;

-- Allow anonymous public form inserts without exposing read access to customer PII
create policy "Public insert customer_enquiries"
  on public.customer_enquiries for insert
  to anon with check (true);

create policy "Public insert filter_questionnaires"
  on public.filter_questionnaires for insert
  to anon with check (true);

create policy "Public insert commercial_enquiries"
  on public.commercial_enquiries for insert
  to anon with check (true);

create policy "Public insert future_launch_subscribers"
  on public.future_launch_subscribers for insert
  to anon with check (true);

