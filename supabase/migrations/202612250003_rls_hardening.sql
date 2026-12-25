create policy "profiles own insert" on public.profiles for insert with check (id = auth.uid());
create policy "profiles own update" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());

create policy "donors own read" on public.donors for select using (user_id = auth.uid());
create policy "donors own update" on public.donors for update using (user_id = auth.uid())
  with check (user_id = auth.uid());

create policy "requesters create own requests" on public.blood_requests for insert
  with check (requester_id = auth.uid() or public.has_role('admin'));

create policy "requesters update own pending requests" on public.blood_requests for update
  using (requester_id = auth.uid() and status = 'submitted')
  with check (requester_id = auth.uid() and status = 'submitted');

create policy "request timeline participant read" on public.request_timeline for select
  using (
    public.has_role('admin')
    or exists (
      select 1 from public.blood_requests r
      where r.id = request_timeline.request_id and r.requester_id = auth.uid()
    )
  );

create policy "admin inserts audit" on public.audit_logs for insert
  with check (public.has_role('admin'));

create policy "donors own responses read" on public.donor_responses for select
  using (
    public.has_role('admin')
    or exists (
      select 1 from public.donors d
      where d.id = donor_responses.donor_id and d.user_id = auth.uid()
    )
  );
