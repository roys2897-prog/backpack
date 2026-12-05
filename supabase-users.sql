-- Backpack — owner-only list of who signed up (name, email, dates). Never their trip content.
-- Run once in: Supabase Dashboard → SQL Editor → New query → Run.
create or replace function public.app_users()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  if not exists (select 1 from public.app_admins where user_id = auth.uid()) then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object(
      'name',      coalesce(nullif(s.data->>'name',''), nullif(u.raw_user_meta_data->>'name','')),
      'email',     u.email,
      'joined',    u.created_at,
      'lastSeen',  greatest(u.last_sign_in_at, s.updated_at),
      'confirmed', u.email_confirmed_at is not null,
      'trip',      coalesce(nullif(s.data->>'route',''), '') <> '' or coalesce(nullif(s.data->>'start',''), '') <> ''
    ) order by u.created_at desc)
    from auth.users u left join public.settings s on s.user_id = u.id), '[]'::jsonb);
end $$;
revoke all on function public.app_users() from public, anon;
grant execute on function public.app_users() to authenticated;

-- second owner account (run 2026-12-05)
insert into public.app_admins (user_id) select id from auth.users where lower(email) = 'roys2897@gmail.com' on conflict do nothing;
