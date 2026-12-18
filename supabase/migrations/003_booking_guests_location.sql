-- Guest count and city for booking inquiries, so the service agreement can open already filled in.

alter table booking_requests add column if not exists guest_count int;
alter table booking_requests add column if not exists location text;
