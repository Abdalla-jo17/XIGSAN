create extension if not exists pgcrypto;
create table if not exists public.applications(id uuid primary key default gen_random_uuid(),full_name text not null,email text not null,phone text,city text,experience text not null,interest text,message text,status text not null default 'new' check(status in('new','reviewing','accepted','declined')),created_at timestamptz not null default now());
alter table public.applications enable row level security;
create policy "Public can submit applications" on public.applications for insert to anon,authenticated with check(true);
create policy "Signed-in admins can read applications" on public.applications for select to authenticated using(true);
create policy "Signed-in admins can update applications" on public.applications for update to authenticated using(true) with check(true);
-- Create your admin user manually in Supabase Authentication > Users.
-- Disable public sign-ups. Do not expose the service_role key in frontend code.
