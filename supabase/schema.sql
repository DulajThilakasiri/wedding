-- Run this in Supabase: SQL Editor → New query → Run.
create table if not exists public.wedding_rsvps (
  id          uuid primary key default gen_random_uuid(),
  guest_name  text not null check (char_length(btrim(guest_name)) between 1 and 120),
  attending   boolean not null,
  guest_count integer not null default 0 check (guest_count between 0 and 20),
  phone       text check (phone is null or char_length(phone) <= 30),
  message     text check (message is null or char_length(message) <= 1000),
  created_at  timestamptz not null default now(),
  constraint guest_count_matches_attendance
    check ((attending and guest_count >= 1) or (not attending and guest_count = 0))
);

alter table public.wedding_rsvps enable row level security;

-- Guests may INSERT only. There is deliberately no SELECT policy and no SELECT grant,
-- so nobody can read other guests' responses with the anon key.
revoke all on public.wedding_rsvps from anon, authenticated;
grant insert on public.wedding_rsvps to anon, authenticated;

drop policy if exists "Guests can submit an RSVP" on public.wedding_rsvps;
create policy "Guests can submit an RSVP"
  on public.wedding_rsvps for insert to anon, authenticated with check (true);

-- View responses yourself in Supabase → Table Editor (dashboard uses elevated access).
