-- Leads from the contact form. Run once in the Supabase SQL Editor.

create table public.leads (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  need        text not null check (char_length(need) <= 80),
  company     text check (char_length(company) <= 120),
  market      text not null check (char_length(market) <= 60),
  start_when  text not null check (char_length(start_when) <= 60),
  email       text not null check (char_length(email) <= 200 and email like '%_@_%._%'),
  score       int check (score between 0 and 100),
  priority    text check (priority in ('call first', 'this week', 'later'))
);

-- Lock the table: nothing is allowed unless a rule below allows it.
alter table public.leads enable row level security;
revoke all on public.leads from anon, authenticated;

-- Visitors can add a lead, and only fill in these columns.
-- They can't read leads or set their own score.
grant insert (need, company, market, start_when, email) on public.leads to anon;
create policy "visitors can add a lead" on public.leads
  for insert to anon with check (true);

-- The scoring script uses the secret key, which has this role.
grant select, update on public.leads to service_role;
