create type public.donor_response_status as enum ('pending','accepted','declined','expired');

create table public.donor_responses (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.blood_requests(id) on delete cascade,
  donor_id uuid not null references public.donors(id) on delete cascade,
  status donor_response_status not null default 'pending',
  responded_at timestamptz,
  created_at timestamptz not null default now(),
  unique(request_id, donor_id)
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  recipient_id uuid not null references public.profiles(id) on delete cascade,
  request_id uuid references public.blood_requests(id) on delete set null,
  channel text not null check (channel in ('in_app','email','sms','whatsapp')),
  title text not null,
  body text not null,
  delivered_at timestamptz,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id),
  action text not null,
  entity_type text not null,
  entity_id uuid,
  reason text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.donor_responses enable row level security;
alter table public.notifications enable row level security;
alter table public.audit_logs enable row level security;

create policy "admin manages donor responses" on public.donor_responses for all using (public.has_role('admin'));
create policy "recipient reads notifications" on public.notifications for select using (recipient_id = auth.uid());
create policy "admin reads audit" on public.audit_logs for select using (public.has_role('admin'));
