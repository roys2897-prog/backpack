-- Backpack — usage numbers for the app owner only (counts, never content).
-- Run once in: Supabase Dashboard → SQL Editor → New query → Run.

create table if not exists public.app_admins (
  user_id uuid primary key references auth.users on delete cascade
);
alter table public.app_admins enable row level security;   -- no policies: nobody reads it through the API
revoke all on public.app_admins from anon, authenticated;

create or replace function public.app_stats()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  wk timestamptz := now() - interval '7 days';
  mo timestamptz := now() - interval '30 days';
begin
  if not exists (select 1 from public.app_admins where user_id = auth.uid()) then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  return jsonb_build_object(
    'users',      (select count(*) from auth.users),
    'new7',       (select count(*) from auth.users where created_at > wk),
    'new30',      (select count(*) from auth.users where created_at > mo),
    'active7',    (select count(distinct u) from (
                     select user_id u from public.settings  where updated_at > wk
                     union select user_id from public.expenses  where created_at > wk
                     union select user_id from public.income    where created_at > wk
                     union select user_id from public.tasks     where created_at > wk
                     union select user_id from public.documents where created_at > wk) a),
    'active30',   (select count(distinct u) from (
                     select user_id u from public.settings  where updated_at > mo
                     union select user_id from public.expenses  where created_at > mo
                     union select user_id from public.documents where created_at > mo) a),
    'withTrip',   (select count(*) from public.settings where coalesce(data->>'start','') <> '' or coalesce(data->>'route','') <> ''),
    'expenses',   (select count(*) from public.expenses),
    'docs',       (select count(*) from public.documents),
    'journal',    (select coalesce(sum(jsonb_array_length(case when jsonb_typeof(data->'journal') = 'array' then data->'journal' else '[]'::jsonb end)),0) from public.settings),
    'places',     (select coalesce(sum(jsonb_array_length(case when jsonb_typeof(data->'places') = 'array' then data->'places' else '[]'::jsonb end)),0) from public.settings),
    'shares',     (select count(*) from public.settings where coalesce(data->>'shareToken','') <> ''),
    'splitUsers', (select count(*) from public.settings where jsonb_typeof(data->'split'->'people') = 'array' and jsonb_array_length(data->'split'->'people') > 0),
    'push',       (select count(distinct user_id) from public.push_subs),
    'daily',      (select coalesce(jsonb_agg(jsonb_build_object('d', d, 'n', n) order by d), '[]'::jsonb) from (
                     select g::date d, (select count(*) from auth.users where created_at::date = g::date) n
                     from generate_series(current_date - 13, current_date, interval '1 day') g) x)
  );
end $$;

revoke all on function public.app_stats() from public, anon;
grant execute on function public.app_stats() to authenticated;

-- the app owner
insert into public.app_admins (user_id) values ('f97aa0ca-a1b5-464e-b318-6085e47e1b73') on conflict do nothing;

-- lets the app show the "usage numbers" link only to the owner
create or replace function public.is_app_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.app_admins where user_id = auth.uid()) $$;
revoke all on function public.is_app_admin() from public, anon;
grant execute on function public.is_app_admin() to authenticated;
