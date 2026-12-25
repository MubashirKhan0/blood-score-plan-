create extension if not exists pgcrypto;
create extension if not exists postgis;

create type public.app_role as enum ('admin', 'donor', 'requester');
create type public.request_status as enum ('submitted','validated','analyzed','assigned','in_progress','fulfilled','cancelled','escalated');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role app_role not null,
  full_name text not null,
  phone text,
  status text not null default 'active',
  created_at timestamptz not null default now()
);

create table public.donors (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles(id) on delete cascade,
  blood_group text not null,
  date_of_birth date,
  latitude double precision,
  longitude double precision,
  verified boolean not null default false,
  eligible boolean not null default false,
  available boolean not null default false,
  reliability numeric(5,2) not null default 0
);

create table public.blood_banks (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  address text,
  latitude double precision,
  longitude double precision,
  active boolean not null default true
);

create table public.blood_units (
  id uuid primary key default gen_random_uuid(),
  blood_bank_id uuid not null references public.blood_banks(id),
  blood_group text not null,
  component text not null,
  units integer not null check (units >= 0),
  expires_at timestamptz not null,
  screened boolean not null default false,
  released boolean not null default false,
  quarantined boolean not null default false
);

create table public.blood_requests (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  requester_id uuid references public.profiles(id),
  patient_reference text not null,
  hospital text not null,
  blood_group text not null,
  component text not null,
  units integer not null check (units > 0),
  priority text not null,
  location text not null,
  status request_status not null default 'submitted',
  created_at timestamptz not null default now()
);

create table public.decision_logs (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.blood_requests(id),
  strategy text not null,
  explanation jsonb not null,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table public.allocations (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.blood_requests(id),
  blood_unit_id uuid references public.blood_units(id),
  donor_id uuid references public.donors(id),
  units integer not null check (units > 0),
  override_reason text,
  status text not null default 'proposed',
  created_at timestamptz not null default now()
);

create table public.request_timeline (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.blood_requests(id),
  status request_status not null,
  note text,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.donors enable row level security;
alter table public.blood_banks enable row level security;
alter table public.blood_units enable row level security;
alter table public.blood_requests enable row level security;
alter table public.decision_logs enable row level security;
alter table public.allocations enable row level security;
alter table public.request_timeline enable row level security;

create or replace function public.has_role(required_role app_role)
returns boolean language sql security definer set search_path = public as
$$ select exists (select 1 from public.profiles where id = auth.uid() and role = required_role); $$;

create policy "profiles own read" on public.profiles for select using (id = auth.uid());
create policy "requests requester read" on public.blood_requests for select using (requester_id = auth.uid());
create policy "admins full blood banks" on public.blood_banks for all using (public.has_role('admin'));
create policy "admins full blood units" on public.blood_units for all using (public.has_role('admin'));
create policy "admins full requests" on public.blood_requests for all using (public.has_role('admin'));
create policy "admins full donors" on public.donors for all using (public.has_role('admin'));
create policy "admins full decisions" on public.decision_logs for all using (public.has_role('admin'));
create policy "admins full allocations" on public.allocations for all using (public.has_role('admin'));
create policy "admins full timeline" on public.request_timeline for all using (public.has_role('admin'));
