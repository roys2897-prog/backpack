-- Backpack — Supabase schema. Run once in: Supabase Dashboard → SQL Editor → New query → Run.
-- Every row belongs to the signed-in user; Row Level Security blocks everyone else.

create table if not exists public.settings (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  text text not null check (char_length(text) between 1 and 200),
  cat text not null default 'אחר',
  done boolean not null default false,
  sort bigint not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.expenses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  date date not null,
  amount double precision not null check (amount > 0),
  cur text not null,
  rate double precision not null,
  ils double precision not null,
  cat text not null,
  note text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.income (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  date date not null,
  source text not null default '',
  hours double precision not null default 0,
  rate double precision not null default 0,
  amount double precision not null check (amount > 0),
  saved double precision not null default 0 check (saved >= 0),
  note text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  title text not null,
  type text not null default 'אחר',
  expires date,
  note text not null default '',
  file_path text,
  content_type text,
  size bigint,
  file_name text,
  created_at timestamptz not null default now()
);

create index if not exists tasks_user_idx on public.tasks(user_id);
create index if not exists expenses_user_idx on public.expenses(user_id, date);
create index if not exists income_user_idx on public.income(user_id, date);
create index if not exists documents_user_idx on public.documents(user_id);

-- Row Level Security: owner-only on every table
do $$
declare t text;
begin
  foreach t in array array['settings','tasks','expenses','income','documents'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "own rows" on public.%I', t);
    execute format('create policy "own rows" on public.%I for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid())', t);
  end loop;
end $$;

-- Data API access for signed-in users only (needed when "Grant API access to new tables automatically" is off).
-- RLS above still limits every user to their own rows.
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.settings, public.tasks, public.expenses, public.income, public.documents to authenticated;
revoke all on public.settings, public.tasks, public.expenses, public.income, public.documents from anon;

-- Private storage bucket for document files (20 MB, images + PDF only)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('docs', 'docs', false, 20971520, array['image/png','image/jpeg','image/webp','image/gif','application/pdf'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

-- Files live under <user id>/..., and only that user can touch them
drop policy if exists "docs owner read" on storage.objects;
drop policy if exists "docs owner insert" on storage.objects;
drop policy if exists "docs owner delete" on storage.objects;
create policy "docs owner read" on storage.objects for select to authenticated
  using (bucket_id = 'docs' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "docs owner insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'docs' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "docs owner delete" on storage.objects for delete to authenticated
  using (bucket_id = 'docs' and (storage.foldername(name))[1] = auth.uid()::text);
