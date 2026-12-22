-- ASHSUTWR_ backend schema (Supabase/Postgres). Enable RLS on every table.
create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null, title_en text, title_hi text,
  status text check (status in ('concept','in_progress','completed')),
  location text, plot_dimensions text, facing text, building_type text,
  style text, floors int, description_en text, description_hi text,
  images jsonb default '[]', published boolean default false,
  created_at timestamptz default now());
create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  client_name text not null, city text, state text, category text,
  rating int check (rating between 1 and 5), body text not null,
  photo_url text, project_photo_url text, review_date date,
  verified boolean default false, approved boolean default false,
  consent boolean not null default false, created_at timestamptz default now());
create table if not exists enquiries (
  id uuid primary key default gen_random_uuid(),
  name text, whatsapp text, email text, city text, state text,
  brand text check (brand in ('ASHSUTWR_','BALAJI ENTERPRISES')),
  category text, plot text, facing text, floors text, services text[],
  style text, description text, created_at timestamptz default now());
create table if not exists faqs (
  id uuid primary key default gen_random_uuid(),
  q_en text, q_hi text, a_en text, a_hi text, sort int default 0,
  published boolean default true);
create table if not exists content_blocks (
  key text primary key, en text, hi text, updated_at timestamptz default now());
alter table projects enable row level security;
alter table reviews enable row level security;
alter table enquiries enable row level security;
alter table faqs enable row level security;
alter table content_blocks enable row level security;
-- Public read: published projects/faqs, approved+verified reviews only.
-- All writes: authenticated admin only. Enquiries: insert-only for anon
-- (only after privacy policy update), read for admin only.
