-- Let a signed-in dashboard user read form records.
-- Safe to run more than once.

grant select on table public.contact_submissions to authenticated;
grant select on table public.booking_requests to authenticated;
grant select on table public.newsletter_signups to authenticated;
grant select on table public.signed_agreements to authenticated;

alter table public.contact_submissions enable row level security;
alter table public.booking_requests enable row level security;
alter table public.newsletter_signups enable row level security;
alter table public.signed_agreements enable row level security;

drop policy if exists "dashboard read contact submissions" on public.contact_submissions;
create policy "dashboard read contact submissions"
  on public.contact_submissions for select
  to authenticated
  using (true);

drop policy if exists "dashboard read booking requests" on public.booking_requests;
create policy "dashboard read booking requests"
  on public.booking_requests for select
  to authenticated
  using (true);

drop policy if exists "dashboard read newsletter signups" on public.newsletter_signups;
create policy "dashboard read newsletter signups"
  on public.newsletter_signups for select
  to authenticated
  using (true);

drop policy if exists "dashboard read signed agreements" on public.signed_agreements;
create policy "dashboard read signed agreements"
  on public.signed_agreements for select
  to authenticated
  using (true);
