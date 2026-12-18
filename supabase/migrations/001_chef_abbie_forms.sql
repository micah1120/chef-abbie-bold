-- Forms, bookings, subscribers, and signed agreements for the bold site.
-- Safe to run on a fresh database or on the earlier Chef Abbie project.

create table if not exists contact_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists booking_requests (
  id uuid primary key default gen_random_uuid(),
  party_size text,
  event_date date,
  event_time time,
  first_name text,
  last_name text,
  email text not null,
  phone text,
  notes text,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create table if not exists newsletter_signups (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  created_at timestamptz not null default now(),
  constraint newsletter_signups_email_unique unique (email)
);

create table if not exists signed_agreements (
  id uuid primary key default gen_random_uuid(),
  booking_request_id uuid references booking_requests (id) on delete set null,
  tier text,
  guest_count int,
  signer_name text not null,
  signer_email text not null,
  event_date date,
  service_subtotal_usd int not null default 0,
  deposit_usd int not null default 0,
  signature_data_url text not null,
  signed_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

alter table contact_submissions add column if not exists phone text;
alter table contact_submissions add column if not exists services text;
alter table contact_submissions add column if not exists event_date date;
alter table contact_submissions add column if not exists guest_count int;
alter table contact_submissions add column if not exists location text;

alter table booking_requests add column if not exists service text;
alter table booking_requests add column if not exists name text;
alter table booking_requests alter column party_size drop not null;
alter table booking_requests alter column event_date drop not null;
alter table booking_requests alter column event_time drop not null;
alter table booking_requests alter column first_name drop not null;
alter table booking_requests alter column last_name drop not null;
alter table booking_requests alter column phone drop not null;
alter table booking_requests drop constraint if exists booking_requests_party_size_check;
alter table booking_requests drop constraint if exists booking_requests_status_check;

alter table signed_agreements add column if not exists service text;
alter table signed_agreements add column if not exists phone text;
alter table signed_agreements add column if not exists location text;
alter table signed_agreements add column if not exists notes text;
alter table signed_agreements add column if not exists deposit_status text not null default 'awaiting_terminal';
alter table signed_agreements drop constraint if exists signed_agreements_tier_check;
alter table signed_agreements alter column tier drop not null;
alter table signed_agreements alter column guest_count drop not null;

create index if not exists contact_submissions_created_idx on contact_submissions (created_at desc);
create index if not exists booking_requests_created_idx on booking_requests (created_at desc);
create index if not exists newsletter_signups_created_idx on newsletter_signups (created_at desc);
create index if not exists signed_agreements_signed_at_idx on signed_agreements (signed_at desc);

alter table contact_submissions enable row level security;
alter table booking_requests enable row level security;
alter table newsletter_signups enable row level security;
alter table signed_agreements enable row level security;

grant usage on schema public to service_role;
grant select, insert, update, delete on table public.contact_submissions to service_role;
grant select, insert, update, delete on table public.booking_requests to service_role;
grant select, insert, update, delete on table public.newsletter_signups to service_role;
grant select, insert, update, delete on table public.signed_agreements to service_role;
