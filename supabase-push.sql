-- Backpack: push notifications. Run once in Supabase → SQL Editor.

-- 1) Devices that turned on notifications (each user sees only their own)
create table if not exists public.push_subs (
  endpoint text primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  p256dh text not null,
  auth text not null,
  last_sent date,
  created_at timestamptz not null default now()
);
alter table public.push_subs enable row level security;
drop policy if exists "own rows" on public.push_subs;
create policy "own rows" on public.push_subs for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
grant select, insert, update, delete on public.push_subs to authenticated;
revoke all on public.push_subs from anon;
-- The daily-reminders function runs as service_role; newer projects don't grant it table access by default.
grant select, update, delete on public.push_subs to service_role;
grant select on public.settings, public.tasks, public.documents, public.expenses to service_role;

-- 2) Run the reminder function every day at 08:00 Israel time (06:00 UTC)
create extension if not exists pg_cron;
create extension if not exists pg_net;
select cron.unschedule('backpack-daily-reminders') where exists (select 1 from cron.job where jobname = 'backpack-daily-reminders');
select cron.schedule(
  'backpack-daily-reminders',
  '0 6 * * *',
  $$ select net.http_post(
       url := 'https://rcqlovakgzhjbpybqvsf.supabase.co/functions/v1/daily-reminders',
       headers := '{"Content-Type": "application/json"}'::jsonb,
       body := '{}'::jsonb
     ) $$
);
