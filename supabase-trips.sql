-- Backpack: past trips + account deletion. Run once in Supabase → SQL Editor.

-- 1) Past trips: a snapshot of a finished trip (settings, tasks, expenses, income)
create table if not exists public.trips (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  title text not null default '',
  data jsonb not null,
  created_at timestamptz not null default now()
);
create index if not exists trips_user_idx on public.trips(user_id);
alter table public.trips enable row level security;
drop policy if exists "own rows" on public.trips;
create policy "own rows" on public.trips for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
grant select, insert, update, delete on public.trips to authenticated;
revoke all on public.trips from anon;

-- 2) "Delete my account": a signed-in user can delete only themselves.
-- All their rows go with it (every table references auth.users with on delete cascade).
-- The app removes their files from storage first.
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'not signed in';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
